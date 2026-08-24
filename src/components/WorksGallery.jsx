import { useEffect, useState } from 'react'
import CategoryTabs from './CategoryTabs.jsx'
import WorkCard from './WorkCard.jsx'
import { works } from '../data/works.js'
import './WorksGallery.css'

function WorksGallery({ categoryKey }) {
  const [activeCategory, setActiveCategory] = useState(categoryKey ?? 'singing')

  useEffect(() => {
    if (categoryKey) setActiveCategory(categoryKey)
  }, [categoryKey])

  const filteredWorks = works.filter(w => w.category === activeCategory)

  const handleSelect = (nextKey) => {
    if (categoryKey) {
      // Category pages use distinct URLs. Reload to ensure the URL + filter stay aligned.
      window.location.href = `/${nextKey}`
      return
    }

    setActiveCategory(nextKey)
  }

  return (
    <section id="works" className="works-gallery">
      <div className="works-gallery-inner">
        <h2>My Works</h2>
        <CategoryTabs active={activeCategory} onSelect={handleSelect} />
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
