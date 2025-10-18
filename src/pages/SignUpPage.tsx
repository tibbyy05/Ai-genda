import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { getAllPlans } from '../config/plans'
import './SignUpPage.css'

const plans = getAllPlans().map(plan => ({
  id: plan.id,
  name: plan.displayName,
  price: plan.price,
  period: plan.period,
  features: plan.features,
  recommended: plan.popular
}))

function SignUpPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>('professional')
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleContinue = () => {
    if (!user) {
      navigate('/portal/register', { state: { plan: selectedPlan } })
    } else {
      navigate('/checkout', { state: { plan: selectedPlan } })
    }
  }

  return (
    <div className="page-container signup-page">
      <section className="signup-hero">
        <div className="container">
          <h1 className="page-title">Choose Your <span className="gradient-text">Plan</span></h1>
          <p className="page-subtitle">
            Select the perfect plan for your business needs. Start transforming your customer communication today.
          </p>
        </div>
      </section>

      <section className="signup-content">
        <div className="container">
          <div className="plans-grid">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.recommended ? 'recommended' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.recommended && (
                  <div className="recommended-badge">Most Popular</div>
                )}

                <div className="plan-header">
                  <h3>{plan.name}</h3>
                  <div className="plan-price">
                    <span className="price-amount">${plan.price}</span>
                    <span className="price-period">/{plan.period}</span>
                  </div>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <Check size={20} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`plan-select-btn ${selectedPlan === plan.id ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPlan(plan.id)
                  }}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          <div className="signup-actions">
            <button className="btn btn-primary btn-large" onClick={handleContinue}>
              Continue to Checkout
            </button>
            <p className="signup-note">
              No commitment. Cancel anytime. 14-day free trial included.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SignUpPage
