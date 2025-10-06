// Address and postcode validation utility using getAddress.io API
export interface AddressData {
  line_1: string;
  line_2: string;
  line_3: string;
  postcode: string;
  town_city: string;
  country: string;
}

export interface PostcodeValidationResult {
  valid: boolean;
  data?: any;
  error?: string;
}

export interface AddressLookupResult {
  valid: boolean;
  addresses?: AddressData[];
  error?: string;
}

const GETADDRESS_API_KEY = process.env.NEXT_PUBLIC_GETADDRESS_API_KEY;

// Get address suggestions using autocomplete endpoint
export async function getAddressSuggestions(query: string): Promise<AddressData[]> {
  if (!query || query.trim().length < 3) {
    return [];
  }

  try {
    const cleanQuery = query.trim();
    console.log('🔍 Autocomplete search for:', cleanQuery);
    
    // Use the autocomplete endpoint
    const response = await fetch(
      `https://api.getAddress.io/autocomplete/${encodeURIComponent(cleanQuery)}?api-key=${GETADDRESS_API_KEY}`,
      {
        method: 'GET' // This should be GET, not POST
      }
    );
    
    console.log('📡 Autocomplete response status:', response.status);
    
    if (!response.ok) {
      console.error('❌ Autocomplete API error:', response.status);
      return [];
    }

    const data = await response.json();
    console.log('✅ Autocomplete response:', data);
    
    if (data.suggestions && data.suggestions.length > 0) {
      // Transform the suggestions into AddressData format
      const addresses: AddressData[] = data.suggestions.map((suggestion: any) => ({
        line_1: suggestion.address || suggestion.text || '',
        line_2: suggestion.locality || '',
        line_3: '',
        // Do NOT show API id/key as postcode; leave blank for suggestions
        postcode: '',
        town_city: suggestion.town_or_city || '',
        country: 'UK'
      }));

      // Return all suggestions (no client-side slicing)
      return addresses;
    }
    
    return [];
  } catch (error) {
    console.error('❌ Address suggestions error:', error);
    return [];
  }
}

// For complete postcode lookup (when user selects a suggestion)
export async function getAddressesByPostcode(postcode: string): Promise<AddressLookupResult> {
  if (!postcode || postcode.trim().length === 0) {
    return { valid: false, error: 'Postcode is required' };
  }

  const cleanPostcode = postcode.trim().toUpperCase().replace(/\s+/g, '');

  try {
    console.log('🔍 Full address lookup for:', cleanPostcode);
    
    const response = await fetch(
      `https://api.getAddress.io/find/${cleanPostcode}?api-key=${GETADDRESS_API_KEY}`
    );
    
    console.log('📡 Find response status:', response.status);
    
    if (response.status === 404) {
      return { valid: false, error: 'Postcode not found' };
    }
    
    if (!response.ok) {
      return { valid: false, error: `API error: ${response.status}` };
    }

    const data = await response.json();
    console.log('✅ Find response:', data);
    
    if (data.addresses && data.addresses.length > 0) {
      const addresses: AddressData[] = data.addresses.map((address: string, index: number) => {
        const addressParts = address.split(',');
        return {
          line_1: addressParts[0]?.trim() || address,
          line_2: addressParts[1]?.trim() || '',
          line_3: addressParts[2]?.trim() || '',
          postcode: cleanPostcode,
          town_city: data.postcode || '',
          country: 'UK'
        };
      });
      
      return { valid: true, addresses };
    } else {
      return { valid: false, error: 'No addresses found for this postcode' };
    }
  } catch (error) {
    console.error('💥 Address lookup error:', error);
    return { valid: false, error: 'Unable to fetch addresses' };
  }
}

// Validate a UK postcode
export async function validatePostcode(postcode: string): Promise<PostcodeValidationResult> {
  if (!postcode || postcode.trim().length === 0) {
    return { valid: false, error: 'Postcode is required' };
  }

  const ukPostcodeRegex = /^[A-Z]{1,2}[0-9R][0-9A-Z]? ?[0-9][A-Z]{2}$/i;
  const cleanPostcode = postcode.trim().toUpperCase();
  
  if (!ukPostcodeRegex.test(cleanPostcode)) {
    return { valid: false, error: 'Invalid UK postcode format' };
  }

  try {
    const result = await getAddressesByPostcode(postcode);
    return { 
      valid: result.valid, 
      data: result.valid ? { postcode: cleanPostcode, addresses: result.addresses } : undefined,
      error: result.error 
    };
  } catch (error) {
    console.error('Postcode validation error:', error);
    return { valid: false, error: 'Unable to validate postcode' };
  }
}

// Test the autocomplete endpoint directly
export async function testAutocomplete(): Promise<void> {
  const testQuery = 'N2 0JG';
  console.log('🧪 Testing autocomplete with:', testQuery);
  
  const suggestions = await getAddressSuggestions(testQuery);
  console.log('🧪 Test results:', suggestions);
}

// Keep other functions...
export async function getPostcodeSuggestions(query: string): Promise<string[]> {
  if (!query || query.trim().length < 3) {
    return [];
  }

  try {
    // Use autocomplete for postcode suggestions too
    const addresses = await getAddressSuggestions(query);
    const postcodes = addresses
      .map(addr => addr.postcode)
      .filter((postcode, index, self) => postcode && self.indexOf(postcode) === index)
      .slice(0, 5);
    
    return postcodes;
  } catch (error) {
    return [];
  }
}

export async function calculateDistance(postcode1: string, postcode2: string): Promise<{ distance: number; error?: string }> {
  return { distance: 0, error: 'Distance calculation not available' };
}

export async function searchAddresses(query: string): Promise<AddressLookupResult> {
  return { valid: false, error: 'Use getAddressSuggestions instead' };
}