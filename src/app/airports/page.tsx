import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollButton from "../components/ScrollButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "London Airport Transfers | All Major London Airports",
  description: "Professional airport transfer services to all major London airports: Heathrow, Gatwick, Stansted, Luton, and London City. 24/7 service with meet & greet.",
  keywords: "London airports, airport transfers, Heathrow, Gatwick, Stansted, Luton, London City Airport",
};

export default function AirportsPage() {
  const airports = [
    {
      name: "Heathrow Airport",
      code: "LHR",
      location: "West London (Hounslow)",
      distance: "14 miles from Central London",
      terminals: "4 terminals (2, 3, 4, 5)",
      passengers: "79+ million annually",
      description: "The UK's largest and busiest airport, serving as a major international gateway with connections to 185+ destinations worldwide.",
      href: "/airports/heathrow",
      available: true,
      color: "from-blue-600 to-blue-800",
      icon: "🛫",
      features: [
        "Busiest UK airport",
        "185+ destinations",
        "British Airways hub",
        "Excellent shopping & dining"
      ]
    },
    {
      name: "Gatwick Airport",
      code: "LGW",
      location: "West Sussex (Crawley)",
      distance: "28 miles from Central London",
      terminals: "2 terminals (North & South)",
      passengers: "46+ million annually",
      description: "The UK's second-busiest airport, popular for European and long-haul flights with two distinct terminals.",
      href: "/airports/gatwick",
      available: true,
      color: "from-green-600 to-green-800",
      icon: "✈️",
      features: [
        "Second busiest UK airport",
        "North & South terminals",
        "Charter flight hub",
        "Good transport links"
      ]
    },
    {
      name: "Stansted Airport",
      code: "STN",
      location: "Essex",
      distance: "36 miles from Central London",
      terminals: "1 terminal",
      passengers: "28+ million annually",
      description: "London's third-busiest airport, serving primarily European destinations and budget carriers like Ryanair.",
      href: "/airports/stansted",
      available: true,
      color: "from-purple-600 to-purple-800",
      icon: "🛩️",
      features: [
        "Budget airline hub",
        "Ryanair base",
        "European destinations",
        "Single terminal"
      ]
    },
    {
      name: "Luton Airport",
      code: "LTN",
      location: "Bedfordshire",
      distance: "32 miles from Central London",
      terminals: "1 terminal",
      passengers: "18+ million annually",
      description: "A popular choice for budget airlines and charter flights, serving mainly European destinations.",
      href: "/airports/luton",
      available: true,
      color: "from-orange-600 to-orange-800",
      icon: "🛬",
      features: [
        "Budget friendly",
        "EasyJet hub",
        "European focus",
        "24-hour operation"
      ]
    },
    {
      name: "London City Airport",
      code: "LCY",
      location: "Newham, East London",
      distance: "6 miles from Central London",
      terminals: "1 terminal",
      passengers: "5+ million annually",
      description: "The closest airport to Central London, favored by business travelers with quick access to Canary Wharf and the City.",
      href: "/airports/london-city",
      available: true,
      color: "from-red-600 to-red-800",
      icon: "🏙️",
      features: [
        "Closest to city center",
        "Business travel focus",
        "Quick security",
        "Short runway"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#022C60] via-[#033d7f] to-[#022C60] text-white pt-32 pb-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/airports-bg.jpg')] bg-cover bg-center"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-[#FAB120]/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-[#FAB120]/30">
            <span className="text-sm font-medium">✈️ All Major London Airports</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            London Airport Transfers
          </h1>
          <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
            Professional chauffeur service to and from all London airports. 
            Choose your airport below for detailed information and booking.
          </p>
        </div>
      </section>

      {/* Airports Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {airports.map((airport, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200"
              >
                <div className={`bg-gradient-to-br ${airport.color} p-8 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-5xl mb-4">{airport.icon}</div>
                      <h2 className="text-3xl font-bold mb-2">{airport.name}</h2>
                      <div className="text-2xl font-mono font-bold opacity-90">{airport.code}</div>
                    </div>
                    {airport.available && (
                      <div className="bg-[#FAB120] text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                        DETAILED PAGE
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Location</div>
                      <div className="font-semibold text-gray-900">{airport.location}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Distance</div>
                      <div className="font-semibold text-gray-900">{airport.distance}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Terminals</div>
                      <div className="font-semibold text-gray-900">{airport.terminals}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Passengers</div>
                      <div className="font-semibold text-gray-900">{airport.passengers}</div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {airport.description}
                  </p>

                  <div className="mb-6">
                    <div className="text-sm font-semibold text-gray-700 mb-3">Key Features:</div>
                    <div className="grid grid-cols-2 gap-2">
                      {airport.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="text-[#FAB120]">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {airport.available ? (
                    <Link
                      href={airport.href}
                      className="block w-full bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 font-bold text-center py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      View {airport.name} Details →
                    </Link>
                  ) : (
                    <ScrollButton
                      targetId="contact"
                      className="block w-full bg-gray-800 hover:bg-gray-700 text-white font-bold text-center py-4 rounded-xl transition-all duration-200"
                    >
                      Book {airport.name} Transfer
                    </ScrollButton>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Airport Transfer Service?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional, reliable transfers to all London airports
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                ⏱️
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">45 Minutes Free Waiting</h3>
              <p className="text-gray-600 leading-relaxed">
                We monitor your flight in real-time and adjust for delays. Enjoy 45 minutes of complimentary waiting time.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                👋
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Meet & Greet Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Your driver meets you in arrivals with a name board and assists with luggage to your vehicle.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                💷
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fixed Transparent Pricing</h3>
              <p className="text-gray-600 leading-relaxed">
                No hidden fees or surge pricing. The quote you receive is the final price you pay.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                🛡️
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Licensed & Insured</h3>
              <p className="text-gray-600 leading-relaxed">
                All drivers are fully licensed, DBS checked, and our vehicles are comprehensively insured.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                🚗
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Modern Fleet</h3>
              <p className="text-gray-600 leading-relaxed">
                Choose from saloons, estates, luxury vehicles, or people carriers to suit your needs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FAB120] to-[#e09e1d] rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                🌙
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">24/7 Availability</h3>
              <p className="text-gray-600 leading-relaxed">
                We operate around the clock, every day of the year, including nights, weekends, and holidays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#022C60] to-[#033d7f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Book Your Airport Transfer?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Get a competitive quote for your journey to or from any London airport
          </p>
          <Link
            href="/#quote-form"
            className="inline-block bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 font-bold text-lg px-10 py-5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Get Your Free Quote Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
