import { Calendar, MessageSquare, Phone } from 'lucide-react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>Ai Business Assistant</span>
          </div>

          <h1 className="hero-title">
            Never Miss a Call or <br />
            <span className="gradient-text">Text Again</span>
          </h1>

          <p className="hero-description">
            <span className="hero-brand"><span className="brand-ai">Ai-</span>genda</span> is your intelligent business assistant that manages calls, texts, and appointments 24/7, 365 days a year in multiple languages. Save thousands compared to hiring full-time staff while delivering better customer service.
          </p>

          <div className="cost-savings">
            <p className="savings-text">
              <span className="savings-highlight">Save up to $40,000/year</span> compared to a full-time receptionist
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <Phone size={24} />
              <span>24/7/365 Availability</span>
            </div>
            <div className="stat-item">
              <MessageSquare size={24} />
              <span>Text & Voice</span>
            </div>
            <div className="stat-item">
              <Calendar size={24} />
              <span>Auto Scheduling</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="/signup" className="btn btn-primary">Get Started</a>
            <a href="#features" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
