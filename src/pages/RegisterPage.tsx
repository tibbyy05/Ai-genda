import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { Eye, EyeOff } from 'lucide-react'
import './RegisterPage.css'

function RegisterPage() {
  const navigate = useNavigate()
  const { signUp } = useAuth()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    planName: 'Starter',
    planPrice: 99,
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    zipCode: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const plans = [
    { name: 'Starter', price: 99 },
    { name: 'Professional', price: 199 },
    { name: 'Enterprise', price: 399 },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => {
      const updated = { ...prev, [name]: value }

      if (name === 'planName') {
        const selectedPlan = plans.find(p => p.name === value)
        if (selectedPlan) {
          updated.planPrice = selectedPlan.price
        }
      }

      if (name === 'cardExpiry') {
        const cleaned = value.replace(/\D/g, '')
        if (cleaned.length <= 4) {
          if (cleaned.length >= 2) {
            updated.cardExpiry = cleaned.slice(0, 2) + '/' + cleaned.slice(2)
          } else {
            updated.cardExpiry = cleaned
          }
        }
        return updated
      }

      return updated
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (!formData.cardNumber || !formData.cardExpiry || !formData.cardCvc || !formData.zipCode) {
      setError('Please fill in all payment information')
      return
    }

    setLoading(true)

    const { error: signUpError } = await signUp(
      formData.email,
      formData.password,
      formData.fullName,
      formData.phone
    )

    if (signUpError) {
      setError(signUpError.message || 'Failed to create account')
      setLoading(false)
      return
    }

    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      const last4 = formData.cardNumber.slice(-4)

      const { error: subError } = await supabase
        .from('subscriptions')
        .insert([{
          user_id: user.id,
          plan_name: formData.planName,
          plan_price: formData.planPrice,
          status: 'active',
          payment_method_last4: last4,
          payment_method_type: 'card',
          billing_zip_code: formData.zipCode,
        }])

      if (subError) {
        setError('Account created but failed to set up subscription')
        setLoading(false)
        return
      }

      navigate('/portal/confirmation', {
        state: {
          planName: formData.planName,
          planPrice: formData.planPrice
        }
      })
    } else {
      setError('Failed to create account')
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container register-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Create Your Account</h1>
            <p>Start your 14-day free trial today</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-section">
              <h3>Account Information</h3>

              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="John Smith"
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="(555) 123-4567"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="password">Password *</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="••••••••"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password *</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      placeholder="••••••••"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Select Your Plan</h3>

              <div className="form-group">
                <label htmlFor="planName">Plan *</label>
                <select
                  id="planName"
                  name="planName"
                  value={formData.planName}
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  {plans.map(plan => (
                    <option key={plan.name} value={plan.name}>
                      {plan.name} - ${plan.price}/month
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Information</h3>

              <div className="form-group">
                <label htmlFor="cardNumber">Card Number *</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cardExpiry">Expiry Date *</label>
                  <input
                    type="text"
                    id="cardExpiry"
                    name="cardExpiry"
                    value={formData.cardExpiry}
                    onChange={handleChange}
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cardCvc">CVC *</label>
                  <input
                    type="text"
                    id="cardCvc"
                    name="cardCvc"
                    value={formData.cardCvc}
                    onChange={handleChange}
                    required
                    placeholder="123"
                    maxLength={4}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">Billing ZIP Code *</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                  placeholder="12345"
                  maxLength={10}
                  disabled={loading}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account & Start Trial'}
            </button>

            <p className="trial-note">
              Your 14-day free trial starts today. You won't be charged until the trial ends.
            </p>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/portal/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
