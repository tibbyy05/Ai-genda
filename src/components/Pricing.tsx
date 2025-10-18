import { Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getAllPlans } from '../config/plans'
import './Pricing.css'

function Pricing() {
  const navigate = useNavigate()
  const plans = getAllPlans().map(plan => ({
    name: plan.displayName,
    planId: plan.id,
    price: `$${plan.price}`,
    period: `/${plan.period}`,
    description: plan.description,
    features: plan.features,
    popular: plan.popular
  }))

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-savings">
          <p className="pricing-savings-text">
            A full-time receptionist costs $35,000-$50,000/year plus benefits. Our AI assistant delivers better results for a fraction of the cost.
          </p>
          <p className="pricing-trial-notice">
            All plans include a 14-day free trial.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}

              <div className="pricing-header-content">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="pricing-amount">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>

              <ul className="features-list">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="feature-item">
                    <Check size={20} className="check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate(`/checkout?plan=${plan.planId}`)}
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
