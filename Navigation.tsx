import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { path: '/', label: 'Home' },
  { path: '/tickets', label: 'Tickets' },
  { path: '/vendor-application', label: 'Vendor Application' },
  { path: '/check-status', label: 'Check Status' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold font-display text-primary-navy">
          Invest<span className="text-primary-orange">Fest</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-semibold ${
                location.pathname === link.path ? 'text-primary-orange' : 'text-primary-navy'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/admin/login" className="btn-outline text-sm py-2 px-4">
            Admin
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link key={link.path} to={link.path} onClick={() => setOpen(false)} className="font-semibold text-primary-navy">
              {link.label}
            </Link>
          ))}
          <Link to="/admin/login" onClick={() => setOpen(false)} className="font-semibold text-primary-orange">
            Admin
          </Link>
        </div>
      )}
    </header>
  )
}
