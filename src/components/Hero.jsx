import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-name">Andrea Sonia Boban</h1>
        <p className="hero-tagline">Graphic Designer | Content Creator | Social Media</p>
        <p className="hero-intro">
          Part-time available. Creative, reliable, and ready for your next project — from brand visuals and social content to live performances.
        </p>
        <a href="#contact" className="hero-cta">Hire Me</a>
      </div>
    </section>
  )
}

export default Hero