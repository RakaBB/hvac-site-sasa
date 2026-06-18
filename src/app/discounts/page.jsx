import Link from 'next/link'
import { Phone, CalendarCheck, CheckCircle } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PHONE_HREF = 'tel:+14805550192'
const PHONE = '(480) 555-0192'

export const metadata = {
  title: 'HVAC Discounts | Senior, Military & Disability | Desert Cool',
  description: 'Desert Cool offers 10% labor discounts for senior citizens, those with disabilities, and military/first responders across Phoenix, Scottsdale, Mesa, Gilbert, and Tempe.',
}

const discounts = [
  {
    emoji: '🧓',
    title: 'Senior Citizens',
    subtitle: 'Age 65 and older',
    discount: '10% off all labor',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    details: [
      'Valid for homeowners age 65 and older',
      'Applies to all labor charges',
      'Stackable with maintenance plan member discounts',
      'Proof of age may be requested at time of service',
    ],
  },
  {
    emoji: '♿',
    title: 'Accessibility & Disability',
    subtitle: 'Qualifying conditions',
    discount: '10% off all labor',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    details: [
      'For homeowners with qualifying disabilities',
      'Applies to all labor charges',
      'We believe everyone deserves comfortable, affordable service',
      'Verification may be requested at time of service',
    ],
  },
  {
    emoji: '🎖️',
    title: 'Military & First Responders',
    subtitle: 'Active, veteran, or retired',
    discount: '10% off all labor',
    bg: 'bg-red-50',
    border: 'border-red-100',
    details: [
      'Active duty, veterans, and retired military',
      'Police, fire, EMT, and first responders',
      'Applies to all labor charges',
      'Military ID or badge may be requested at time of service',
    ],
  },
]

export default function DiscountsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-slate-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="section-label text-orange-400 mb-3">Community First</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 text-balance">
              Discounts for Our Community
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              We believe everyone deserves a cool, comfortable home — especially those who've served and sacrificed so much for our communities.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {discounts.map(({ emoji, title, subtitle, discount, bg, border, details }) => (
                <div key={title} className={`card p-7 ${bg} ${border}`}>
                  <div className="text-5xl mb-5">{emoji}</div>
                  <h2 className="font-display font-bold text-xl text-slate-900 mb-1">{title}</h2>
                  <p className="text-slate-500 text-sm mb-3">{subtitle}</p>
                  <span className="inline-block bg-orange-600 text-white font-bold text-sm px-4 py-1.5 rounded-full mb-5">
                    {discount}
                  </span>
                  <ul className="space-y-2.5">
                    {details.map(d => (
                      <li key={d} className="flex items-start gap-2 text-slate-600 text-sm">
                        <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 text-center max-w-2xl mx-auto">
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                * Discount verification may be required at the time of service appointment. Discounts apply to labor charges only and may not be combined with other promotional offers unless otherwise stated.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={PHONE_HREF} className="btn-primary">
                  <Phone className="w-5 h-5" />
                  Call to Schedule
                </a>
                <Link href="/contact" className="btn-secondary">
                  <CalendarCheck className="w-5 h-5" />
                  Book Online
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
