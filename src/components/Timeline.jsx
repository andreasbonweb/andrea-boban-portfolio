import { experience } from '../data/experience.js'
import './Timeline.css'

function Timeline() {
  return (
    <section id="experience" className="timeline">
      <h2>Experience</h2>
      <div className="timeline-list">
        {experience.map(item => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-title">{item.title}</div>
            <div className="timeline-desc">{item.description}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Timeline