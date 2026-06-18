import { Phone, Clock, MapPin } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

const PHONE_HREF = 'tel:+14805550192'
const PHONE = '(480) 555-0192'

export const metadata = {
  title: 'Contact Desert Cool HVAC | Book A/C Service Phoenix & East Valley',
  description: 'Book air conditioning repair or maintenance in Phoenix, Scottsdale, Mesa, Tempe, Gilbert, or Queen Creek. Same-day service available. Call or fill out the form.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-slate-900 py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="section-label text-orange-400 mb-3">Contact Us</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-5">
              Book Service or Get a Quote
            </h1>
            <p className="text-slate-400 text-lg max-w-lg mx-auto">
              Fill out the form and we'll reach out within 1 business hour. For A/C emergencies, please call directly.
            </p>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 mt-6 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-2xl px-8 py-4 shadow-xl transition-colors min-h-[56px]">
              <Phone className="w-5 h-5" />
              Emergency? Call Now — {PHONE}
            </a>
          </div>
        </section>

        <section className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Form */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                <h2 className="font-display font-bold text-xl text-slate-900 mb-6">Request Service</h2>
                <ContactForm />
              </div>

              {/* Info */}
              <div className="space-y-5">
                <div className="card p-6">
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-orange-600" />
                    Phone
                  </h3>
                  <a href={PHONE_HREF} className="text-2xl font-bold text-orange-600 hover:text-orange-700 block mb-1">
                    {PHONE}
                  </a>
                  <p className="text-slate-500 text-sm">Call or text — we respond fast</p>
                </div>

                <div className="card p-6">
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    Hours
                  </h3>
                  <div className="space-y-2.5 text-sm">
                    {[
                      ['Monday – Friday', '7:00 AM – 7:00 PM'],
                      ['Saturday', '8:00 AM – 5:00 PM'],
                      ['Sunday', 'By Appointment'],
                    ].map(([d, h]) => (
                      <div key={d} className="flex justify-between">
                        <span className="text-slate-500">{d}</span>
                        <span className="font-semibold text-slate-900">{h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 bg-orange-50 rounded-xl p-3 text-sm text-orange-700 font-medium">
                    Emergency service available outside regular hours
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    Service Area
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Gilbert', 'Queen Creek'].map(c => (
                      <span key={c} className="bg-orange-50 text-orange-700 text-sm px-3 py-1.5 rounded-full font-medium">
                        {c}, AZ
                      </span>
                    ))}
                  </div>
                </div>

                <div className="card overflow-hidden" style={{ height: '220px' }}>
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center">
                    <div className="text-center px-4">
                      <MapPin className="w-10 h-10 text-orange-600 mx-auto mb-3" />
                      <p className="font-semibold text-slate-700">Serving Greater Phoenix</p>
                      <p className="text-slate-500 text-sm mt-1">Phoenix Metro &amp; East Valley, Arizona</p>
                      <p className="text-slate-400 text-xs mt-3">
                        Replace this placeholder with a Google Maps embed by adding your API key and business address.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
