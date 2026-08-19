import './Contact.css'

const socialLinks = [
  { label: 'Email', href: 'mailto:andrea13boban@gmail.com', icon: '✉️' },
  { label: 'Phone', href: 'tel:+601137985022', icon: '📞' },
]

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <h2>Get in Touch</h2>
        <p className="contact-subtitle">Available for part-time, freelance, and collaborations</p>
        <div className="contact-links">
          {socialLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="contact-link"
            >
              <span>{link.icon}</span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact