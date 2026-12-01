import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Products from './components/Products.jsx'
import { Contact, Faq, FloatingWA, Footer, HowItWorks, Portfolio, WhyUs } from './components/Sections.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <HowItWorks />
        <Portfolio />
        <WhyUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}
