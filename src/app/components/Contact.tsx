"use client";
import { useState } from 'react';
import { useToast } from './Toast';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-[#FAB120]/20 backdrop-blur-sm rounded-full border border-[#FAB120]/30">
            <span className="text-sm font-medium text-gray-700">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-[#FAB120] rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Have questions about our services? We're here to help! Reach out to us anytime - 
            our team is always ready to assist with your airport transfer needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h3>
              <p className="text-lg text-gray-600 mb-8">
                Get in touch with our friendly team. We're available 24/7 to ensure 
                your journey is smooth and stress-free.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="w-12 h-12 bg-[#FAB120] rounded-xl flex items-center justify-center text-white mr-4 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h4>
                  <p className="text-2xl font-bold text-[#022C60] mb-1">020 3951 3610</p>
                  <p className="text-gray-600">Available 24 hours, 7 days a week</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="w-12 h-12 bg-[#FAB120] rounded-xl flex items-center justify-center text-white mr-4 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h4>
                  <p className="text-lg font-semibold text-[#022C60] mb-1">info@london-airport-transfers.com</p>
                  <p className="text-gray-600">We typically reply within 1 hour</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="w-12 h-12 bg-[#FAB120] rounded-xl flex items-center justify-center text-white mr-4 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Service Hours</h4>
                  <p className="text-lg font-semibold text-gray-900 mb-1">24/7 Airport Transfers</p>
                  <p className="text-gray-600">Customer support: 8 AM - 8 PM daily</p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-gradient-to-br from-[#022C60] to-[#1e4a82] rounded-2xl p-8 text-white">
              <h4 className="text-xl font-semibold mb-4">Why Choose Us?</h4>
              <div className="space-y-3">
                {[
                  "✓ 30+ Years Experience",
                  "✓ 50,000+ Happy Customers", 
                  "✓ Professional Licensed Drivers",
                  "✓ Fully Insured Service",
                  "✓ Fixed Price Guarantee",
                  "✓ 24/7 Customer Support"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center text-sm">
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-200">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Send us a Message</h3>
              <p className="text-gray-600 text-lg">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
    
    const next: Record<string, string> = {};
    if (!formData.firstName) next.firstName = 'First name is required';
    if (!formData.lastName) next.lastName = 'Last name is required';
    if (!formData.email) next.email = 'Email is required';
    if (!formData.subject) next.subject = 'Subject is required';
    if (!formData.message) next.message = 'Message is required';
    
    setErrors(next);
    if (Object.keys(next).length > 0) {
      showError('Please fill in all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        name: `${formData.firstName} ${formData.lastName}`.trim(),
      };
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      showSuccess('Message sent! We will contact you shortly.');
      setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      showError('Sorry, something went wrong. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-gray-800 mb-2">
            First Name *
          </label>
          <input 
            type="text" 
            id="firstName" 
            name="firstName" 
            value={formData.firstName} 
            onChange={handleChange} 
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
              errors.firstName ? 'border-red-400' : 'border-gray-300'
            }`}
            placeholder="Your first name"
          />
          {errors.firstName && <p className="mt-2 text-sm text-red-500">{errors.firstName}</p>}
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-gray-800 mb-2">
            Last Name *
          </label>
          <input 
            type="text" 
            id="lastName" 
            name="lastName" 
            value={formData.lastName} 
            onChange={handleChange} 
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
              errors.lastName ? 'border-red-400' : 'border-gray-300'
            }`}
            placeholder="Your last name"
          />
          {errors.lastName && <p className="mt-2 text-sm text-red-500">{errors.lastName}</p>}
        </div>
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
          Email Address *
        </label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
            errors.email ? 'border-red-400' : 'border-gray-300'
          }`}
          placeholder="your.email@example.com"
        />
        {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
      </div>
      
      <div>
        <label htmlFor="subject" className="block text-sm font-semibold text-gray-800 mb-2">
          Subject *
        </label>
        <input 
          type="text" 
          id="subject" 
          name="subject" 
          value={formData.subject} 
          onChange={handleChange} 
          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white ${
            errors.subject ? 'border-red-400' : 'border-gray-300'
          }`}
          placeholder="What is this regarding?"
        />
        {errors.subject && <p className="mt-2 text-sm text-red-500">{errors.subject}</p>}
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-800 mb-2">
          Message *
        </label>
        <textarea 
          id="message" 
          name="message" 
          rows={5} 
          value={formData.message} 
          onChange={handleChange} 
          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FAB120] focus:border-[#FAB120] transition-all duration-200 text-gray-900 bg-white resize-none ${
            errors.message ? 'border-red-400' : 'border-gray-300'
          }`}
          placeholder="Please provide details about your enquiry..."
        ></textarea>
        {errors.message && <p className="mt-2 text-sm text-red-500">{errors.message}</p>}
      </div>
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 font-bold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-lg"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-900 border-t-transparent mr-2"></div>
            Sending Message...
          </span>
        ) : (
          '📨 Send Message'
        )}
      </button>
      
      <p className="text-center text-sm text-gray-600">
        We aim to respond to all enquiries within 1 hour during business hours
      </p>
    </form>
  );
}