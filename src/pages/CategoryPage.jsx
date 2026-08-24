import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import WorksGallery from '../components/WorksGallery.jsx'
import Timeline from '../components/Timeline.jsx'
import Achievements from '../components/Achievements.jsx'
import Rates from '../components/Rates.jsx'
import Contact from '../components/Contact.jsx'

function CategoryPage({ categoryKey }) {
  // Placeholder behavior for Work Card 01:
  // categoryKey is captured from the URL, but Works filtering logic comes later.
  return (
    <>
      <Hero />
      <About />
      <WorksGallery categoryKey={categoryKey} />
      <Timeline />
      <Achievements />
      <Rates />
      <Contact />
    </>
  )
}

export default CategoryPage
