import { PRICING, waLink } from '../data/content.js'

export default function Pricing() {
  return (
    <section className="section" id="harga" aria-labelledby="harga-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Model kerja sama &amp; harga</p>
          <h2 className="section-title" id="harga-title">Mulai dari konsultasi gratis hingga implementasi penuh</h2>
          <p className="section-sub">
            Pilih jalur yang sesuai tahap Anda. Harga di bawah adalah titik awal
            untuk lingkup minimum.
          </p>
        </div>
        {PRICING.map((g) => (
          <div className="price-group" key={g.group}>
            <h3>{g.group}</h3>
            <div className="price-table" role="table" aria-label={`Harga ${g.group}`}>
              {g.rows.map((r) => (
                <div className="price-row" role="row" key={r.name}>
                  <div className="price-main" role="cell">
                    <strong>{r.name}</strong>
                    <p>{r.desc}</p>
                  </div>
                  <div className="price-value" role="cell">
                    <strong>{r.price}</strong>
                    {r.priceNote && <span>{r.priceNote}</span>}
                  </div>
                  <a
                    className="list-link"
                    role="cell"
                    href={waLink(r.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Konsultasikan →
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="price-note">
          Harga produk sekali bayar, bukan bulanan. Harga layanan custom mengikuti
          ruang lingkup — nilai akhir selalu kami tuliskan dalam penawaran resmi
          sebelum pekerjaan dimulai. Tidak ada biaya untuk pekerjaan yang belum
          Anda setujui.
        </p>
      </div>
    </section>
  )
}
