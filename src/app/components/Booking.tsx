import BookingForm from "./BookingForm";

export default function Booking() {
  return (
    <section id="quote-form" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Information */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-slate-900">
                Get Your Quote
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fill out the form and we'll get back to you shortly with the best price for your journey. 
                No hidden fees, no surprises.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Why Choose Us?</h3>
              <div className="space-y-3">
                {[
                  { icon: '🚗', text: 'Fixed prices - no surprise charges' },
                  { icon: '⏰', text: 'Free waiting time at airports' },
                  { icon: '✈️', text: '24/7 flight monitoring' },
                  { icon: '👔', text: 'Professional licensed drivers' },
                  { icon: '🔒', text: 'Fully insured and secure service' },
                  { icon: '💳', text: 'Multiple payment options' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-xl">{feature.icon}</span>
                    <span className="text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-amber-600/30">
              <h3 className="text-xl font-semibold text-amber-100 mb-4">Need Immediate Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-amber-100">Call Us Now</div>
                    <div className="text-lg text-amber-300 font-bold">020 3951 3610</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-amber-100">Available</div>
                    <div className="text-slate-300">Customer Support: 8 AM - 8 PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 sticky top-8">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}