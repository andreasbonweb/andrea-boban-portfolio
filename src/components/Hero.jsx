import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-name">Andrea Boban</h1>
        <p className="hero-tagline">Singer &amp; Graphic Designer</p>
        <p className="hero-intro">
          Vocalist for road gigs and events. Graphic designer for brands, visuals, and content.
          Part-time, professional, ready to work.
        </p>
        <a href="#contact" className="hero-cta">Hire Me</a>
      </div>
    </section>
  )
}

export default Hero