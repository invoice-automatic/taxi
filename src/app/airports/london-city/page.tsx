import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BookingForm from "../../components/BookingForm";
import ScrollButton from "../../components/ScrollButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "London City Airport Transfers | Professional Chauffeur Service to LCY",
  description: "Reliable London City Airport transfers with meet & greet service. Professional drivers, flight monitoring, and fixed rates. Available 24/7 for London City Airport.",
  keywords: "London City airport transfers, LCY transfers, City airport taxi, City airport chauffeur, London City transport",
};

export default function LondonCityPage() {
  const terminal = {
    name: "Main Terminal",
    airlines: "British Airways, KLM, Lufthansa, SWISS, Luxair",
    meetingPoint: "Arrivals Hall - Near Information Desk",
    facilities: "Shops, restaurants, lounges, business services, fast-track security"
  };

  const popularRoutes = [
    { area: "Canary Wharf", time: "15-25 mins", distance: "3 miles" },
    { area: "Central London", time: "25-40 mins", distance: "6 miles" },
    { area: "Stratford", time: "20-30 mins", distance: "5 miles" },
    { area: "Paddington", time: "35-50 mins", distance: "9 miles" },
    { area: "Westminster", time: "30-45 mins", distance: "7 miles" },
  ];

  const faqs = [
    {
      question: "How early should I book my City Airport transfer?",
      answer: "We recommend booking at least 24 hours in advance to guarantee availability, especially during busy periods. Last-minute bookings are accepted subject to driver availability."
    },
    {
      question: "What is included in the meet & greet service?",
      answer: "Your driver will wait in the arrivals hall with a name board, help with luggage, and track your flight in real-time. 45 minutes of free waiting time is included for international flights."
    },
    {
      question: "What if my flight is delayed?",
      answer: "We monitor all flights in real-time. If your flight is delayed, your driver will automatically adjust the pickup time at no extra charge."
    },
    {
      question: "How do I find my driver at City Airport?",
      answer: "Your driver will meet you in the arrivals hall at the designated meeting point, holding a sign with your name and our company logo."
    },
    {
      question: "Can I book a return journey?",
      answer: "Yes! You can book both your arrival and departure transfers. Special rates are available for return bookings."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit and debit cards. Payment can be made securely online when booking, or you can pay the driver by card or cash."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pt-32 pb-20">
        <div className="absolute inset-0 bg-[url('/images/city-bg.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm mb-6">
            <Link href="/" className="text-blue-300 hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/airports" className="text-blue-300 hover:underline">Airports</Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">London City Airport</span>
          </nav>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-900/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-blue-900/30">
                <span className="text-sm font-medium">🏙️ Closest Airport to Central London</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                London City Airport Transfers
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Professional chauffeur service to and from London City Airport (LCY). Serving the main terminal with reliable, comfortable, and punctual transfers available 24/7.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-blue-300">1</div>
                  <div className="text-sm">Terminal</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-blue-300">45min</div>
                  <div className="text-sm">Free Waiting</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-blue-300">24/7</div>
                  <div className="text-sm">Available</div>
                </div>
              </div>
            </div>
            {/* Quick Facts Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 text-gray-900">
              <h3 className="text-2xl font-bold mb-6 text-blue-900">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-gray-600">Newham, East London, E16</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🛫</span>
                  <div>
                    <div className="font-semibold">Annual Passengers</div>
                    <div className="text-gray-600">5+ million</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <div className="font-semibold">Destinations</div>
                    <div className="text-gray-600">50+ worldwide</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏢</span>
                  <div>
                    <div className="font-semibold">Terminal</div>
                    <div className="text-gray-600">Main Terminal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About City Airport Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                About London City Airport
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  <strong className="text-gray-900">London City Airport (LCY)</strong> is the closest airport to Central London, handling over 5 million passengers annually. Located in Newham, East London, City Airport offers flights to over 50 destinations, mainly business and European routes.
                </p>
                <p>
                  The airport operates a single main terminal, serving a range of airlines and destinations. City Airport is favored by business travelers for its fast-track security and proximity to Canary Wharf and the City.
                </p>
                <p>
                  Our professional transfer service ensures you arrive at or depart from City Airport stress-free, with experienced drivers who know the terminal and the best routes to avoid traffic.
                </p>
              </div>
              <div className="mt-8 bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-900">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Pro Tip</h4>
                    <p className="text-gray-700">
                      City Airport is busiest during weekday mornings and evenings. Book your transfer in advance and allow extra time during these periods.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Why Choose Our City Airport Service?</h3>
              <ul className="space-y-4">
                {[
                  "Real-time flight monitoring for all arrivals",
                  "45 minutes free waiting time included",
                  "Meet & greet in arrivals hall with name board",
                  "Main terminal covered",
                  "Professional drivers with airport experience",
                  "Fixed prices - no surge charges",
                  "Spacious vehicles for all luggage sizes",
                  "Available 24/7 including nights and weekends"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-blue-300 text-xl">✓</span>
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Terminal Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              City Airport Terminal Guide
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We serve City Airport's main terminal with a designated meeting point for easy pickup
            </p>
          </div>
          <div className="grid md:grid-cols-1 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{terminal.name}</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-1">MAJOR AIRLINES</div>
                  <div className="text-gray-700">{terminal.airlines}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-1">MEETING POINT</div>
                  <div className="text-gray-700 flex items-center gap-2">
                    <span className="text-blue-900">📍</span>
                    {terminal.meetingPoint}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-1">FACILITIES</div>
                  <div className="text-gray-700">{terminal.facilities}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-blue-900/10 rounded-2xl p-6 border border-blue-900/30">
            <div className="flex items-start gap-3">
              <span className="text-2xl">ℹ️</span>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Meeting Your Driver</h4>
                <p className="text-gray-700">
                  Your driver will be waiting in the arrivals hall at the designated meeting point with a name board displaying your name and our company logo. They will assist with luggage and guide you to the vehicle. If you have any issues locating your driver, please call the number provided in your booking confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Popular Routes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Popular Routes from City Airport
            </h2>
            <p className="text-xl text-gray-600">
              Estimated journey times to popular destinations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:border-blue-900 transition-all">
                <div className="text-blue-900 text-3xl mb-3">🚗</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{route.area}</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Journey time:</span>
                    <span className="font-semibold text-gray-900">{route.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Distance:</span>
                    <span className="font-semibold text-gray-900">{route.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              *Journey times are approximate and may vary based on traffic conditions and time of day
            </p>
            <ScrollButton
              targetId="booking-form"
              className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Your City Airport Transfer Quote
            </ScrollButton>
          </div>
        </div>
      </section>
      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about City Airport transfers
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-start gap-3">
                  <span className="text-blue-900">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Booking Form Section */}
      <section id="booking-form" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Book Your City Airport Transfer
            </h2>
            <p className="text-xl text-gray-600">
              Fill in your details and we'll get back to you with a competitive quote
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-200">
            <BookingForm />
          </div>
        </div>
      </section>
      {/* Additional Info Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-3">Fully Licensed & Insured</h3>
              <p className="text-white/80">
                All our drivers are PCO licensed with enhanced DBS checks and comprehensive insurance coverage.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-bold mb-3">Flight Monitoring</h3>
              <p className="text-white/80">
                We track your flight in real-time and adjust pickup times automatically for delays.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💷</div>
              <h3 className="text-xl font-bold mb-3">Fixed Pricing</h3>
              <p className="text-white/80">
                No surge pricing or hidden fees. The price you see is the price you pay.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
