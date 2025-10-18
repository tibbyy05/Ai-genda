import { TrendingUp, Users, Zap, Award, Languages, Settings, Clock, BarChart3 } from 'lucide-react'
import './AboutUs.css'

function AboutUs() {
  return (
    <div className="page-container">
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About <span className="gradient-text">Ai-genda</span></h1>
          <p className="page-subtitle">
            We're revolutionizing business communications with intelligent Ai that never sleeps
          </p>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">99.8%</div>
              <div className="stat-label">Uptime Reliability</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Languages Supported</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Always Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">&lt;1s</div>
              <div className="stat-label">Average Response Time</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="two-column-layout">
            <div className="column-content">
              <h2>Our Mission</h2>
              <p>
                At Ai-genda, we believe every business deserves world-class customer service, regardless of size or budget.
                Our mission is to empower businesses with Ai technology that handles customer communications with the same
                care and professionalism as the best human receptionists, available 24/7/365.
              </p>
              <p>
                We're democratizing access to enterprise-level customer service technology, making it accessible and affordable
                for businesses of all sizes.
              </p>
            </div>
            <div className="column-visual">
              <div className="icon-grid">
                <div className="icon-box" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'}}>
                  <Languages color="white" />
                </div>
                <div className="icon-box" style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}}>
                  <Settings color="white" />
                </div>
                <div className="icon-box" style={{background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'}}>
                  <Clock color="white" />
                </div>
                <div className="icon-box" style={{background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'}}>
                  <BarChart3 color="white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="container">
          <h2 className="section-title-center">The Problem We're Solving</h2>
          <div className="impact-grid">
            <div className="impact-card">
              <div className="impact-icon" style={{background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'}}>
                <TrendingUp size={28} color="white" />
              </div>
              <h3>Missed Opportunities</h3>
              <p>67% of customers hang up if their call isn't answered quickly. Every missed call is potential lost revenue.</p>
            </div>
            <div className="impact-card">
              <div className="impact-icon" style={{background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'}}>
                <Users size={28} color="white" />
              </div>
              <h3>Staffing Challenges</h3>
              <p>Finding, training, and retaining quality customer service staff is expensive and time-consuming.</p>
            </div>
            <div className="impact-card">
              <div className="impact-icon" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'}}>
                <Zap size={28} color="white" />
              </div>
              <h3>Scaling Limitations</h3>
              <p>Traditional call centers struggle to scale with demand, leading to long wait times during peak hours.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="technology-section">
        <div className="container">
          <div className="two-column-layout reverse">
            <div className="column-visual">
              <div className="tech-features">
                <div className="tech-feature">
                  <div className="tech-dot" style={{background: '#3b82f6'}}></div>
                  <div className="tech-info">
                    <div className="tech-name">Multi Language Detection</div>
                    <div className="tech-bar">
                      <div className="tech-bar-fill" style={{width: '95%', background: '#3b82f6'}}></div>
                    </div>
                  </div>
                </div>
                <div className="tech-feature">
                  <div className="tech-dot" style={{background: '#10b981'}}></div>
                  <div className="tech-info">
                    <div className="tech-name">Customize Agents</div>
                    <div className="tech-bar">
                      <div className="tech-bar-fill" style={{width: '92%', background: '#10b981'}}></div>
                    </div>
                  </div>
                </div>
                <div className="tech-feature">
                  <div className="tech-dot" style={{background: '#f59e0b'}}></div>
                  <div className="tech-info">
                    <div className="tech-name">Instant Response Times</div>
                    <div className="tech-bar">
                      <div className="tech-bar-fill" style={{width: '98%', background: '#f59e0b'}}></div>
                    </div>
                  </div>
                </div>
                <div className="tech-feature">
                  <div className="tech-dot" style={{background: '#8b5cf6'}}></div>
                  <div className="tech-info">
                    <div className="tech-name">Call Analysis</div>
                    <div className="tech-bar">
                      <div className="tech-bar-fill" style={{width: '90%', background: '#8b5cf6'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="column-content">
              <h2>Cutting-Edge Technology</h2>
              <p>
                Ai-genda uses cutting-edge natural language processing and machine learning to understand context, intent,
                and nuance in customer conversations. Our Ai learns your business inside and out, ensuring accurate information
                and consistent brand voice across every interaction.
              </p>
              <p>
                We support over 50 languages, integrate seamlessly with your existing tools, and continuously improve through
                advanced learning algorithms. Your Ai assistant gets smarter every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2 className="section-title-center">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <Award size={40} style={{color: '#3b82f6'}} />
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every interaction, treating each customer conversation as an opportunity to exceed expectations.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Zap size={40} style={{color: '#10b981'}} />
              </div>
              <h3>Innovation</h3>
              <p>We continuously push the boundaries of what's possible with Ai, staying at the forefront of technology.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Users size={40} style={{color: '#f59e0b'}} />
              </div>
              <h3>Partnership</h3>
              <p>Your success is our success. We work as partners, adapting to your needs and growing with your business.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Customer Communications?</h2>
            <p>Join businesses around the world already using Ai-genda to deliver exceptional customer experiences.</p>
            <a href="/contact" className="btn btn-primary btn-large">Get Started Today</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
