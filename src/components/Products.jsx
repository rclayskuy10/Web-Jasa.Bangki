import { BUNDLE, PRODUCTS, waLink } from '../data/content.js'

export default function Products() {
  return (
    <section className="section" id="produk">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Produk Siap Pakai</p>
          <h2 className="section-title">Aplikasi siap pakai — dibuat sekali, langsung dipakai</h2>
          <p className="section-sub">
            Semua aplikasi berbasis Google Apps Script + Spreadsheet. Sekali bayar, bukan bulanan,
            dan sudah termasuk bantuan setup awal.
          </p>
        </div>
        <div className="list">
          {PRODUCTS.map((p) => (
            <article className="list-row" key={p.id}>
              <span className="list-no">{p.icon}</span>
              <div className="list-main">
                <h3>
                  {p.title}
                  <span className={`product-badge${p.status === 'soon' ? ' soon' : ''}`}>{p.badge}</span>
                </h3>
                <p>{p.desc}</p>
                <p className="list-meta">{p.features.join(' · ')}</p>
                <p className="product-price">
                  {p.price} <span className="product-price-note">{p.priceNote}</span>
                </p>
                {p.demoUrl && (
                  <p className="list-meta">
                    <a className="text-link" href={p.demoUrl} target="_blank" rel="noreferrer">
                      Lihat demo →
                    </a>
                  </p>
                )}
              </div>
              <a
                className="list-link"
                href={waLink(p.waMessage)}
                target="_blank"
                rel="noreferrer"
              >
                {p.status === 'soon' ? 'Tanya Dulu →' : 'Beli via WhatsApp →'}
              </a>
            </article>
          ))}
          <article className="list-row">
            <span className="list-no">★</span>
            <div className="list-main">
              <h3>{BUNDLE.title}</h3>
              <p>{BUNDLE.desc}</p>
              <p className="product-price">
                <s>{BUNDLE.oldPrice}</s> {BUNDLE.price}{' '}
                <span className="product-price-note">{BUNDLE.priceNote}</span>
              </p>
            </div>
            <a
              className="list-link"
              href={waLink(BUNDLE.waMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Beli Paket →
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
