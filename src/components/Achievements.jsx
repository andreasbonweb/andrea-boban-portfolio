import { achievements } from '../data/achievements.js'
import './Achievements.css'

function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <div className="achievements-inner">
        <h2>Achievements</h2>
        <div className="achievements-grid">
          {achievements.map(item => (
            <div key={item.id} className="achievement-card">
              <div className="achievement-year">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements