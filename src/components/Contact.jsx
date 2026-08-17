import './Contact.css'

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/yourhandle', icon: '📸' },
  { label: 'Email', href: 'mailto:your-email@example.com', icon: '✉️' },
  { label: 'WhatsApp', href: 'https://wa.me/yournumber', icon: '💬' },
]

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <h2>Get in Touch</h2>
        <p className="contact-subtitle">Available for gigs, projects, and collaborations</p>
        <div className="contact-links">
          {socialLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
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