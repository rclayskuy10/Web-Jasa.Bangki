import { SERVICES, waLink } from '../data/content.js'

export default function Services() {
  return (
    <section className="section" id="layanan">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Layanan</p>
          <h2 className="section-title">Layanan Jasa Bangki</h2>
          <p className="section-sub">
            Pilih layanan, klik chat — pesannya sudah terisi otomatis, tinggal kirim.
          </p>
        </div>
        <div className="list">
          {SERVICES.map((s) => (
            <article className="list-row" key={s.id}>
              <span className="list-no">{s.icon}</span>
              <div className="list-main">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <p className="list-meta">{s.features.join(' · ')}</p>
                <p className="list-meta">{s.priceNote}</p>
              </div>
              <a className="list-link" href={waLink(s.waMessage)} target="_blank" rel="noreferrer">
                Chat WhatsApp →
              </a>
            </article>
          ))}
          <article className="list-row">
            <span className="list-no">05</span>
            <div className="list-main">
              <h3>Kebutuhan lain?</h3>
              <p>Punya ide di luar daftar di atas? Ceritakan saja dulu — konsultasi gratis.</p>
            </div>
            <a
              className="list-link"
              href={waLink('Halo Jasa Bangki, saya punya kebutuhan lain dan ingin konsultasi.')}
              target="_blank"
              rel="noreferrer"
            >
              Tanya Dulu →
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
