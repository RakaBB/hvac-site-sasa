'use client'

import { useState } from 'react'
import { CheckCircle, Send } from 'lucide-react'

const SERVICES = [
  'A/C Repair & Troubleshooting',
  'Preventive Maintenance / Tune-Up',
  'Coil Cleaning',
  'Drain Line Cleaning',
  'Duct Cleaning / Repair',
  'Vent Cleaning',
  'Thermostat Installation / Repair',
  'Smart Thermostat Setup',
  'Heating Repair / Maintenance',
  'System Inspection',
  'Maintenance Plan Inquiry',
  'Other',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '', city: '',
    service: '', message: '', senior: false, disability: false, military: false,
  })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-9 h-9 text-green-600" />
        </div>
        <h3 className="font-display font-bold text-xl text-slate-900">Request Received!</h3>
        <p className="text-slate-500 max-w-sm mx-auto">We'll reach out within 1 business hour. For emergencies, please call us directly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-4">
          Submit Another Request
        </button>
      </div>
    )
  }

  const inputCls = "w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-slate-900 text-base transition-colors bg-white min-h-[52px]"
  const labelCls = "block text-sm font-medium text-slate-700 mb-1.5"

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor="cf-name">Full Name *</label>
          <input id="cf-name" type="text" required placeholder="Jane Smith" value={form.name} onChange={set('name')} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cf-phone">Phone Number *</label>
          <input id="cf-phone" type="tel" required placeholder="(480) 555-0100" value={form.phone} onChange={set('phone')} className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="cf-email">Email Address</label>
        <input id="cf-email" type="email" placeholder="jane@email.com" value={form.email} onChange={set('email')} className={inputCls} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor="cf-address">Service Address</label>
          <input id="cf-address" type="text" placeholder="1234 Main St" value={form.address} onChange={set('address')} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cf-city">City *</label>
          <select id="cf-city" required value={form.city} onChange={set('city')} className={inputCls}>
            <option value="">Select city…</option>
            {['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Gilbert', 'Queen Creek'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="cf-service">Service Needed</label>
        <select id="cf-service" value={form.service} onChange={set('service')} className={inputCls}>
          <option value="">Select a service…</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className={labelCls} htmlFor="cf-message">Additional Details</label>
        <textarea
          id="cf-message"
          rows={4}
          placeholder="Describe your issue or any additional information…"
          value={form.message}
          onChange={set('message')}
          className={`${inputCls} min-h-[120px] resize-y`}
        />
      </div>

      {/* Discount checkboxes */}
      <div className="bg-orange-50 rounded-xl p-4 space-y-3">
        <p className="text-sm font-semibold text-slate-700">Do you qualify for a discount?</p>
        {[
          ['senior', '🧓 Senior Citizen (65+) — 10% labor discount'],
          ['disability', '♿ Accessibility / Disability — 10% labor discount'],
          ['military', '🎖️ Military or First Responder — 10% labor discount'],
        ].map(([key, label]) => (
          <label key={key} className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={form[key]}
              onChange={set(key)}
              className="w-5 h-5 mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-400 accent-orange-600 flex-shrink-0"
            />
            <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{label}</span>
          </label>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button type="submit" className="btn-primary flex-1">
          <Send className="w-5 h-5" />
          Request Service
        </button>
        <button type="submit" className="btn-secondary flex-1">
          Book Appointment
        </button>
      </div>
    </form>
  )
}
