import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { Stats } from './components/Stats'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { ContactForm } from './components/ContactForm'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <Pricing />
      <FAQ />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
