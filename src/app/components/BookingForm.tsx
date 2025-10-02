'use client';

import { useState } from 'react';
import { useToast } from './Toast';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    tripType: 'inbound',
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    flightNumber: '',
    destination: '',
    luggage: '',
    passengers: '1',
    name: '',
    phone: '',
    email: '',
    vehicleType: 'standard'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    // Require different locations based on trip type
    if (formData.tripType === 'outbound') {
      if (!formData.pickup) nextErrors.pickup = 'Pickup is required';
      if (!formData.dropoff) nextErrors.dropoff = 'Airport is required';
    } else {
      if (!formData.dropoff) nextErrors.dropoff = 'Airport is required';
      if (!formData.destination) nextErrors.destination = 'Destination is required';
    }
    if (!formData.date) nextErrors.date = 'Date is required';
    if (!formData.time) nextErrors.time = 'Time is required';
    if (!formData.name) nextErrors.name = 'Name is required';
    if (!formData.phone) nextErrors.phone = 'Phone is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev } as Record<string, string>;
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) {
      showError('Please fix the highlighted fields.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(await res.text());
      showSuccess('Enquiry sent! We will contact you shortly.');
      setFormData({
        tripType: 'inbound',
        pickup: '',
        dropoff: '',
        date: '',
        time: '',
        flightNumber: '',
        destination: '',
        luggage: '',
        passengers: '1',
        name: '',
        phone: '',
        email: '',
        vehicleType: 'standard'
      });
      setErrors({});
    } catch (err) {
      showError('Sorry, something went wrong sending your enquiry. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Make an Enquiry
          </h2>
          <p className="text-lg text-gray-600">
            Tell us your trip details and we’ll get back with a quote.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Trip Type */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <span className="block text-sm font-medium text-gray-700 mb-2">Trip type</span>
                <div className="flex items-center gap-6">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="tripType"
                      value="inbound"
                      checked={formData.tripType === 'inbound'}
                      onChange={handleChange}
                    />
                    <span>Inbound (Arrival)</span>
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="tripType"
                      value="outbound"
                      checked={formData.tripType === 'outbound'}
                      onChange={handleChange}
                    />
                    <span>Outbound (Departure)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pickup Location */}
              {formData.tripType === 'outbound' && (
              <div>
                <label htmlFor="pickup" className="block text-sm font-medium text-gray-700 mb-2">
                  Pickup Location *
                </label>
                <input
                  type="text"
                  id="pickup"
                  name="pickup"
                  required
                  value={formData.pickup}
                  onChange={handleChange}
                  placeholder="Enter pickup address or hotel name"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.pickup ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.pickup && <p className="mt-1 text-sm text-red-600">{errors.pickup}</p>}
              </div>
              )}

              {/* Airport Selection */}
              <div>
                <label htmlFor="dropoff" className="block text-sm font-medium text-gray-700 mb-2">
                  {formData.tripType === 'outbound' ? 'Departure airport *' : 'Arrival airport *'}
                </label>
                <select
                  id="dropoff"
                  name="dropoff"
                  required
                  value={formData.dropoff}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.dropoff ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select Airport</option>
                  <option value="Heathrow (LHR)">Heathrow (LHR)</option>
                  <option value="Gatwick (LGW)">Gatwick (LGW)</option>
                  <option value="Stansted (STN)">Stansted (STN)</option>
                  <option value="Luton (LTN)">Luton (LTN)</option>
                  <option value="London City (LCY)">London City (LCY)</option>
                </select>
                {errors.dropoff && <p className="mt-1 text-sm text-red-600">{errors.dropoff}</p>}
              </div>

              {/* Flight Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Flight Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.date ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
              </div>

              {/* Flight Time */}
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                  Flight Time *
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.time ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
              </div>

              {/* Destination - inbound only */}
              {formData.tripType === 'inbound' && (
              <div>
                <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                  Destination address *
                </label>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  required
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Enter destination address"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.destination ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination}</p>}
              </div>
              )}

              {/* Flight Number */}
              <div>
                <label htmlFor="flightNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Flight Number
                </label>
                <input
                  type="text"
                  id="flightNumber"
                  name="flightNumber"
                  value={formData.flightNumber}
                  onChange={handleChange}
                  placeholder="e.g., BA123"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>

              {/* Passengers */}
              <div>
                <label htmlFor="passengers" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Passengers
                </label>
                <select
                  id="passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5+ Passengers</option>
                </select>
              </div>

              {/* Number of bags */}
              <div>
                <label htmlFor="luggage" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of bags
                </label>
                <select
                  id="luggage"
                  name="luggage"
                  value={formData.luggage}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="">Select</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5+">5+</option>
                </select>
              </div>

              {/* Vehicle Type */}
              <div>
                <label htmlFor="vehicleType" className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Type
                </label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="standard">Standard</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                  <option value="minivan">Minivan</option>
                </select>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-6">
                <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending…' : 'Send Enquiry'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
