import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, Copy } from 'lucide-react'

const ticketTypes = [
  {
    name: 'General Admission',
    price: 125,
    description: '3-Day Access to Invest Fest',
    benefits: ['Full access to all 3 days', 'Access to all speaker sessions', 'Networking events', 'Festival swag bag'],
  },
  {
    name: 'VIP Pass',
    price: 125,
    description: '3-Day VIP Access',
    benefits: ['Everything in General Admission', 'VIP lounge access', 'Priority seating', 'Meet & greet with speakers'],
  },
]

const boothPricing = [
  { zone: 'Yellow Zone', price: 1500, size: '10x10 ft', location: 'Main Floor - Premium Visibility' },
  { zone: 'Red Zone', price: 3000, size: '20x20 ft', location: 'Main Floor - High Traffic' },
  { zone: 'Blue Zone', price: 5000, size: '30x30 ft', location: 'Central Hall' },
  { zone: 'Gold Zone', price: 7000, size: '40x40 ft', location: 'Premium Entrance Location' },
]

const paymentMethods = [
  { name: 'Zelle', detail: 'payments@investfest.com' },
  { name: 'Cash App', detail: '$InvestFest' },
  { name: 'Venmo', detail: '@InvestFest' },
  { name: 'Apple Pay', detail: '(555) 123-4567' },
  { name: 'Varo', detail: '$InvestFest' },
  { name: 'Chime', detail: '$InvestFest' },
  { name: 'Bank Transfer (ACH/Wire)', detail: 'Routing: 000000000 · Account: 00000000000' },
]

export default function TicketsPage() {
  const [selectedTicket, setSelectedTicket] = useState<{ name: string; price: number } | null>(null)
  const [copied, setCopied] = useState('')

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(text)
    setTimeout(() => setCopied(''), 1500)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="section-title text-center mb-4">Tickets & Booths</h1>
      <p className="text-center text-gray-600 mb-12">Choose the option that's right for you</p>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {ticketTypes.map((t) => (
          <div key={t.name} className="card border p-8">
            <h3 className="text-2xl font-bold text-primary-navy mb-1">{t.name}</h3>
            <p className="text-gray-500 mb-4">{t.description}</p>
            <div className="text-4xl font-bold text-primary-orange mb-6">${t.price}</div>
            <ul className="space-y-2 mb-6">
              {t.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-gray-700">
                  <Check size={18} className="text-primary-orange" /> {b}
                </li>
              ))}
            </ul>
            <button onClick={() => setSelectedTicket({ name: t.name, price: t.price })} className="btn-primary w-full">
              Buy Ticket
            </button>
          </div>
        ))}
      </div>

      <h2 className="section-title text-center mb-10">Vendor Booths</h2>
      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        {boothPricing.map((b) => (
          <div key={b.zone} className="card border p-6">
            <h3 className="text-xl font-bold text-primary-navy mb-1">{b.zone}</h3>
            <div className="text-2xl font-bold text-primary-orange mb-2">${b.price.toLocaleString()}</div>
            <p className="text-gray-600 text-sm">{b.size} — {b.location}</p>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Link to="/vendor-application" className="btn-secondary">Apply for a Booth</Link>
      </div>

      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button onClick={() => setSelectedTicket(null)} className="absolute top-4 right-4 text-gray-400">
              <X size={22} />
            </button>
            <h2 className="text-xl font-bold text-primary-navy mb-1">{selectedTicket.name}</h2>
            <p className="text-2xl font-bold text-primary-orange mb-4">${selectedTicket.price}</p>
            <p className="text-gray-600 text-sm mb-4">
              Send payment using any of the methods below, then email your name, ticket type, and payment
              confirmation to <strong>info@investfest.com</strong> — we'll confirm and send your ticket.
            </p>
            <div className="space-y-2">
              {paymentMethods.map((m) => (
                <div key={m.name} className="flex items-center justify-between border rounded-lg p-3">
                  <div>
                    <div className="font-semibold text-primary-navy text-sm">{m.name}</div>
                    <div className="text-gray-500 text-xs">{m.detail}</div>
                  </div>
                  <button onClick={() => handleCopy(m.detail)} className="text-primary-orange text-xs flex items-center gap-1">
                    <Copy size={14} /> {copied === m.detail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
