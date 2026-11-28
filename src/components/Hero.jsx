import { LOGO_URL, SOCIALS } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="container">
        <p className="eyebrow">Jasa Bangki — IT Consultant &amp; Solutions</p>
        <h1>
          Butuh website, aplikasi, atau chatbot?
        </h1>
        <p className="hero-desc">
          Website, aplikasi, dan chatbot yang rapi, cepat, dan mudah dipakai — untuk sekolah,
          usaha, dan kantor.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={SOCIALS.whatsapp} target="_blank" rel="noreferrer">
            Konsultasi Gratis →
          </a>
          <a className="text-link" href="#layanan">
            Lihat layanan →
          </a>
        </div>
        <p className="hero-socials">
          <a href={SOCIALS.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <span> · </span>
          <a href={SOCIALS.instagram} target="_blank" rel="noreferrer">Instagram @jasabangki</a>
        </p>
        <div className="hero-banner">
          <img src={LOGO_URL} alt="Logo Jasa Bangki — Solusi IT, Cepat, Andal, Terpercaya" />
        </div>
      </div>
    </section>
  )
}
