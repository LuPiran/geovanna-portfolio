import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Credentials from './components/Credentials'
import About from './components/About'
import Services from './components/Services'
import Skills from './components/Skills'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { usePortfolioAnimations } from './hooks/usePortfolioAnimations'

export default function App() {
  usePortfolioAnimations()

  return (
    <div className="min-h-svh bg-cream text-ink">
      <div className="scroll-progress" />
      <Navbar />
      <main>
        <Hero />
        <Credentials />
        <About />
        <Services />
        <Skills />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
