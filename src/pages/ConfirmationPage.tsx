import { useNavigate, useLocation } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import './ConfirmationPage.css'

export default function ConfirmationPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { planName, planPrice } = location.state || { planName: 'Basic', planPrice: 99 }

  return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="confirmation-card">
          <div className="confirmation-icon">
            <CheckCircle size={80} />
          </div>

          <h1>Welcome to Ai-genda!</h1>
          <p className="confirmation-subtitle">Your account has been successfully created</p>

          <div className="trial-info">
            <h2>Your 14-Day Free Trial Has Started</h2>
            <div className="plan-details">
              <div className="plan-detail-item">
                <span className="label">Plan:</span>
                <span className="value">{planName}</span>
              </div>
              <div className="plan-detail-item">
                <span className="label">Price after trial:</span>
                <span className="value">${planPrice}/month</span>
              </div>
              <div className="plan-detail-item">
                <span className="label">Trial ends:</span>
                <span className="value">{new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="confirmation-info">
            <h3>What's Next?</h3>
            <ul>
              <li>Connect your Google account to sync your calendar</li>
              <li>Set up your Ai assistant preferences</li>
              <li>Start managing your meetings effortlessly</li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/portal/dashboard')}
            className="portal-button"
          >
            Go to Customer Portal
          </button>

          <p className="reminder-text">
            You won't be charged until your trial period ends. Cancel anytime during the trial with no charge.
          </p>
        </div>
      </div>
    </div>
  )
}
