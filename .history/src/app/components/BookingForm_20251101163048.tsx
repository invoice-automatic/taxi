'use client';

import { useState, useEffect } from 'react';
import { useToast } from './Toast';
import { validatePostcode, getAddressSuggestions, AddressData } from '../utils/postcodeValidation';
import { getEnhancedAddressSuggestions } from '../utils/googlePlaces';

export default function BookingForm() {
  interface PostcodeValidation {
    valid: boolean;
    error?: string;
  }
  const [formData, setFormData] = useState({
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
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [postcodeValidation, setPostcodeValidation] = useState<{
    pickup: PostcodeValidation;
    dropoff: PostcodeValidation;
  }>({
    pickup: { valid: false },
    dropoff: { valid: false }
  });
  const [suggestions, setSuggestions] = useState<{
    pickup: AddressData[];
    dropoff: AddressData[];
  }>({
    pickup: [],
    dropoff: []
  });
  const [isValidating, setIsValidating] = useState<{
    pickup: boolean;
    dropoff: boolean;
  }>({
    pickup: false,
    dropoff: false
  });
  const [isMounted, setIsMounted] = useState(false);
  const [isAirportPickup, setIsAirportPickup] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);



  // Postcode validation for both fields
  useEffect(() => {
    if (!isMounted) return;

    const validateField = async (field: 'pickup' | 'dropoff', value: string) => {
      if (!value || value.length < 3) return;

      setIsValidating(prev => ({ ...prev, [field]: true }));
      const result = await validatePostcode(value);
      setPostcodeValidation(prev => ({ ...prev, [field]: result }));
      setIsValidating(prev => ({ ...prev, [field]: false }));
    };

    const timeoutId = setTimeout(() => {
      if (formData.pickup) validateField('pickup', formData.pickup);
      if (formData.dropoff) validateField('dropoff', formData.dropoff);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [formData.pickup, formData.dropoff, isMounted]);



  // Address suggestions for both fields
 // Address suggestions for both fields
const handleAddressInput = async (field: 'pickup' | 'dropoff', value: string) => {
  if (value.length < 3) {
    setSuggestions(prev => ({ ...prev, [field]: [] }));
    return;
  }

  try {
    // Use the enhanced function that combines both Google Places and postcode lookup
    const enhancedResults = await getEnhancedAddressSuggestions(value);
    
    // Convert to AddressData format
    const addressSuggestions: AddressData[] = enhancedResults.map(result => ({
      line_1: result.description,
      line_2: '',
      line_3: '',
      postcode: result.type === 'address' ? value : '', // Keep postcode for address types
      town_city: '',
      country: 'UK'
    }));

    setSuggestions(prev => ({ ...prev, [field]: addressSuggestions }));
  } catch (error) {
    console.error('Address lookup failed:', error);
    // Fallback to basic postcode lookup
    try {
      const basicResults = await getAddressSuggestions(value);
      setSuggestions(prev => ({ ...prev, [field]: basicResults }));
    } catch (fallbackError) {
      setSuggestions(prev => ({ ...prev, [field]: [] }));
    }
  }
};

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.pickup) nextErrors.pickup = 'Pickup address is required';
    if (!formData.dropoff) nextErrors.dropoff = 'Dropoff address is required';
    if (!formData.date) nextErrors.date = 'Date is required';
    if (!formData.time) nextErrors.time = 'Time is required';
    if (!formData.name) nextErrors.name = 'Name is required';
    if (!formData.phone) nextErrors.phone = 'Phone number is required';
    if (!formData.email) nextErrors.email = 'Email is required';
    
    // Flight number validation for airport pickups
    if (isAirportPickup && !formData.flightNumber) {
      nextErrors.flightNumber = 'Flight number is required for airport pickups';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    if (name === 'pickup' || name === 'dropoff') {
      handleAddressInput(name as 'pickup' | 'dropoff', value);
    }
  };

  const handleSuggestionClick = (field: 'pickup' | 'dropoff', suggestion: AddressData) => {
    // Use line_1 as the main address
    const fullAddress = `${suggestion.line_1}${suggestion.line_2 ? ', ' + suggestion.line_2 : ''}${suggestion.line_3 ? ', ' + suggestion.line_3 : ''}`;
    setFormData(prev => ({ ...prev, [field]: fullAddress }));
    setSuggestions(prev => ({ ...prev, [field]: [] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    if (!validate()) {
      showError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          isAirportPickup // Include this in the submission if needed
        }),
      });

      if (!res.ok) {
        // try to parse structured validation errors
        let body: any = {};
        try {
          body = await res.json();
        } catch {}

        if (body && body.errors && typeof body.errors === 'object') {
          setErrors(body.errors);
          showError('Please fix the highlighted errors.');
        } else if (body && body.error) {
          showError(String(body.error));
        } else {
          showError('Failed to send enquiry.');
        }

        setIsSubmitting(false);
        return;
      }

      showSuccess('Enquiry sent! We will contact you shortly with your quote.');
      setFormData({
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
      });
      setErrors({});
      setSuggestions({ pickup: [], dropoff: [] });
      setIsAirportPickup(false);
    } catch (err) {
      showError('Sorry, something went wrong. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isMounted) {
    return <div className="animate-pulse space-y-4">Loading form...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Pickup Address */}
      <div className="relative">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          📍 Pickup Address *
        </label>
        <div className="relative">
          <input
            type="text"
            name="pickup"
            required
            value={formData.pickup}
            onChange={handleChange}
            placeholder="Enter pickup address..."
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
              errors.pickup ? 'border-red-400' : postcodeValidation.pickup.valid ? 'border-green-400' : 'border-gray-300'
            }`}
          />
          {isValidating.pickup && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#FAB120] border-t-transparent"></div>
            </div>
          )}
        </div>
        {errors.pickup && <p className="text-red-500 text-sm mt-1">{errors.pickup}</p>}
        
        {suggestions.pickup.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl max-h-40 overflow-y-auto">
            {suggestions.pickup.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionClick('pickup', suggestion)}
                className="w-full px-4 py-3 text-left hover:bg-[#FAB120]/10 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <div className="font-medium text-gray-900">{suggestion.line_1}</div>
                {suggestion.postcode && <div className="text-sm text-[#022C60]">{suggestion.postcode}</div>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Dropoff Address */}
      <div className="relative">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          🎯 Dropoff Address *
        </label>
        <div className="relative">
          <input
            type="text"
            name="dropoff"
            required
            value={formData.dropoff}
            onChange={handleChange}
            placeholder="Enter destination..."
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
              errors.dropoff ? 'border-red-400' : postcodeValidation.dropoff.valid ? 'border-green-400' : 'border-gray-300'
            }`}
          />
          {isValidating.dropoff && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#FAB120] border-t-transparent"></div>
            </div>
          )}
        </div>
        {errors.dropoff && <p className="text-red-500 text-sm mt-1">{errors.dropoff}</p>}
        
        {suggestions.dropoff.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl max-h-40 overflow-y-auto">
            {suggestions.dropoff.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionClick('dropoff', suggestion)}
                className="w-full px-4 py-3 text-left hover:bg-[#FAB120]/10 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <div className="font-medium text-gray-900">{suggestion.line_1}</div>
                {suggestion.postcode && <div className="text-sm text-[#022C60]">{suggestion.postcode}</div>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Trip Details */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">👥 Persons</label>
          <input
            type="number"
            name="passengers"
            min={1}
            step={1}
            inputMode="numeric"
            pattern="[0-9]*"
            value={formData.passengers}
            onChange={handleChange}
            placeholder="e.g. 3"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">🎒 Hand luggage</label>
          <input
            type="number"
            name="handcarry"
            min={0}
            step={1}
            inputMode="numeric"
            pattern="[0-9]*"
            value={formData.handcarry}
            onChange={handleChange}
            placeholder="e.g. 2"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">💼 Suitcases</label>
          <input
            type="number"
            name="suitcase"
            min={0}
            step={1}
            inputMode="numeric"
            pattern="[0-9]*"
            value={formData.suitcase}
            onChange={handleChange}
            placeholder="e.g. 2"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white"
          />
        </div>
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">📅 Date *</label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 ${
              errors.date ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">⏰ Time *</label>
          <input
            type="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 ${
              errors.time ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
        </div>
      </div>

      {/* Flight Number */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          ✈️ Flight Number {isAirportPickup && <span className="text-red-500">*</span>}
          {isAirportPickup && (
            <span className="text-sm font-normal text-gray-600 ml-2">
              (Required for airport pickups)
            </span>
          )}
        </label>
        <input
          type="text"
          name="flightNumber"
          value={formData.flightNumber}
          onChange={handleChange}
          placeholder="e.g., BA123"
          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 ${
            errors.flightNumber ? 'border-red-400' : 'border-gray-300'
          }`}
        />
        {errors.flightNumber && <p className="text-red-500 text-sm mt-1">{errors.flightNumber}</p>}
        {isAirportPickup && !errors.flightNumber && (
          <p className="text-sm text-blue-600 mt-1">
            We'll track your flight for timely pickup
          </p>
        )}
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">👤 Name *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 ${
              errors.name ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">📞 Phone *</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 ${
              errors.phone ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          📧 Email *
        </label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email address"
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 font-bold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-900 border-t-transparent mr-2"></div>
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