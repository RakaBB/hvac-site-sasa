import Link from 'next/link'
import { Wind, Phone, MapPin, Clock } from 'lucide-react'

const PHONE = '(480) 555-0192'
const PHONE_HREF = 'tel:+14805550192'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center">
                <Wind className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-white text-lg">
                Desert<span className="text-orange-400">Cool</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Reliable air conditioning repair and maintenance for Arizona homes. Locally owned, community focused.
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 text-orange-400 font-semibold hover:text-orange-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                ['/', 'Home'],
                ['/services', 'Services'],
                ['/plans', 'Maintenance Plans'],
                ['/discounts', 'Discounts'],
                ['/about', 'About Us'],
                ['/contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-orange-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Service Areas</h3>
            <ul className="space-y-2.5">
              {['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Gilbert', 'Queen Creek'].map(city => (
                <li key={city} className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                  {city}, AZ
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Business Hours</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex justify-between gap-4">
                <span>Mon – Fri</span>
                <span className="text-white">7 AM – 7 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-white">8 AM – 5 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-white">By Appointment</span>
              </li>
            </ul>
            <div className="mt-5 bg-orange-600/10 border border-orange-600/20 rounded-xl p-3">
              <p className="text-orange-400 text-xs font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Emergency service available
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-12 pt-8 space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
            <strong className="text-slate-400">Disclaimer:</strong> Not a licensed contractor. All services are performed within Arizona handyman exemption limits.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Desert Cool HVAC. All rights reserved.</p>
            <p>Serving Phoenix, Scottsdale, Tempe, Mesa, Gilbert &amp; Queen Creek, AZ</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
