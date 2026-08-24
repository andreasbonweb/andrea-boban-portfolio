import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import WorksGallery from './components/WorksGallery.jsx'
import Timeline from './components/Timeline.jsx'
import Achievements from './components/Achievements.jsx'
import Rates from './components/Rates.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main style={{ marginTop: '64px' }}>
        <Hero />
        <About />
        <WorksGallery />
        <Timeline />
        <Achievements />
        <Rates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App