import { PRINCIPLES } from '../data/content.js'

export default function Principles() {
  return (
    <section className="section" aria-labelledby="prinsip-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Cara kerja kami</p>
          <h2 className="section-title" id="prinsip-title">
            Bangun. Serahkan. Dampingi.
          </h2>
          <p className="section-sub">
            Sebagai software house, kami menyeimbangkan kecepatan pengerjaan
            dengan fondasi yang siap dikembangkan — tanpa mengunci Anda pada
            satu vendor.
          </p>
        </div>
        <div className="why-grid">
          {PRINCIPLES.map((p) => (
            <div key={p.title}>
              <strong>{p.title}</strong>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
