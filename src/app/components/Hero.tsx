'use client';

export default function Hero() {
  const scrollToQuote = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/images/hero2.jpg')",
          }}
        />
        {/* Darker Overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>
      
      <div className="relative z-10 mx-auto px-4 py-20 w-full max-w-4xl">
        <div className="text-center">
          {/* Award Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-gradient-to-r from-amber-600/20 to-amber-700/20 backdrop-blur-sm rounded-full border border-amber-600/40">
            <div className="w-4 h-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
              <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm font-medium text-amber-50">Award-Winning Service</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            London Airport Transfers
          </h1>
          
          {/* Description */}
          <p className="mb-8 text-lg text-white/90 md:text-xl lg:text-2xl leading-relaxed max-w-2xl mx-auto">
            Premium chauffeur service for all London airports. Experience luxury, reliability, and punctuality with every journey.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToQuote}
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center font-semibold"
            >
              Get a Quote 
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button 
              onClick={scrollToContact}
              className="text-white border-2 border-white/40 hover:bg-white/20 hover:border-white/60 text-lg px-8 py-4 rounded-lg transition-all font-semibold backdrop-blur-sm"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Stats Grid - Centered below content */}
        <div className="mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl text-center border border-amber-600/30">
              <div className="text-3xl font-bold text-amber-500 mb-2">30+</div>
              <div className="text-sm text-slate-300">Years Experience</div>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl text-center border border-amber-600/30">
            <div className="text-3xl font-bold text-amber-500 mb-2">50k+</div>
              <div className="text-sm text-slate-300">Airport Transfers</div>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl text-center border border-amber-600/30">
              <div className="text-3xl font-bold text-amber-500 mb-2">24/7</div>
              <div className="text-sm text-slate-300">Available Service</div>
            </div>
            <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl text-center border border-amber-600/30">
              <div className="text-3xl font-bold text-amber-500 mb-2">5</div>
              <div className="text-sm text-slate-300">London Airports</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}