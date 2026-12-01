import { useState } from 'react'
import { LOGO_URL, SOCIALS } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#layanan', label: 'Layanan' },
    { href: '#produk', label: 'Produk' },
    { href: '#portofolio', label: 'Portofolio' },
    { href: '#cara-order', label: 'Cara Order' },
    { href: '#faq', label: 'FAQ' },
  ]
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#atas" className="brand">
          <span className="brand-logo">
            <img src={LOGO_URL} alt="Logo Jasa Bangki" />
          </span>
          <span className="brand-name">Jasa Bangki</span>
        </a>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="nav-cta" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer">
            Chat WhatsApp →
          </a>
        </nav>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
