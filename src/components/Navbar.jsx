import { useState, useEffect } from 'react'
import { Zap, Menu, X } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'AI Employees', href: '#employees' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Industries', href: '#industries' },
    { label: 'Pricing', href: '#pricing' },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-logo">
          <div className="nav-icon"><Zap size={15} /></div>
          <span>NeetAI</span>
        </a>

        <ul className="nav-links">
          {links.map(l => <li key={l.label}><a href={l.href} className="nav-link">{l.label}</a></li>)}
        </ul>

        <div className="nav-actions">
          <a href="#hire" className="btn btn-ghost nav-ghost">Get Started Free</a>
          <a href="#hire" className="btn btn-blue">Hire AI Employee →</a>
        </div>

        <button className="nav-burger" onClick={() => setOpen(!open)}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-mobile-link" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#hire" className="btn btn-blue nav-mobile-cta" onClick={() => setOpen(false)}>Hire AI Employee →</a>
        </div>
      )}
    </nav>
  )
}
