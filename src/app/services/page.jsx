import Link from 'next/link'
import {
  Wind, Thermometer, Settings, Zap, Droplets, Wrench,
  CheckCircle, Phone, CalendarCheck, ArrowRight,
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PHONE_HREF = 'tel:+14805550192'
const PHONE = '(480) 555-0192'

export const metadata = {
  title: 'HVAC Services | Desert Cool — Phoenix, Scottsdale, Mesa, Gilbert, Tempe',
  description: 'Full-service A/C repair, coil cleaning, duct work, thermostat installation, and heating maintenance across Phoenix, Scottsdale, Mesa, Tempe, Gilbert, and Queen Creek.',
}

const allServices = [
  {
    icon: Wind,
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    title: 'A/C Repair & Troubleshooting',
    desc: 'Not cooling properly? Unusual noises or smells? We diagnose and repair all makes and models of central air conditioning systems across the Phoenix metro area.',
    items: ['System won\'t start or turn on', 'Insufficient cooling / warm air', 'Ice on evaporator coil', 'Refrigerant leak diagnosis', 'Capacitor & contactor replacement', 'Fan motor issues'],
  },
  {
    icon: Wrench,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    title: 'Preventive Maintenance & Tune-Ups',
    desc: 'The best way to avoid a breakdown in July is a spring tune-up. We inspect, clean, and optimize your system before peak season — helping it run efficiently all summer long.',
    items: ['Pre-season system inspection', 'Coil cleaning (indoor & outdoor)', 'Drain line flush & clear', 'Filter check and replacement', 'Electrical connections check', 'Thermostat calibration'],
  },
  {
    icon: Droplets,
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    title: 'Coil Cleaning',
    desc: 'Arizona dust is brutal on condenser coils. A dirty coil forces your system to work 20-30% harder, increasing energy costs and wear on components.',
    items: ['Outdoor condenser coil cleaning', 'Indoor evaporator coil cleaning', 'Fin comb straightening', 'Before & after documentation', 'Energy efficiency improvement', 'Extended equipment life'],
  },
  {
    icon: Settings,
    color: 'text-slate-600',
    bg: 'bg-slate-50',
    title: 'Duct & Vent Services',
    desc: 'Leaky or dirty ducts can waste 20-30% of the air your system produces. Clean, sealed ductwork means better comfort and lower bills.',
    items: ['Duct cleaning', 'Duct sealing & repair', 'Vent cleaning', 'Return air grille cleaning', 'Supply register adjustment', 'Airflow balancing'],
  },
  {
    icon: Zap,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    title: 'Thermostat Services',
    desc: 'From basic programmable units to Wi-Fi smart thermostats, we install, configure, and repair all thermostat types to keep your home comfortable and your bills manageable.',
    items: ['Thermostat installation', 'Smart thermostat setup (Nest, Ecobee, Honeywell)', 'Wi-Fi configuration', 'Thermostat wiring repair', 'Calibration & testing', 'Zoning support'],
  },
  {
    icon: Thermometer,
    color: 'text-red-600',
    bg: 'bg-red-50',
    title: 'Heating Repair & Maintenance',
    desc: 'Arizona winters can get cold. We service gas furnaces, heat pumps, and electric heating systems to make sure you\'re ready when temperatures drop.',
    items: ['Furnace diagnosis & repair', 'Heat pump service', 'Heating system tune-up', 'Pilot & ignition repair', 'Filter replacement', 'Annual heating inspection'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-slate-900 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="section-label text-orange-400 mb-3">Our Services</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 text-balance">
              Full-Service HVAC for Arizona Homes
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
              From air conditioning repair in Phoenix to Scottsdale A/C maintenance — we handle everything your home comfort system needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={PHONE_HREF} className="btn-primary">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <Link href="/contact" className="btn-secondary border-slate-600 text-white bg-transparent hover:bg-white/10 hover:border-slate-400">
                <CalendarCheck className="w-5 h-5" />
                Book Service
              </Link>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 space-y-8">
            {allServices.map(({ icon: Icon, color, bg, title, desc, items }) => (
              <div key={title} className="card p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-7 h-7 ${color}`} />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display font-bold text-xl text-slate-900 mb-2">{title}</h2>
                    <p className="text-slate-500 mb-5 leading-relaxed">{desc}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                      {items.map(item => (
                        <div key={item} className="flex items-center gap-2 text-slate-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <Link href="/contact" className="inline-flex items-center gap-1.5 text-orange-600 font-semibold hover:text-orange-700 text-sm">
                      Book this service
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-orange-600 py-14">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-display font-bold text-3xl text-white mb-4">Ready to Schedule?</h2>
            <p className="text-orange-100 mb-8">Same-day service available across Phoenix, Scottsdale, Mesa, Tempe, Gilbert &amp; Queen Creek.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-bold text-lg rounded-2xl px-8 py-4 hover:bg-orange-50 transition-colors min-h-[56px]">
                <Phone className="w-5 h-5" />
                Call {PHONE}
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-orange-700 text-white font-bold text-lg rounded-2xl px-8 py-4 hover:bg-orange-800 transition-colors border-2 border-orange-500 min-h-[56px]">
                <CalendarCheck className="w-5 h-5" />
                Book Online
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
