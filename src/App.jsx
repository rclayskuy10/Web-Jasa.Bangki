import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Products from './components/Products.jsx'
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
        <Services />
        <Products />
        <HowItWorks />
        <Portfolio />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}
