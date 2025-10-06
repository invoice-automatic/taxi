declare global {
  interface Window {
    __googleMapsInit?: () => void;
    google?: any;
  }
}

let googleReadyPromise: Promise<typeof window.google> | null = null;

export function loadGooglePlaces(): Promise<typeof window.google> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('window not available'));
  }
  if (window.google && window.google.maps && window.google.maps.places) {
    return Promise.resolve(window.google);
  }
  if (googleReadyPromise) return googleReadyPromise;

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_KEY;
  if (!apiKey) {
    return Promise.reject(new Error('Missing NEXT_PUBLIC_GOOGLE_PLACES_KEY'));
  }

  googleReadyPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-google-places-loader="true"]') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google));
      existing.addEventListener('error', () => reject(new Error('Google script failed to load')));
      return;
    }

    window.__googleMapsInit = () => resolve(window.google!);
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&callback=__googleMapsInit`;
    script.async = true;
    script.defer = true;
    script.setAttribute('data-google-places-loader', 'true');
    script.onerror = () => reject(new Error('Google script failed to load'));
    document.head.appendChild(script);
  });

  return googleReadyPromise;
}

export async function autocompletePlaces(query: string): Promise<Array<{ description: string; place_id: string }>> {
  const google = await loadGooglePlaces();
  const service = new google.maps.places.AutocompleteService();

  const getPredictions = (type: 'address' | 'establishment') =>
    new Promise<Array<{ description: string; place_id: string }>>((resolve) => {
      service.getPlacePredictions(
        {
          input: query,
          componentRestrictions: { country: 'gb' },
          types: [type],
        },
        (predictions: any[] | null) => {
          if (!predictions || predictions.length === 0) return resolve([]);
          resolve(predictions.map((p) => ({ description: p.description, place_id: p.place_id })));
        }
      );
    });

  // Query both addresses (house numbers) and establishments (airports/terminals), then merge
  const [addr, est, airports] = await Promise.all([
    getPredictions('address'),
    getPredictions('establishment'),
    searchAirports(query)
  ]);
  // For any airport top hit, try to fetch terminals and inject at top
  const terminalResults: Array<{ description: string; place_id: string }> = [];
  if (airports.length > 0) {
    // Limit to the first airport for performance
    const firstAirport = airports[0];
    try {
      const terminals = await fetchSubDestinations(firstAirport.place_id);
      terminalResults.push(...terminals);
    } catch {}
  }
  const seen = new Set<string>();
  const merged: Array<{ description: string; place_id: string }> = [];
  // Prioritize airports first, then establishments, then addresses
  for (const item of [...terminalResults, ...airports, ...est, ...addr]) {
    if (!seen.has(item.place_id)) {
      seen.add(item.place_id);
      merged.push(item);
    }
  }
  return merged;
}

// Use Places Text Search with type=airport to return airport-only results
async function searchAirports(query: string): Promise<Array<{ description: string; place_id: string }>> {
  const google = await loadGooglePlaces();
  // PlacesService needs a DOM node; use a temporary off-DOM element
  const container = document.createElement('div');
  const placesService = new google.maps.places.PlacesService(container);
  return new Promise((resolve) => {
    placesService.textSearch(
      {
        query,
        type: 'airport',
        region: 'gb',
      },
      (results: any[] | null, status: any) => {
        if (status !== google.maps.places.PlacesServiceStatus.OK || !results) {
          return resolve([]);
        }
        resolve(
          results.map((r) => ({ description: r.name + (r.formatted_address ? `, ${r.formatted_address}` : ''), place_id: r.place_id }))
        );
      }
    );
  });
}

// Fetch sub-destinations (e.g., terminals) for a given airport place_id using Places API v1 HTTP
async function fetchSubDestinations(placeId: string): Promise<Array<{ description: string; place_id: string }>> {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_KEY;
  if (!apiKey) return [];
  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=subDestinations,displayName,formattedAddress&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.subDestinations || !Array.isArray(data.subDestinations)) return [];
    const flattened: Array<{ description: string; place_id: string }> = [];
    for (const sd of data.subDestinations) {
      const p = sd.place;
      if (!p) continue;
      const name = p.displayName?.text || p.name || 'Terminal';
      const addr = p.formattedAddress ? `, ${p.formattedAddress}` : '';
      const pid = p.id || p.name || '';
      if (pid) flattened.push({ description: `${name}${addr}`, place_id: pid });
    }
    return flattened;
  } catch {
    return [];
  }
}

// Enhanced function that combines Google Places with postcode lookup

// Hardcoded London airports and terminals
const londonAirports = [
  { description: 'London Heathrow Terminal 2', place_id: 'lhr-t2', type: 'airport' },
  { description: 'London Heathrow Terminal 3', place_id: 'lhr-t3', type: 'airport' },
  { description: 'London Heathrow Terminal 4', place_id: 'lhr-t4', type: 'airport' },
  { description: 'London Heathrow Terminal 5', place_id: 'lhr-t5', type: 'airport' },
  { description: 'London Gatwick North Terminal', place_id: 'lgw-n', type: 'airport' },
  { description: 'London Gatwick South Terminal', place_id: 'lgw-s', type: 'airport' },
  { description: 'London City Airport', place_id: 'lcy', type: 'airport' },
  { description: 'London Luton Airport', place_id: 'ltn', type: 'airport' },
  { description: 'London Stansted Airport', place_id: 'stn', type: 'airport' },
];

export async function getEnhancedAddressSuggestions(query: string): Promise<Array<{ description: string; place_id: string; type: 'airport' | 'address' | 'establishment' }>> {
  const normalizedQuery = query.trim();

  // Keywords to trigger London airport suggestions
  const airportTriggers = [
    'london', 'heathrow', 'gatwick', 'stansted', 'luton', 'city', 'lhr', 'lgw', 'stn', 'ltn', 'lcy', 'hea', 'gat', 'sta', 'lut', 'cit'
  ];
  const lowerValue = normalizedQuery.toLowerCase();
  const matchesAirport = airportTriggers.some(trigger => lowerValue.includes(trigger));

  if (matchesAirport) {
    // Filter hardcoded airports by input
    const filteredAirports = londonAirports
      .filter(a => a.description.toLowerCase().includes(lowerValue))
      .map(a => ({ ...a, type: 'airport' as const }));
    if (filteredAirports.length > 0) {
      return filteredAirports;
    }
  }

  // Check if it's likely a postcode
  const isLikelyPostcode = /^[A-Z]{1,2}[0-9R][0-9A-Z]? ?[0-9][A-Z]{2}$/i.test(normalizedQuery);

  const allResults: Array<{ description: string; place_id: string; type: 'airport' | 'address' | 'establishment' }> = [];

  // Strategy 1: If it's a postcode, prioritize postcode lookup first
  if (isLikelyPostcode) {
    try {
      const { getAddressSuggestions } = await import('./postcodeValidation');
      const postcodeResults = await getAddressSuggestions(normalizedQuery);

      // Add postcode results first
      postcodeResults.forEach(address => {
        const fullAddress = `${address.line_1}${address.line_2 ? ', ' + address.line_2 : ''}${address.line_3 ? ', ' + address.line_3 : ''}`;
        allResults.push({
          description: fullAddress,
          place_id: address.postcode || `postcode_${Date.now()}`,
          type: 'address'
        });
      });
    } catch (error) {
      console.warn('Postcode lookup failed:', error);
    }
  }

  // Strategy 2: Always try Google Places for additional results
  try {
    const googleResults = await autocompletePlaces(normalizedQuery);
    googleResults.forEach(result => {
      // Determine type based on content
      let type: 'airport' | 'address' | 'establishment' = 'address';
      if (result.description.toLowerCase().includes('airport') ||
        /(heathrow|gatwick|stansted|luton|london city)/i.test(result.description)) {
        type = 'airport';
      } else if (result.description.includes(',') && !result.description.match(/\d/)) {
        type = 'establishment';
      }

      // Check for duplicates before adding
      const alreadyExists = allResults.some(existing =>
        existing.description.toLowerCase() === result.description.toLowerCase()
      );

      if (!alreadyExists) {
        allResults.push({ ...result, type });
      }
    });
  } catch (error) {
    console.warn('Google Places API failed:', error);
  }

  // Strategy 3: If not a postcode and no results, try postcode lookup as fallback
  if (!isLikelyPostcode && allResults.length === 0) {
    try {
      const { getAddressSuggestions } = await import('./postcodeValidation');
      const postcodeResults = await getAddressSuggestions(normalizedQuery);

      postcodeResults.forEach(address => {
        const fullAddress = `${address.line_1}${address.line_2 ? ', ' + address.line_2 : ''}${address.line_3 ? ', ' + address.line_3 : ''}`;

        const alreadyExists = allResults.some(existing =>
          existing.description.toLowerCase() === fullAddress.toLowerCase()
        );

        if (!alreadyExists) {
          allResults.push({
            description: fullAddress,
            place_id: address.postcode || `postcode_${Date.now()}`,
            type: 'address'
          });
        }
      });
    } catch (error) {
      console.warn('Postcode lookup failed:', error);
    }
  }

  // Simple sorting: addresses first, then airports, then establishments
  return allResults.sort((a, b) => {
    const typeOrder = { 'address': 1, 'airport': 2, 'establishment': 3 };
    return typeOrder[a.type] - typeOrder[b.type];
  });
}

