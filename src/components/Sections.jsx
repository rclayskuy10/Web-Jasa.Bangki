import { useState } from 'react'
import { FAQS, LOGO_URL, PROJECTS, SOCIALS, STEPS, WHY_US, waLink } from '../data/content.js'

export function HowItWorks() {
  return (
    <section className="section" id="cara-order">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Cara Order</p>
          <h2 className="section-title">Pesan dalam 4 langkah</h2>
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
    <section className="section" id="portofolio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Portofolio</p>
          <h2 className="section-title">Hasil kerja yang sudah jadi</h2>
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

export function WhyUs() {
  return null
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <>
      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title">Pertanyaan yang sering ditanyakan</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className="faq-item" key={f.q}>
                <button onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-sign">{openIndex === i ? '−' : '+'}</span>
                </button>
                {openIndex === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="contact" id="kontak">
        <div className="container">
          <p className="eyebrow eyebrow-light">Kontak</p>
          <h2>Punya ide proyek?</h2>
          <p>Ceritakan dulu, gratis.</p>
          <a className="btn btn-light" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer">
            Chat WhatsApp →
          </a>
          <p className="contact-meta">0851-7210-0667 · Facebook &amp; Instagram @jasabangki</p>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  return null
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <img className="footer-logo" src={LOGO_URL} alt="Logo Jasa Bangki" />
          <p>
            <strong>Jasa Bangki</strong> — IT Consultant &amp; Solutions
          </p>
        </div>
        <p>© {new Date().getFullYear()} Jasa Bangki</p>
      </div>
    </footer>
  )
}

export function FloatingWA() {
  return (
    <a className="floating-wa" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp">
      ↗
    </a>
  )
}
