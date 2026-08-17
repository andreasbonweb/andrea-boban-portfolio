import './Rates.css'

function Rates() {
  return (
    <section id="rates" className="rates">
      <h2>Rates &amp; Availability</h2>
      <p className="rates-subtitle">Part-time rates for singing and design work</p>

      <div className="rates-grid">
        <div className="rate-card">
          <h3>Singing</h3>
          <div className="rate-price">[Rate]</div>
          <p>Per gig or event. Road gigs, corporate events, private functions. Let's discuss the scope and agree on terms.</p>
        </div>
        <div className="rate-card">
          <h3>Graphic Design</h3>
          <div className="rate-price">[Rate]</div>
          <p>Per project or hourly. Brand identity, social media kits, content visuals, and more.</p>
        </div>
      </div>

      <div className="rates-availability">
        <h3>Availability</h3>
        <p>Available for part-time and gig-based work. Flexible scheduling — reach out and I'll confirm availability.</p>
      </div>
    </section>
  )
}

export default Rates