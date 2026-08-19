import { Link } from 'react-router-dom'
import { Calendar, MapPin } from 'lucide-react'

const topics = [
  'Technology Innovation',
  'Entrepreneurship',
  'Real Estate',
  'Stock Market',
  'Crypto & Web3',
  'Personal Finance',
]

const speakers = [
  { name: 'Sarah Chen', title: 'Tech Founder & Investor', emoji: '💡' },
  { name: 'Marcus Reed', title: 'Real Estate Mogul', emoji: '🏢' },
  { name: 'Ava Thompson', title: 'Venture Capitalist', emoji: '📈' },
]

const stats = [
  { value: '500+', label: 'Attendees Expected' },
  { value: '50+', label: 'Vendors' },
  { value: '20+', label: 'Speakers' },
  { value: '3', label: 'Days of Content' },
]

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold font-display text-primary-navy mb-4">
              Welcome to <span className="text-primary-orange">Invest Fest</span>
            </h1>
            <div className="flex flex-wrap gap-4 text-primary-navy font-semibold mb-6">
              <span className="flex items-center gap-2"><Calendar size={20} /> September 15-17, 2026</span>
              <span className="flex items-center gap-2"><MapPin size={20} /> Convention Center, Downtown</span>
            </div>
            <p className="text-gray-600 mb-8">
              Three days of investing, entrepreneurship, and innovation. Connect with founders,
              investors, and vendors shaping the future.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/tickets" className="btn-primary">Get Tickets</Link>
              <Link to="/vendor-application" className="btn-outline">Become a Vendor</Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="w-full h-80 bg-gradient-to-br from-primary-orange/20 to-primary-navy/20 rounded-2xl flex items-center justify-center text-6xl">
              🏔️
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="section-title text-center mb-10">Topics & Themes</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div key={topic} className="card bg-white border p-6 text-center font-semibold text-primary-navy">
              {topic}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-center mb-10">Featured Speakers</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {speakers.map((s) => (
              <div key={s.name} className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{s.emoji}</div>
                <div className="font-bold">{s.name}</div>
                <div className="text-gray-300 text-sm">{s.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-primary-orange">{s.value}</div>
              <p className="text-gray-600 font-semibold mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-orange text-white py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Ready to Join Us?</h2>
        <p className="mb-8">Get your ticket or apply as a vendor today.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/tickets" className="bg-white text-primary-orange font-bold uppercase px-6 py-3 rounded-lg">
            Get Tickets
          </Link>
          <Link to="/vendor-application" className="border-2 border-white font-bold uppercase px-6 py-3 rounded-lg">
            Apply as Vendor
          </Link>
        </div>
      </section>
    </div>
  )
}
