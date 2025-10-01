export const metadata = {
  title: 'Privacy Policy | London Airport Transfers',
  description: 'Privacy Policy for London Airport Transfers',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-8">
            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Who we are</h2>
              <p className="text-gray-700">
                London Airport Transfers ("we", "us", or "our") provides pre-booked private hire and
                airport transfer services. We are the data controller responsible for your personal
                data collected through our website and related services.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Licensing and operator information</h2>
              <p className="text-gray-700">
                We operate under private hire operating licence number <strong>65340401</strong> and
                operator type <strong>Tier 0–10</strong>. All drivers engaged by us are fully licensed
                private hire drivers and vehicles, authorised by the relevant licensing authority, and
                hold valid insurance and right-to-work documentation.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Personal data we collect</h2>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Identity data: name, title.</li>
                <li>Contact data: email address, telephone number.</li>
                <li>Journey data: pickup/drop-off locations, dates/times, flight number, destination, passengers, vehicle preference.</li>
                <li>Communication data: messages, enquiry subject and any additional information you provide.</li>
                <li>Technical data: IP address, device/browser information, and basic analytics (where applicable).</li>
              </ul>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">4. How we use your data</h2>
              <p className="text-gray-700 mb-2">We process your personal data to:</p>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Respond to enquiries and provide quotes.</li>
                <li>Arrange and deliver journeys and customer support.</li>
                <li>Comply with licensing, legal, tax and accounting obligations.</li>
                <li>Improve our services and website security.</li>
              </ul>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Lawful bases</h2>
              <p className="text-gray-700">
                We rely on one or more of the following UK GDPR bases: performance of a contract (or steps
                prior to entering a contract), legitimate interests (e.g. responding to enquiries and
                ensuring service quality), and legal obligation (e.g. licensing and record-keeping).
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Sharing your data</h2>
              <p className="text-gray-700">
                We may share limited data with licensed drivers or subcontracted operators solely to
                fulfil your journey. We may also share data with payment providers, IT/hosting, email/
                communications providers, and regulators or law enforcement where required. We do not
                sell your personal data.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Data retention</h2>
              <p className="text-gray-700">
                We retain enquiry and booking records only as long as necessary for the purposes set out
                above, including regulatory and tax/accounting requirements, after which we securely delete
                or anonymise the data.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">8. International transfers</h2>
              <p className="text-gray-700">
                Where service providers are located outside the UK, we use appropriate safeguards (such as
                standard contractual clauses) to protect your information, where applicable.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Security</h2>
              <p className="text-gray-700">
                We use appropriate technical and organisational measures to protect your personal data
                against unauthorised access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Your rights</h2>
              <p className="text-gray-700">
                Subject to conditions and exemptions, you have rights under UK data protection law,
                including: access, rectification, erasure, restriction, objection, and data portability.
                You also have the right to complain to the Information Commissioner’s Office (ICO).
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Cookies and analytics</h2>
              <p className="text-gray-700">
                If we use cookies or analytics, they are for essential site functionality and service
                improvement. You can manage cookies through your browser settings.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">12. Contact us</h2>
              <p className="text-gray-700">
                For privacy questions or to exercise your rights, contact us at
                <br />
                <strong>Email:</strong> info@london-airport-transfers.com
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">13. Changes</h2>
              <p className="text-gray-700">
                We may update this Privacy Policy from time to time. We will post the latest version on
                this page with an updated “Last updated” date.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}


