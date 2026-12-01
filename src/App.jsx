import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Impact from './components/Impact.jsx'
import Principles from './components/Principles.jsx'
import Services from './components/Services.jsx'
import Products from './components/Products.jsx'
import Pricing from './components/Pricing.jsx'
import { Contact, Faq, FloatingWA, Footer, HowItWorks, Portfolio } from './components/Sections.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Impact />
        <Principles />
        <Portfolio />
        <Services />
        <Products />
        <HowItWorks />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}
