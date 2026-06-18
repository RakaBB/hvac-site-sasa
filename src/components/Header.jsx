'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, Menu, X, Wind, CalendarCheck } from 'lucide-react'

const PHONE = '(480) 555-0192'
const PHONE_HREF = 'tel:+14805550192'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/plans', label: 'Maintenance Plans' },
  { href: '/discounts', label: 'Discounts' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Sticky header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          {/* Mobile row */}
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="Desert Cool HVAC Home">
              <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center">
                <Wind className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-slate-900 text-lg leading-tight">
                Desert<span className="text-orange-600">Cool</span>
              </span>
            </Link>

            {/* Right side actions */}
            <div className="flex items-center gap-2">
              {/* Phone icon (mobile) */}
              <a
                href={PHONE_HREF}
                className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl text-orange-600 hover:bg-orange-50 transition-colors"
                aria-label={`Call us at ${PHONE}`}
              >
                <Phone className="w-5 h-5" />
              </a>

              {/* Phone number (desktop) */}
              <a
                href={PHONE_HREF}
                className="hidden md:flex items-center gap-2 text-slate-700 hover:text-orange-600 font-semibold transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {PHONE}
              </a>

              {/* Emergency button */}
              <a
                href={PHONE_HREF}
                className="btn-emergency text-xs px-3 py-2.5 min-h-[44px] rounded-lg"
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="hidden xs:inline">A/C Emergency?</span>
                <span className="xs:hidden">Emergency</span>
              </a>

              {/* Book service (desktop) */}
              <Link
                href="/contact"
                className="hidden md:flex btn-primary text-sm px-4 py-2.5 min-h-[44px]"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Service
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 pb-2">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-sm text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors font-medium"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-slate-100 bg-white pb-4">
            <nav className="flex flex-col px-4 pt-2 gap-1">
              {navLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center px-4 py-3.5 text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors min-h-[52px]"
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  <CalendarCheck className="w-5 h-5" />
                  Book Service
                </Link>
                <a href={PHONE_HREF} className="btn-secondary w-full">
                  <Phone className="w-5 h-5" />
                  Call {PHONE}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Spacer */}
      <div className="h-16 md:h-[90px]" />
    </>
  )
}
