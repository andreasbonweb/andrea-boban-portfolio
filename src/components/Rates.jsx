import './Rates.css'

function Rates() {
  return (
    <section id="rates" className="rates">
      <h2>Rates &amp; Services</h2>
      <p className="rates-subtitle">Part-time and freelance — rates negotiable based on scope</p>

      <div className="rates-grid">
        <div className="rate-card">
          <h3>Graphic Design</h3>
          <div className="rate-price">[Rate]</div>
          <p>Social media graphics, banners, posters, resumes, branding. Canva & Ibis Paint X. Per project or hourly.</p>
        </div>
        <div className="rate-card">
          <h3>Social Media Management</h3>
          <div className="rate-price">[Rate]</div>
          <p>Content strategy, scheduling, community engagement, Instagram growth. Monthly retainer or per campaign.</p>
        </div>
      </div>

      <div className="rates-extra">
        <div className="rates-extra-card">
          <h3>Content Writing</h3>
          <p>Creative writing, captions, blog posts, study guides, promotional copy.</p>
        </div>
        <div className="rates-extra-card">
          <h3>Singing / Vocal Performance</h3>
          <p>Available for events, gigs, and showcases. Road gigs, private events, and stage performances.</p>
        </div>
      </div>

      <div className="rates-availability">
        <h3>Availability</h3>
        <p>Part-time, freelance, and project-based. Flexible scheduling. Based in Petaling Jaya, Selangor.</p>
      </div>
    </section>
  )
}

export default Rates