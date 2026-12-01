import { STATS } from '../data/content.js'

export default function Impact() {
  return (
    <section className="impact" aria-labelledby="impact-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Dampak yang kami kejar</p>
          <h2 className="section-title" id="impact-title">
            Angka yang relevan, bukan metrik pajangan
          </h2>
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
