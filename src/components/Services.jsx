import { SERVICES, waLink } from '../data/content.js'

export default function Services() {
  return (
    <section className="section" id="layanan" aria-labelledby="layanan-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Layanan kami</p>
          <h2 className="section-title" id="layanan-title">Empat pilar sebagai software house</h2>
          <p className="section-sub">
            Dari jasa pembuatan aplikasi hingga perawatan setelah sistem berjalan.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <article className="service-card" key={s.id}>
              <span className="list-no">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="list-meta">{s.priceNote}</p>
              <a className="list-link" href={waLink(s.waMessage)} target="_blank" rel="noreferrer">
                Diskusikan kebutuhan →
              </a>
            </article>
          ))}
        </div>
        <p className="services-cta">
          Kebutuhan lain?{' '}
          <a
            href={waLink('Halo Jasa Bangki, saya punya kebutuhan lain dan ingin konsultasi.')}
            target="_blank"
            rel="noreferrer"
          >
            Ceritakan dulu — konsultasi gratis →
          </a>
        </p>
      </div>
    </section>
  )
}
