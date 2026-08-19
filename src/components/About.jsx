import { skills } from '../data/skills.js'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <h2>About Me</h2>
        <p>
          Creative and reliable university student with hands-on experience in graphic design, social media management, and content creation. Proficient in Canva and Ibis Paint X, with a strong eye for visual composition and layout. Available for part-time, freelance, and creative roles. Comfortable in fast-paced, people-facing environments with a track record of self-directed project delivery.
        </p>
        <p>
          Based in Petaling Jaya, Selangor. Currently pursuing a Bachelor of Computer Science (AI) at Lincoln University College. I also sing — competing and performing at events including Kpop Star Idol Malaysia 2026.
        </p>

        <div className="about-details">
          <h3>Education</h3>
          <div className="detail-block">
            <h4>Bachelor of Computer Science (AI) — Honours</h4>
            <p>Lincoln University College | 2025 – Present</p>
            <p>CGPA 3.55 (2 semesters) | Expected graduation 2028</p>
          </div>
          <div className="detail-block">
            <h4>Higher Secondary — Computer Science</h4>
            <p>Kerala State Board | Completed 2022</p>
            <p>Grade A | 88.83%</p>
          </div>
          <div className="detail-block">
            <h4>High School</h4>
            <p>Kerala State Board | Completed 2020</p>
            <p>Full A+ | 100%</p>
          </div>

          <h3>Skills</h3>
          <div className="skills-grid">
            {skills.map(cat => (
              <div key={cat.category} className="skill-category">
                <h4>{cat.category}</h4>
                <ul>
                  {cat.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About