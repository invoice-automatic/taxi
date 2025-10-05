"use client"

export default function Services() {
  const services = [
    {
      icon: '🕒',
      title: "24/7 Airport Service",
      description: "Round-the-clock airport transfers to meet all flight schedules, including early morning and late night arrivals and departures."
    },
    {
      icon: '🛡️',
      title: "Safe & Secure",
      description: "Fully licensed professional drivers with enhanced DBS checks and regularly maintained vehicles for your complete peace of mind."
    },
    {
      icon: '⏱️',
      title: "Punctual & Reliable",
      description: "Real-time flight tracking ensures we're always on time. Free waiting time included for all airport pickups."
    },
    {
      icon: '⭐',
      title: "Luxury Vehicles",
      description: "Premium executive vehicles with spacious leather interiors, climate control, and complimentary refreshments."
    },
    {
      icon: '💷',
      title: "Fixed Airport Rates",
      description: "Transparent, all-inclusive pricing with no hidden charges. Your quote is guaranteed with no surge pricing."
    },
    {
      icon: '👋',
      title: "Meet & Greet Service",
      description: "Professional meet & greet in arrivals with name boards, luggage assistance, and flight monitoring included."
    }
  ];

  const vehicles = [
    {
      name: "Standard Sedan",
      capacity: "Up to 4 passengers",
      luggage: "2 suitcases + hand luggage",
      description: "Perfect for couples and small groups",
      features: ["Air Conditioning", "GPS Tracking", "Complimentary Water"]
    },
    {
      name: "Estate Car",
      capacity: "Up to 4 passengers",
      luggage: "4 suitcases + hand luggage", 
      description: "Extra space for larger luggage",
      features: ["Spacious Boot", "Child Seats Available", "Phone Chargers"]
    },
    {
      name: "Executive Luxury",
      capacity: "Up to 3 passengers",
      luggage: "3 suitcases + hand luggage",
      description: "Premium comfort for business travel",
      features: ["Leather Interior", "Premium Audio", "WiFi Available"]
    },
    {
      name: "People Carrier",
      capacity: "Up to 7 passengers",
      luggage: "6 suitcases + hand luggage",
      description: "Ideal for families and groups",
      features: ["7 Seats", "Extra Legroom", "DVD Entertainment"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Services Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-[#FAB120]/20 backdrop-blur-sm rounded-full border border-[#FAB120]/30">
            <span className="text-sm font-medium text-gray-700">Premium Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Our Service?
          </h2>
          <div className="w-20 h-1 bg-[#FAB120] rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the difference with London's most reliable airport transfer service. 
            We combine luxury, reliability, and exceptional customer care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vehicle Fleet Section */}
        <div className="bg-white rounded-3xl shadow-xl p-12 border border-gray-200">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-6">
              Our Vehicle Fleet
            </h3>
            <div className="w-20 h-1 bg-[#FAB120] rounded-full mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our modern, well-maintained fleet designed for comfort and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {vehicles.map((vehicle, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">
                      {vehicle.name}
                    </h4>
                    <p className="text-gray-600 text-lg mb-4">
                      {vehicle.description}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-[#FAB120] rounded-full flex items-center justify-center text-white text-xl">
                    🚗
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center bg-blue-50 rounded-xl py-3">
                    <div className="text-sm text-gray-600 mb-1">Capacity</div>
                    <div className="font-semibold text-gray-900">{vehicle.capacity}</div>
                  </div>
                  <div className="text-center bg-green-50 rounded-xl py-3">
                    <div className="text-sm text-gray-600 mb-1">Luggage</div>
                    <div className="font-semibold text-gray-900">{vehicle.luggage}</div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h5 className="font-semibold text-gray-900 mb-3">Features:</h5>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAB120]/10 text-gray-700 text-sm font-medium"
                      >
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 pt-8 border-t border-gray-200">
            <p className="text-lg text-gray-600 mb-6">
              Not sure which vehicle is right for you?
            </p>
            <button
              onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              🚕 Get Personalized Recommendation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}