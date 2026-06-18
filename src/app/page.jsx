import Link from 'next/link'
import {
  Phone, CalendarCheck, ShieldCheck, Clock, Star,
  Wrench, Thermometer, Wind, Zap, Droplets, Settings,
  CheckCircle, MapPin, Users, Award, ArrowRight, ChevronRight,
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import ContactForm from '@/components/ContactForm'

const PHONE = '(480) 555-0192'
const PHONE_HREF = 'tel:+14805550192'

const services = [
  {
    category: 'Cooling Services',
    icon: Wind,
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    items: ['A/C Repair & Troubleshooting', 'Preventive Maintenance', 'Seasonal Tune-Ups'],
  },
  {
    category: 'Heating Services',
    icon: Thermometer,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    items: ['Heating Repair', 'Heating Maintenance'],
  },
  {
    category: 'Duct & Vent Services',
    icon: Settings,
    color: 'text-slate-600',
    bg: 'bg-slate-50',
    items: ['Vent Cleaning', 'Duct Cleaning', 'Duct Repair'],
  },
  {
    category: 'Thermostat Services',
    icon: Zap,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    items: ['Installation', 'Smart Thermostat Setup', 'Repairs'],
  },
  {
    category: 'HVAC Maintenance',
    icon: Droplets,
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    items: ['Coil Cleaning', 'Drain Line Cleaning', 'System Inspection'],
  },
]

const reviews = [
  {
    name: 'Karen M.',
    city: 'Gilbert',
    text: "My A/C quit on a Saturday afternoon in July. Desert Cool had someone out within two hours. Honest pricing, no upselling — just fixed what needed fixing. Absolute lifesavers.",
  },
  {
    name: 'Robert T.',
    city: 'Mesa',
    text: "Signed up for the Premium plan last year. Spring tune-up caught a refrigerant issue before summer hit. These guys pay for themselves. Very respectful technician, great communication.",
  },
  {
    name: 'Linda S.',
    city: 'Scottsdale',
    text: "As a senior on a fixed income, the discount and straightforward pricing meant so much. They explained everything clearly, showed up on time, and the system has been running great since.",
  },
  {
    name: 'David P.',
    city: 'Phoenix',
    text: "Third year using Desert Cool for our annual coil cleaning. Always professional, always on time. The before/after difference in our unit is incredible. Highly recommend.",
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* ─── HERO ─── */}
        <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          {/* Warm desert glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/30 via-transparent to-sky-900/20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />

          <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 lg:py-36">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-500/30 text-orange-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <MapPin className="w-3.5 h-3.5" />
                Phoenix Metro &amp; East Valley
              </div>

              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight text-balance mb-6">
                Fast &amp; Reliable<br />
                <span className="text-orange-400">Air Conditioning Repair</span><br />
                in Phoenix, AZ
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                Keeping homes comfortable across Phoenix, Scottsdale, Mesa, Tempe, Gilbert, and Queen Creek with professional A/C repair, maintenance, cleaning, and thermostat services.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a href={PHONE_HREF} className="btn-primary text-lg px-8 py-4">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <Link href="/contact" className="btn-secondary text-lg px-8 py-4 border-slate-600 text-white hover:border-slate-400 hover:text-white bg-transparent hover:bg-white/10">
                  <CalendarCheck className="w-5 h-5" />
                  Book Service
                </Link>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { icon: Clock, text: 'Same-Day Service' },
                  { icon: ShieldCheck, text: 'Affordable Pricing' },
                  { icon: Users, text: 'Senior Discounts' },
                  { icon: MapPin, text: 'Locally Owned' },
                  { icon: Award, text: 'AZ Handyman Licensed' },
                  { icon: Star, text: '5-Star Rated' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── EMERGENCY ─── */}
        <section className="bg-red-600 text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/20 rounded-full mb-5">
              <Zap className="w-7 h-7" />
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              A/C Stopped Working?
            </h2>
            <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
              Arizona summers are no joke. When temperatures hit 115°F and your cooling system fails, every minute counts. Call now for fast assistance.
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-3 bg-white text-red-600 font-bold text-lg rounded-2xl px-8 py-4 shadow-xl hover:bg-red-50 transition-colors focus:outline-none focus:ring-4 focus:ring-red-300 min-h-[60px]"
            >
              <Phone className="w-6 h-6" />
              Emergency Call — {PHONE}
            </a>
          </div>
        </section>

        {/* ─── SERVICES PREVIEW ─── */}
        <section className="py-20 bg-white" id="services">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-label mb-3">What We Do</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                Full-Service HVAC for Arizona Homes
              </h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                From emergency A/C repair in Phoenix to annual coil cleaning in Queen Creek — we handle everything your home comfort system needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map(({ category, icon: Icon, color, bg, items }) => (
                <div key={category} className="card p-6">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-3">{category}</h3>
                  <ul className="space-y-2">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                        <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* CTA card */}
              <div className="card p-6 bg-slate-900 border-slate-900 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mb-4">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">Need a service not listed?</h3>
                  <p className="text-slate-400 text-sm">We handle a wide range of HVAC and home comfort needs. Get in touch and we'll let you know if we can help.</p>
                </div>
                <Link href="/services" className="btn-primary mt-6 w-full">
                  View All Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── BEFORE & AFTER ─── */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="section-label mb-3">Visual Proof</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                See the Difference Professional Coil Cleaning Makes
              </h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                Arizona dust is relentless. A clogged condenser coil forces your unit to work harder — costing you more and shortening equipment life.
              </p>
            </div>
            <BeforeAfterSlider />
          </div>
        </section>

        {/* ─── MAINTENANCE PLANS ─── */}
        <section className="py-20 bg-white" id="plans">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-label mb-3">Membership Plans</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                Protect Your System Year-Round
              </h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                Regular maintenance helps reduce unexpected breakdowns and keeps your A/C running efficiently — especially through brutal Arizona summers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Standard */}
              <div className="card p-8 flex flex-col">
                <div className="mb-6">
                  <p className="section-label mb-2">Standard</p>
                  <h3 className="font-display font-bold text-2xl text-slate-900 mb-1">Coil Care Plan</h3>
                  <p className="text-slate-500 text-sm">Essential annual maintenance for your outdoor unit.</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {[
                    'Annual Outdoor Coil Cleaning',
                    'Annual System Inspection',
                    'Filter Replacement Visit',
                    '5% Repair Discount',
                  ].map(f => (
                    <li key={f} className="flex items-start gap-3 text-slate-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact?plan=standard" className="btn-secondary w-full">
                  Join Standard Plan
                </Link>
              </div>

              {/* Premium */}
              <div className="relative card p-8 flex flex-col bg-slate-900 border-slate-900 shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
                    MOST POPULAR
                  </span>
                </div>
                <div className="mb-6">
                  <p className="text-orange-400 font-semibold text-sm tracking-widest uppercase mb-2">Premium</p>
                  <h3 className="font-display font-bold text-2xl text-white mb-1">Comfort Plan</h3>
                  <p className="text-slate-400 text-sm">Comprehensive protection for peak performance.</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {[
                    'Two Annual Coil Cleanings',
                    'Refrigerant Pressure Check',
                    'Electrical Component Inspection',
                    'Drain Line Cleaning',
                    'Priority Scheduling',
                    '10% Repair Discount',
                  ].map(f => (
                    <li key={f} className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact?plan=premium" className="btn-primary w-full">
                  Join Premium Plan
                </Link>
              </div>
            </div>

            <p className="text-center mt-8">
              <Link href="/plans" className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center gap-1">
                Compare all plan details
                <ChevronRight className="w-4 h-4" />
              </Link>
            </p>
          </div>
        </section>

        {/* ─── DISCOUNTS ─── */}
        <section className="py-20 bg-orange-50" id="discounts">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-label mb-3">Community First</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                Discounts for Our Community
              </h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                We believe everyone deserves a comfortable home. We're proud to offer labor discounts to those who've given so much.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              {[
                { emoji: '🧓', title: 'Senior Citizens', sub: 'Age 65 and older', discount: '10% off labor' },
                { emoji: '♿', title: 'Accessibility & Disability', sub: 'Qualifying conditions', discount: '10% off labor' },
                { emoji: '🎖️', title: 'Military & First Responders', sub: 'Active, veteran, or retired', discount: '10% off labor' },
              ].map(({ emoji, title, sub, discount }) => (
                <div key={title} className="card p-6 text-center">
                  <div className="text-4xl mb-4">{emoji}</div>
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-1">{title}</h3>
                  <p className="text-slate-500 text-sm mb-3">{sub}</p>
                  <span className="inline-block bg-orange-100 text-orange-700 font-bold text-sm px-3 py-1 rounded-full">
                    {discount}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-slate-400">
              * Discount verification may be required at time of service appointment.
            </p>
          </div>
        </section>

        {/* ─── SERVICE AREA ─── */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="section-label mb-3">Where We Work</p>
            <h2 className="section-heading text-3xl md:text-4xl mb-4">
              Proudly Serving the East Valley &amp; Greater Phoenix
            </h2>
            <p className="text-slate-500 mb-10 max-w-xl mx-auto">
              From Scottsdale A/C maintenance to Queen Creek air conditioning repair — if you're in the Valley, we can help.
            </p>

            {/* Map placeholder + city grid */}
            <div className="bg-slate-100 rounded-2xl overflow-hidden mb-8" style={{ height: '300px' }}>
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100 relative">
                {/* Simple Arizona map illustration */}
                <div className="text-center">
                  <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-12 h-12 text-orange-600" />
                  </div>
                  <p className="font-display font-bold text-slate-700 text-lg">Greater Phoenix Metro</p>
                  <p className="text-slate-500 text-sm">East Valley Service Area</p>
                </div>

                {/* City dots */}
                {[
                  { name: 'Phoenix', x: '28%', y: '38%' },
                  { name: 'Scottsdale', x: '58%', y: '28%' },
                  { name: 'Tempe', x: '42%', y: '52%' },
                  { name: 'Mesa', x: '58%', y: '50%' },
                  { name: 'Gilbert', x: '64%', y: '62%' },
                  { name: 'Queen Creek', x: '72%', y: '74%' },
                ].map(city => (
                  <div
                    key={city.name}
                    className="absolute"
                    style={{ left: city.x, top: city.y }}
                  >
                    <div className="w-3 h-3 bg-orange-600 rounded-full border-2 border-white shadow-md" />
                    <span className="absolute left-4 top-0 text-xs font-semibold text-slate-700 whitespace-nowrap bg-white/80 px-1.5 py-0.5 rounded">
                      {city.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Gilbert', 'Queen Creek'].map(city => (
                <span key={city} className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  {city}, AZ
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ─── REVIEWS ─── */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-label mb-3">What Customers Say</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                Trusted Across the Valley
              </h2>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-500">5-star average across 100+ reviews</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {reviews.map(({ name, city, text }) => (
                <div key={name} className="card p-6 flex flex-col gap-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed flex-1">"{text}"</p>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 font-bold text-sm">
                      {name[0]}
                    </div>
                    <span className="font-semibold text-slate-800">{name}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500">{city}, AZ</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── ABOUT ─── */}
        <section className="py-20 bg-white" id="about">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="section-label mb-3">Who We Are</p>
                <h2 className="section-heading text-3xl md:text-4xl mb-6">
                  Local HVAC Maintenance You Can Trust
                </h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Desert Cool HVAC was founded on a simple belief: Arizona homeowners deserve honest, affordable air conditioning service from someone who actually cares about their comfort — not just their invoice.
                  </p>
                  <p>
                    We've spent years servicing units across Phoenix, Scottsdale, Mesa, Tempe, Gilbert, and Queen Creek. We've seen how Arizona's desert climate — the dust, the heat, the monsoon humidity — takes a toll on HVAC systems. That's why we believe in <strong>preventative maintenance first</strong>.
                  </p>
                  <p>
                    A clean coil, a clear drain line, a system inspection before summer arrives — these small investments save our customers from emergency breakdowns at the worst possible time.
                  </p>
                  <p>
                    We show up on time, explain what we find, and never recommend work that isn't needed. That's the Desert Cool promise.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    <CalendarCheck className="w-5 h-5" />
                    Book a Service
                  </Link>
                  <a href={PHONE_HREF} className="btn-secondary">
                    <Phone className="w-5 h-5" />
                    {PHONE}
                  </a>
                </div>
              </div>

              {/* Technician visual placeholder */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-700" style={{ aspectRatio: '4/5' }}>
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center">
                      <Wrench className="w-12 h-12 text-white" />
                    </div>
                    <div className="text-white">
                      <p className="font-display font-bold text-xl">Your Local Technician</p>
                      <p className="text-slate-400 text-sm mt-2">Serving Phoenix &amp; East Valley since 2015</p>
                    </div>
                  </div>
                </div>

                {/* Stats float */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Star className="w-5 h-5 text-orange-600 fill-orange-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg leading-none">500+</p>
                      <p className="text-slate-500 text-xs">Happy customers</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-sky-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg leading-none">Same Day</p>
                      <p className="text-slate-500 text-xs">Service available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CONTACT ─── */}
        <section className="py-20 bg-slate-50" id="contact">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="section-label mb-3">Get in Touch</p>
              <h2 className="section-heading text-3xl md:text-4xl mb-4">
                Request Service or Book an Appointment
              </h2>
              <p className="text-slate-500 max-w-lg mx-auto">
                Fill out the form and we'll reach out within 1 business hour. For immediate emergencies, please call directly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Form */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                <ContactForm />
              </div>

              {/* Business info */}
              <div className="space-y-6">
                {/* Phone */}
                <div className="card p-6">
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-orange-600" />
                    Call or Text Us
                  </h3>
                  <a href={PHONE_HREF} className="text-2xl font-bold text-orange-600 hover:text-orange-700 block mb-2">
                    {PHONE}
                  </a>
                  <p className="text-slate-500 text-sm">Available 7 days a week for emergencies</p>
                </div>

                {/* Hours */}
                <div className="card p-6">
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    Business Hours
                  </h3>
                  <div className="space-y-2.5">
                    {[
                      ['Monday – Friday', '7:00 AM – 7:00 PM'],
                      ['Saturday', '8:00 AM – 5:00 PM'],
                      ['Sunday', 'By Appointment'],
                    ].map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-slate-600">{day}</span>
                        <span className="font-semibold text-slate-900">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service area */}
                <div className="card p-6">
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    Service Area
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Gilbert', 'Queen Creek'].map(c => (
                      <span key={c} className="bg-orange-50 text-orange-700 text-sm px-3 py-1 rounded-full font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="card overflow-hidden" style={{ height: '200px' }}>
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <p className="text-slate-600 text-sm font-medium">Greater Phoenix Metro Area</p>
                      <p className="text-slate-400 text-xs">East Valley, AZ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA STRIP ─── */}
        <section className="bg-orange-600 py-14">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Ready to Cool Your Home?
            </h2>
            <p className="text-orange-100 mb-8 max-w-lg mx-auto">
              Same-day service available. Call now or book online — we'll take care of the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-bold text-lg rounded-2xl px-8 py-4 shadow-lg hover:bg-orange-50 transition-colors min-h-[56px]">
                <Phone className="w-5 h-5" />
                Call {PHONE}
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-orange-700 text-white font-bold text-lg rounded-2xl px-8 py-4 hover:bg-orange-800 transition-colors border-2 border-orange-500 min-h-[56px]">
                <CalendarCheck className="w-5 h-5" />
                Book Service Online
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
