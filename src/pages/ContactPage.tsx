import Contact from '../components/Contact'
import './ContactPage.css'

function ContactPage() {
  return (
    <div className="page-container contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="page-title">Get in <span className="gradient-text">Touch</span></h1>
          <p className="page-subtitle">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>
      <Contact />
    </div>
  )
}

export default ContactPage
