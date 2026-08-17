import { useState } from 'react'
import CategoryTabs from './CategoryTabs.jsx'
import WorkCard from './WorkCard.jsx'
import { works } from '../data/works.js'
import './WorksGallery.css'

function WorksGallery() {
  const [activeCategory, setActiveCategory] = useState('singing')

  const filteredWorks = works.filter(w => w.category === activeCategory)

  return (
    <section id="works" className="works-gallery">
      <div className="works-gallery-inner">
        <h2>My Works</h2>
        <CategoryTabs active={activeCategory} onSelect={setActiveCategory} />
        <div className="works-grid">
          {filteredWorks.map(item => (
            <WorkCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorksGallery