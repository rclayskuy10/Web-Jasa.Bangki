import { useState } from 'react'
import { LOGO_URL, SOCIALS } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#layanan', label: 'Layanan' },
    { href: '#produk', label: 'Produk' },
    { href: '#portofolio', label: 'Portofolio' },
    { href: '#harga', label: 'Harga' },
    { href: '#cara-order', label: 'Cara Order' },
    { href: '#faq', label: 'FAQ' },
    { href: '#kontak', label: 'Kontak' },
  ]
  return (
    <>
    <div className="announce">
      <div className="container">
        Konsultasi gratis via WhatsApp — ceritakan kebutuhanmu, penawaran transparan di awal
      </div>
    </div>
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#atas" className="brand">
          <span className="brand-logo">
            <img src={LOGO_URL} alt="Logo Jasa Bangki" />
          </span>
          <span className="brand-name">Jasa Bangki</span>
        </a>
        <nav id="nav-menu" className={`nav-links ${open ? 'open' : ''}`} aria-label="Navigasi utama">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="nav-cta" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer">
            Chat WhatsApp →
          </a>
        </nav>
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
    </>
  )
}
