import Link from 'next/link'
import { CheckCircle, Phone, CalendarCheck, Star, ShieldCheck, Clock } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PHONE_HREF = 'tel:+14805550192'
const PHONE = '(480) 555-0192'

export const metadata = {
  title: 'HVAC Maintenance Plans | Desert Cool Phoenix & East Valley',
  description: 'Protect your A/C with our Standard Coil Care or Premium Comfort maintenance plans. Priority service, repair discounts, and year-round peace of mind.',
}

export default function PlansPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-slate-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="section-label text-orange-400 mb-3">Membership Plans</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 text-balance">
              Protect Your System Year-Round
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Join a maintenance plan and stop worrying about surprise breakdowns. We keep your system healthy so you stay cool all summer long.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            {/* Why maintenance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
              {[
                { icon: ShieldCheck, title: 'Prevent Breakdowns', desc: 'Catch problems before they become costly failures — especially critical before Arizona\'s brutal summers.' },
                { icon: Star, title: 'Save on Energy', desc: 'A clean, well-maintained system runs more efficiently and costs less to operate month after month.' },
                { icon: Clock, title: 'Extend Equipment Life', desc: 'Regular service can add years to your A/C\'s lifespan, protecting your investment.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center p-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="font-display font-bold text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            {/* Plan cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {/* Standard */}
              <div className="card p-8 flex flex-col">
                <div className="mb-6">
                  <p className="section-label mb-2">Standard Plan</p>
                  <h2 className="font-display font-bold text-2xl text-slate-900 mb-2">Coil Care Plan</h2>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    The essentials — an annual coil cleaning and system inspection to keep your unit running right. Perfect for newer systems or budget-conscious homeowners.
                  </p>
                </div>
                <ul className="space-y-4 flex-1 mb-8">
                  {[
                    ['Annual Outdoor Coil Cleaning', 'Our most-requested service. Arizona dust clogs coils fast.'],
                    ['Annual System Inspection', 'Full visual check of your unit\'s key components.'],
                    ['Filter Replacement Visit', 'We bring and install a replacement filter during your visit.'],
                    ['5% Repair Discount', 'Any repair work gets a 5% labor discount for plan members.'],
                  ].map(([title, detail]) => (
                    <li key={title} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-slate-800 text-sm font-semibold">{title}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href="/contact?plan=standard" className="btn-secondary w-full">
                  <CalendarCheck className="w-5 h-5" />
                  Join Standard Plan
                </Link>
              </div>

              {/* Premium */}
              <div className="relative card p-8 flex flex-col bg-slate-900 border-slate-900 shadow-2xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
                <div className="mb-6">
                  <p className="text-orange-400 font-semibold text-sm tracking-widest uppercase mb-2">Premium Plan</p>
                  <h2 className="font-display font-bold text-2xl text-white mb-2">Comfort Plan</h2>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Comprehensive care for homeowners who want total peace of mind. Two cleanings per year plus deeper diagnostics.
                  </p>
                </div>
                <ul className="space-y-4 flex-1 mb-8">
                  {[
                    ['Two Annual Coil Cleanings', 'Spring prep + fall recovery after monsoon season.'],
                    ['Refrigerant Pressure Check', 'Verify refrigerant levels are in spec for peak cooling.'],
                    ['Electrical Component Inspection', 'Capacitors, contractors, wiring — we check it all.'],
                    ['Drain Line Cleaning', 'Prevent water backup and moisture damage.'],
                    ['Priority Scheduling', 'Jump the queue when you need service fast.'],
                    ['10% Repair Discount', 'Double the savings on any repair work needed.'],
                  ].map(([title, detail]) => (
                    <li key={title} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-white text-sm font-semibold">{title}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href="/contact?plan=premium" className="btn-primary w-full">
                  <CalendarCheck className="w-5 h-5" />
                  Join Premium Plan
                </Link>
              </div>
            </div>

            <p className="text-center mt-10 text-slate-500 text-sm">
              Questions about which plan is right for you?{' '}
              <a href={PHONE_HREF} className="text-orange-600 font-semibold hover:text-orange-700">Call us at {PHONE}</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
