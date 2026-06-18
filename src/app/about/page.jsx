import Link from 'next/link'
import { Phone, CalendarCheck, CheckCircle, Star, Clock, Wrench } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PHONE_HREF = 'tel:+14805550192'
const PHONE = '(480) 555-0192'

export const metadata = {
  title: 'About Desert Cool HVAC | Phoenix A/C Repair & Maintenance',
  description: 'Locally owned HVAC maintenance company serving Phoenix, Scottsdale, Mesa, Tempe, Gilbert, and Queen Creek. Honest pricing, preventative maintenance, and community-first values.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-slate-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="section-label text-orange-400 mb-3">Our Story</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 text-balance">
              Local HVAC Maintenance You Can Trust
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Built from experience, run by your neighbors, and committed to keeping Arizona homes comfortable for years to come.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
              <div>
                <h2 className="font-display font-bold text-2xl text-slate-900 mb-5">Why We Started</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Desert Cool HVAC was founded on a simple belief: Arizona homeowners deserve honest, affordable air conditioning service from someone who actually cares about their comfort — not just their invoice.
                  </p>
                  <p>
                    We started this company after years of watching homeowners get charged for unnecessary repairs, surprised by hidden fees, or left waiting days during the hottest part of summer. That's not how we do business.
                  </p>
                  <p>
                    We built Desert Cool around transparency, fair pricing, and the kind of service we'd want for our own families.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-slate-900 mb-5">Our Approach</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    We believe in <strong className="text-slate-800">preventative maintenance first</strong>. Arizona's desert climate is tough on HVAC equipment — the dust, the extreme heat, the monsoon humidity all take a toll. A $150 coil cleaning today can prevent a $1,500 compressor failure in July.
                  </p>
                  <p>
                    When we diagnose your system, we explain what we find in plain English, tell you what's urgent and what can wait, and never recommend work that isn't necessary. Your trust is more valuable to us than any single service call.
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="bg-slate-50 rounded-2xl p-8 mb-16">
              <h2 className="font-display font-bold text-2xl text-slate-900 mb-8 text-center">The Desert Cool Promise</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  ['Honest Diagnosis', 'We tell you what we find — not what maximizes our invoice.'],
                  ['On-Time Service', 'We respect your schedule and communicate proactively.'],
                  ['Upfront Pricing', 'No surprise charges. You approve everything before we start.'],
                  ['Community Discounts', 'Seniors, veterans, and those with disabilities get 10% off labor.'],
                  ['Quality Work', 'We take pride in every job and stand behind our service.'],
                  ['Local & Accountable', 'We live here too. Our reputation in this community matters.'],
                ].map(([title, desc]) => (
                  <div key={title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{title}</p>
                      <p className="text-slate-500 text-sm mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
              {[
                { value: '500+', label: 'Happy customers' },
                { value: '8+', label: 'Years serving AZ' },
                { value: '6', label: 'Cities served' },
                { value: '5★', label: 'Average rating' },
              ].map(({ value, label }) => (
                <div key={label} className="card p-6 text-center">
                  <p className="font-display font-bold text-3xl text-orange-600 mb-1">{value}</p>
                  <p className="text-slate-500 text-sm">{label}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-slate-500 mb-6 text-lg">Ready to experience the Desert Cool difference?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={PHONE_HREF} className="btn-primary text-lg px-8 py-4">
                  <Phone className="w-5 h-5" />
                  Call {PHONE}
                </a>
                <Link href="/contact" className="btn-secondary text-lg px-8 py-4">
                  <CalendarCheck className="w-5 h-5" />
                  Book Service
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
