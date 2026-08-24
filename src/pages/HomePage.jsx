import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import WorksGallery from '../components/WorksGallery.jsx'
import Timeline from '../components/Timeline.jsx'
import Achievements from '../components/Achievements.jsx'
import Rates from '../components/Rates.jsx'
import Contact from '../components/Contact.jsx'

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WorksGallery />
      <Timeline />
      <Achievements />
      <Rates />
      <Contact />
    </>
  )
}

export default HomePage
