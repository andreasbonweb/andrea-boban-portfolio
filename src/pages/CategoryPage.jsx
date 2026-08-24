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
      <div style={{ paddingTop: 72, maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <p style={{ padding: '0 24px' }}>Category: {categoryKey ?? 'home'}</p>
      </div>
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

export default CategoryPage
