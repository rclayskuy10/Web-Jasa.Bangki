import { useState } from 'react'
import { FAQS, LOGO_URL, PROJECTS, SOCIALS, STEPS, WHY_US, waLink } from '../data/content.js'

export function HowItWorks() {
  return (
    <section className="section" id="cara-order" aria-labelledby="cara-order-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Cara Order</p>
          <h2 className="section-title" id="cara-order-title">Pesan dalam 4 langkah</h2>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.no}>
              <span className="step-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Portfolio() {
  return (
    <section className="section" id="portofolio" aria-labelledby="portofolio-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Portofolio</p>
          <h2 className="section-title" id="portofolio-title">Hasil kerja yang sudah jadi</h2>
        </div>
        <div className="list">
          {PROJECTS.map((p) => (
            <article className="list-row" key={p.title}>
              <div className="list-main">
                <p className="list-cat">{p.category}</p>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              {p.url ? (
                <a className="list-link" href={p.url} target="_blank" rel="noreferrer">
                  {p.linkLabel} →
                </a>
              ) : (
                <a
                  className="list-link"
                  href={waLink(`Halo Jasa Bangki, saya ingin tahu lebih lanjut tentang proyek: ${p.title}`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {p.linkLabel} →
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="why">
          <p className="eyebrow">Kenapa Jasa Bangki</p>
          <div className="why-grid">
            {WHY_US.map((w) => (
              <div key={w.title}>
                <strong>{w.title}</strong>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title" id="faq-title">Pertanyaan yang sering ditanyakan</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f, i) => {
            const open = openIndex === i
            const panelId = `faq-panel-${i}`
            const buttonId = `faq-button-${i}`
            return (
              <div className="faq-item" key={f.q}>
                <button
                  id={buttonId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-sign" aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <p id={panelId} role="region" aria-labelledby={buttonId}>{f.a}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact" id="kontak" aria-labelledby="kontak-title">
      <div className="container">
        <p className="eyebrow eyebrow-light">Kontak</p>
        <h2 id="kontak-title">Punya ide proyek?</h2>
        <p>Ceritakan dulu, gratis.</p>
        <a className="btn btn-light" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer">
          Chat WhatsApp →
        </a>
        <p className="contact-meta">
          <a href="tel:+6285172100667">0851-7210-0667</a>
          {' · '}
          <a href={SOCIALS.facebook} target="_blank" rel="noreferrer">Facebook</a>
          {' & '}
          <a href={SOCIALS.instagram} target="_blank" rel="noreferrer">Instagram @jasabangki</a>
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <img
            className="footer-logo"
            src={LOGO_URL}
            alt="Logo Jasa Bangki"
            width="240"
            height="160"
            loading="lazy"
            decoding="async"
          />
          <p>
            <strong>Jasa Bangki</strong> — IT Consultant &amp; Solutions
          </p>
          <p>
            <a href="#layanan">Layanan</a>
            {' · '}
            <a href="#produk">Produk</a>
            {' · '}
            <a href="#kontak">Kontak</a>
          </p>
        </div>
        <p>© {new Date().getFullYear()} Jasa Bangki</p>
      </div>
    </footer>
  )
}

export function FloatingWA() {
  return (
    <a className="floating-wa" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp Jasa Bangki">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.8l.4-.5c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
      </svg>
      <span>Chat WA</span>
    </a>
  )
}
