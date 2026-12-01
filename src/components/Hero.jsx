import { LOGO_URL, SOCIALS, TECHS } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="atas" aria-labelledby="hero-title">
      <div className="container">
        <p className="eyebrow">Jasa Bangki — IT Consultant &amp; Solutions</p>
        <h1 id="hero-title">
          Software house untuk aplikasi custom, website, dan chatbot
        </h1>
        <p className="hero-desc">
          Sistem yang menggerakkan operasional sekolah, usaha, dan kantor — kami
          dampingi dari konsultasi sampai go-live.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#layanan">
            Jelajahi layanan →
          </a>
          <a className="text-link" href="#portofolio">
            Lihat portofolio →
          </a>
        </div>
        <ul className="hero-trust" aria-label="Keunggulan Jasa Bangki">
          <li>Konsultasi gratis</li>
          <li>Fast respons</li>
          <li>Dukungan setelah selesai</li>
        </ul>
        <p className="hero-socials">
          <a href={SOCIALS.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <span> · </span>
          <a href={SOCIALS.instagram} target="_blank" rel="noreferrer">Instagram @jasabangki</a>
        </p>
        <div className="hero-banner">
          <img
            src={LOGO_URL}
            alt="Logo Jasa Bangki — Solusi IT, Cepat, Andal, Terpercaya"
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="tech-strip" aria-label="Teknologi yang kami pakai">
          <span>Teknologi yang kami pakai:</span>
          <ul>
            {TECHS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
