'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useToast } from './Toast';
import { validatePostcode, getAddressSuggestions, AddressData } from '../utils/postcodeValidation';
import { getEnhancedAddressSuggestions } from '../utils/googlePlaces';
import { enquirySchema, zodErrorToFieldMap } from '../utils/validation';

interface FormData {
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  flightNumber: string;
  passengers: string;
  handcarry: string;
  suitcase: string;
  name: string;
  phone: string;
  email: string;
}

interface PostcodeValidation {
  valid: boolean;
  error?: string;
}

interface ValidationState {
  pickup: PostcodeValidation;
  dropoff: PostcodeValidation;
}

interface SuggestionState {
  pickup: AddressData[];
  dropoff: AddressData[];
}

interface LoadingState {
  pickup: boolean;
  dropoff: boolean;
  submitting: boolean;
}

const INITIAL_FORM_DATA: FormData = {
  pickup: '',
  dropoff: '',
  date: '',
  time: '',
  flightNumber: '',
  passengers: '1',
  handcarry: '0',
  suitcase: '0',
  name: '',
  phone: '',
  email: '',
};

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [loading, setLoading] = useState<LoadingState>({
    pickup: false,
    dropoff: false,
    submitting: false,
  });
  const { showSuccess, showError } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [postcodeValidation, setPostcodeValidation] = useState<ValidationState>({
    pickup: { valid: false },
    dropoff: { valid: false }
  });
  const [suggestions, setSuggestions] = useState<SuggestionState>({
    pickup: [],
    dropoff: []
  });
  const [isMounted, setIsMounted] = useState(false);
  const [isAirportPickup, setIsAirportPickup] = useState(false);
  const [focusedField, setFocusedField] = useState<'pickup' | 'dropoff' | null>(null);

  // Refs for input fields
  const pickupRef = useRef<HTMLInputElement>(null);
  const dropoffRef = useRef<HTMLInputElement>(null);

  // Memoized airport pickup detection
  const airportKeywords = useMemo(() => [
    'airport', 'lhr', 'heathrow', 'gatwick', 'stansted', 'luton', 'manchester airport'
  ], []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Detect airport pickup based on pickup address
  useEffect(() => {
    const pickupLower = formData.pickup.toLowerCase();
    const hasAirportKeyword = airportKeywords.some(keyword => 
      pickupLower.includes(keyword)
    );
    setIsAirportPickup(hasAirportKeyword);
  }, [formData.pickup, airportKeywords]);

  // Debounced postcode validation
  const validatePostcodeField = useCallback(async (field: 'pickup' | 'dropoff', value: string) => {
    if (!value || value.length < 3) {
      setPostcodeValidation(prev => ({ 
        ...prev, 
        [field]: { valid: false } 
      }));
      return;
    }

    setLoading(prev => ({ ...prev, [field]: true }));
    
    try {
      const result = await validatePostcode(value);
      setPostcodeValidation(prev => ({ ...prev, [field]: result }));
    } catch (error) {
      console.error(`Postcode validation failed for ${field}:`, error);
      setPostcodeValidation(prev => ({ 
        ...prev, 
        [field]: { valid: false, error: 'Validation failed' } 
      }));
    } finally {
      setLoading(prev => ({ ...prev, [field]: false }));
    }
  }, []);

  // Debounced address suggestions
  const getAddressSuggestionsDebounced = useCallback(async (field: 'pickup' | 'dropoff', value: string) => {
    if (value.length < 3) {
      setSuggestions(prev => ({ ...prev, [field]: [] }));
      return;
    }

    try {
      const enhancedResults = await getEnhancedAddressSuggestions(value);
      const addressSuggestions: AddressData[] = enhancedResults.map(result => ({
        line_1: result.description,
        line_2: '',
        line_3: '',
        postcode: result.type === 'address' ? value : '',
        town_city: '',
        country: 'UK'
      }));

      setSuggestions(prev => ({ ...prev, [field]: addressSuggestions }));
    } catch (error) {
      console.error('Enhanced address lookup failed:', error);
      // Fallback to basic postcode lookup
      try {
        const basicResults = await getAddressSuggestions(value);
        setSuggestions(prev => ({ ...prev, [field]: basicResults }));
      } catch (fallbackError) {
        console.error('Fallback address lookup failed:', fallbackError);
        setSuggestions(prev => ({ ...prev, [field]: [] }));
      }
    }
  }, []);

  // Combined debounced effects for address fields
  useEffect(() => {
    if (!isMounted) return;

    const timeouts: NodeJS.Timeout[] = [];

    const scheduleValidation = (field: 'pickup' | 'dropoff', value: string) => {
      const timeout = setTimeout(() => {
        validatePostcodeField(field, value);
        getAddressSuggestionsDebounced(field, value);
      }, 500);
      timeouts.push(timeout);
    };

    if (formData.pickup) scheduleValidation('pickup', formData.pickup);
    if (formData.dropoff) scheduleValidation('dropoff', formData.dropoff);

    return () => timeouts.forEach(timeout => clearTimeout(timeout));
  }, [formData.pickup, formData.dropoff, isMounted, validatePostcodeField, getAddressSuggestionsDebounced]);

  const validateForm = useCallback(() => {
    const parsed = enquirySchema.safeParse(formData);
    
    if (!parsed.success) {
      const fieldMap = zodErrorToFieldMap(parsed.error);
      setErrors(fieldMap);
      return false;
    }

    // Additional validation for airport pickups
    const newErrors: Record<string, string> = {};
    
    if (isAirportPickup && !formData.flightNumber.trim()) {
      newErrors.flightNumber = 'Flight number is required for airport pickups';
    }

    // Date validation - ensure it's not in the past
    if (formData.date) {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  }, [formData, isAirportPickup]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleFocus = useCallback((field: 'pickup' | 'dropoff') => {
    setFocusedField(field);
  }, []);

  const handleBlur = useCallback(() => {
    // Delay hiding suggestions to allow for click events
    setTimeout(() => {
      setFocusedField(null);
    }, 200);
  }, []);

  const handleSuggestionClick = useCallback((field: 'pickup' | 'dropoff', suggestion: AddressData) => {
    const fullAddress = [
      suggestion.line_1,
      suggestion.line_2,
      suggestion.line_3
    ].filter(Boolean).join(', ');
    
    setFormData(prev => ({ ...prev, [field]: fullAddress }));
    setSuggestions(prev => ({ ...prev, [field]: [] }));
    setFocusedField(null); // Immediately hide suggestions
    
    // Blur the input field to close keyboard on mobile and remove focus
    if (field === 'pickup' && pickupRef.current) {
      pickupRef.current.blur();
    } else if (field === 'dropoff' && dropoffRef.current) {
      dropoffRef.current.blur();
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (loading.submitting) return;
    
    if (!validateForm()) {
      showError('Please fix the errors before submitting.');
      return;
    }

    setLoading(prev => ({ ...prev, submitting: true }));

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          isAirportPickup,
          timestamp: new Date().toISOString(),
        }),
      });

      const responseData = await res.json();

      if (!res.ok) {
        if (responseData?.errors && typeof responseData.errors === 'object') {
          setErrors(responseData.errors);
          showError('Please fix the highlighted errors.');
        } else {
          showError(responseData?.error || 'Failed to send enquiry. Please try again.');
        }
        return;
      }

      showSuccess('Enquiry sent successfully! We will contact you shortly with your quote.');
      
      // Reset form
      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      setSuggestions({ pickup: [], dropoff: [] });
      setPostcodeValidation({ pickup: { valid: false }, dropoff: { valid: false } });
      setIsAirportPickup(false);
      setFocusedField(null);
      
    } catch (err) {
      console.error('Submission error:', err);
      showError('Sorry, something went wrong. Please try again or call us directly.');
    } finally {
      setLoading(prev => ({ ...prev, submitting: false }));
    }
  };

  const clearField = useCallback((fieldName: keyof FormData) => {
    setFormData(prev => ({ ...prev, [fieldName]: '' }));
    setErrors(prev => ({ ...prev, [fieldName]: '' }));
    
    if (fieldName === 'pickup' || fieldName === 'dropoff') {
      setSuggestions(prev => ({ ...prev, [fieldName]: [] }));
      setPostcodeValidation(prev => ({ ...prev, [fieldName]: { valid: false } }));
      setFocusedField(null);
    }
  }, []);

  // Helper function to get input validation styles
  const getInputStyles = (fieldName: string, isValid?: boolean) => {
    const baseStyles = "w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white";
    
    if (errors[fieldName]) {
      return `${baseStyles} border-red-400`;
    }
    
    if (isValid) {
      return `${baseStyles} border-green-400`;
    }
    
    return `${baseStyles} border-gray-300`;
  };

  // Helper to determine if suggestions should be shown
  const shouldShowSuggestions = (field: 'pickup' | 'dropoff') => {
    return focusedField === field && suggestions[field].length > 0;
  };

  if (!isMounted) {
    return (
      <div className="animate-pulse space-y-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 rounded-xl"></div>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Address Fields */}
      {(['pickup', 'dropoff'] as const).map((field) => (
        <div key={field} className="relative">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            {field === 'pickup' ? '📍 Pickup Address' : '🎯 Dropoff Address'}
          </label>
          <div className="relative">
            <input
              ref={field === 'pickup' ? pickupRef : dropoffRef}
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              onFocus={() => handleFocus(field)}
              onBlur={handleBlur}
              placeholder={field === 'pickup' ? 'Enter pickup address...' : 'Enter destination...'}
              className={getInputStyles(field, postcodeValidation[field].valid)}
            />
            
            {/* Loading spinner */}
            {loading[field] && (
              <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#FAB120] border-t-transparent"></div>
              </div>
            )}
            
            {/* Clear button */}
            {formData[field] && (
              <button
                type="button"
                onClick={() => clearField(field)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            )}
          </div>
          
          {/* Error message */}
          {errors[field] && (
            <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
          )}
          
          {/* Airport pickup hint */}
          {field === 'pickup' && isAirportPickup && !errors.pickup && (
            <p className="text-blue-600 text-sm mt-1">
              ✈️ Airport pickup detected - flight number will be required
            </p>
          )}
          
          {/* Suggestions dropdown */}
          {shouldShowSuggestions(field) && (
            <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl max-h-40 overflow-y-auto">
              {suggestions[field].map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()} // Prevent blur before click
                  onClick={() => handleSuggestionClick(field, suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-[#FAB120]/10 border-b border-gray-100 last:border-b-0 transition-colors"
                >
                  <div className="font-medium text-gray-900">{suggestion.line_1}</div>
                  {suggestion.postcode && (
                    <div className="text-sm text-[#022C60]">{suggestion.postcode}</div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Trip Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">👥 Persons</label>
          <input
            type="number"
            name="passengers"
            min={1}
            max={20}
            value={formData.passengers}
            onChange={handleChange}
            className={getInputStyles('passengers')}
          />
          {errors.passengers && <p className="text-red-500 text-sm mt-1">{errors.passengers}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">🎒 Hand luggage</label>
          <input
            type="number"
            name="handcarry"
            min={0}
            max={50}
            value={formData.handcarry}
            onChange={handleChange}
            className={getInputStyles('handcarry')}
          />
          {errors.handcarry && <p className="text-red-500 text-sm mt-1">{errors.handcarry}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">💼 Suitcases</label>
          <input
            type="number"
            name="suitcase"
            min={0}
            max={50}
            value={formData.suitcase}
            onChange={handleChange}
            className={getInputStyles('suitcase')}
          />
          {errors.suitcase && <p className="text-red-500 text-sm mt-1">{errors.suitcase}</p>}
        </div>
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">📅 Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toISOString().split('T')[0]}
            value={formData.date}
            onChange={handleChange}
            className={getInputStyles('date')}
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">⏰ Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className={getInputStyles('time')}
          />
          {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
        </div>
      </div>

      {/* Flight Number */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          ✈️ Flight Number {isAirportPickup && <span className="text-red-500">*</span>}
        </label>
        <input
          type="text"
          name="flightNumber"
          value={formData.flightNumber}
          onChange={handleChange}
          placeholder="e.g., BA123"
          className={getInputStyles('flightNumber')}
        />
        {errors.flightNumber && (
          <p className="text-red-500 text-sm mt-1">{errors.flightNumber}</p>
        )}
        {isAirportPickup && !errors.flightNumber && (
          <p className="text-sm text-blue-600 mt-1">
            We'll track your flight for timely pickup
          </p>
        )}
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">👤 Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={getInputStyles('name')}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">📞 Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            className={getInputStyles('phone')}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">📧 Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email address"
          className={getInputStyles('email')}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading.submitting}
        className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
      >
        {loading.submitting ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
            Sending Enquiry...
          </span>
        ) : (
          '🚕 Get Your Quote Now'
        )}
      </button>

      <p className="text-center text-sm text-gray-600">
        We aim to respond within 15 minutes during business hours
      </p>
    </form>
  );
}