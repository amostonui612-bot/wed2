import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary-navy text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold font-display mb-3">
            Invest<span className="text-primary-orange">Fest</span>
          </h3>
          <p className="text-gray-300 text-sm">
            A modern festival experience bringing together entrepreneurs, investors, and innovators.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="/tickets">Tickets</a></li>
            <li><a href="/vendor-application">Vendor Application</a></li>
            <li><a href="/check-status">Check Status</a></li>
          </ul>
        </div>

        <div className="space-y-2 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <Phone size={18} />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={18} />
            <span>info@investfest.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>Convention Center, Downtown</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-gray-400 text-xs py-4">
        © {new Date().getFullYear()} Invest Fest. All rights reserved.
      </div>
    </footer>
  )
}
