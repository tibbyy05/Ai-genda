import { Phone, MessageSquare, Calendar, Clock, Globe, BarChart3, Brain, Zap, Settings } from 'lucide-react'
import './Features.css'

function Features() {
  const features = [
    {
      icon: <Phone size={32} />,
      title: '24/7/365 Call Management',
      description: 'Never miss a business opportunity. Our AI answers every call professionally, day or night, 365 days a year, ensuring your customers always reach a helpful assistant.'
    },
    {
      icon: <MessageSquare size={32} />,
      title: 'Smart Text Messaging',
      description: 'Handle SMS conversations automatically. Respond to customer inquiries, send appointment reminders, and manage two-way texting seamlessly.'
    },
    {
      icon: <Calendar size={32} />,
      title: 'Intelligent Scheduling',
      description: 'Let AI manage your agenda. Automatically book, reschedule, and confirm appointments while syncing with your existing calendar systems.'
    },
    {
      icon: <Globe size={32} />,
      title: 'Multilingual Support',
      description: 'Break language barriers instantly. Communicate with customers in Spanish, Portuguese, Chinese, German, and 50+ others with natural, fluent conversations. Automatically.'
    },
    {
      icon: <Brain size={32} />,
      title: 'Context-Aware AI',
      description: 'Our AI understands your business. It learns your services, prices, and policies to provide accurate information to every caller.'
    },
    {
      icon: <Clock size={32} />,
      title: 'Instant Response',
      description: 'Zero wait times. Customers connect immediately with an intelligent assistant that handles multiple conversations simultaneously.'
    },
    {
      icon: <BarChart3 size={32} />,
      title: 'Call Analytics',
      description: 'Track every interaction. Get insights on call volume, peak times, customer sentiment, and conversion rates with comprehensive dashboards.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Seamless Integration',
      description: 'Works with your existing tools. Integrate with CRMs, calendars, payment systems, and more through our flexible API connections.'
    },
    {
      icon: <Settings size={32} />,
      title: 'Fully Customized Setup',
      description: 'We build and configure everything for you. Your business hours, services, appointments, and pricing are all integrated into your voice agent. Zero setup required from you - we handle it all.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features-header">
          <h2 className="section-title">
            Powerful Features for <span className="gradient-text">Modern Businesses</span>
          </h2>
          <p className="section-description">
            Everything you need to automate customer interactions and manage your business communications effortlessly
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
