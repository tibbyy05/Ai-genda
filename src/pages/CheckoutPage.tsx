import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { getPlan } from '../config/plans'
import './CheckoutPage.css'

function CheckoutPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const searchParams = new URLSearchParams(location.search)
  const planId = searchParams.get('plan') || location.state?.plan || 'professional'
  const selectedPlan = getPlan(planId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    password: '',
    confirmPassword: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    zipCode: ''
  })

  const [isProcessing, setIsProcessing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number | null; stripePriceId: string | null } | null>(null)
  const [promoError, setPromoError] = useState('')
  const [isValidatingPromo, setIsValidatingPromo] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    if (!selectedPlan) {
      navigate('/pricing')
      return
    }
  }, [selectedPlan, navigate])

  if (!selectedPlan) {
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
    } else if (name === 'cardExpiry') {
      formattedValue = value.replace(/\D/g, '')
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4)
      }
    } else if (name === 'cardCvc') {
      formattedValue = value.replace(/\D/g, '')
    } else if (name === 'zipCode') {
      formattedValue = value.replace(/\D/g, '')
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const calculateFinalPrice = () => {
    if (!selectedPlan) return 0
    if (!appliedPromo) return selectedPlan.price
    if (appliedPromo.stripePriceId) {
      return 0.99
    }
    if (appliedPromo.discount) {
      const discount = (selectedPlan.price * appliedPromo.discount) / 100
      const finalPrice = selectedPlan.price - discount
      return Math.max(0, Math.round(finalPrice * 100) / 100)
    }
    return selectedPlan.price
  }

  const validatePromoCode = async () => {
    if (!promoCode.trim()) return

    setIsValidatingPromo(true)
    setPromoError('')

    try {
      const { data, error } = await supabase
        .from('promo_codes')
        .select('*')
        .eq('code', promoCode.trim().toUpperCase())
        .eq('is_active', true)
        .maybeSingle()

      if (error || !data) {
        setPromoError('Invalid promo code')
        return
      }

      const now = new Date()
      const expiresAt = data.expires_at ? new Date(data.expires_at) : null

      if (expiresAt && expiresAt < now) {
        setPromoError('This promo code has expired')
        return
      }

      setAppliedPromo({
        code: data.code,
        discount: data.discount_percent,
        stripePriceId: data.stripe_price_id
      })
      setPromoCode('')
      setPromoError('')
    } catch (error) {
      console.error('Error validating promo code:', error)
      setPromoError('Failed to validate promo code')
    } finally {
      setIsValidatingPromo(false)
    }
  }

  const removePromoCode = () => {
    setAppliedPromo(null)
    setPromoCode('')
    setPromoError('')
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required'

    if (!user) {
      if (!formData.password) {
        newErrors.password = 'Password is required'
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters'
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password'
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    }

    const cardNumberDigits = formData.cardNumber.replace(/\s/g, '')
    if (!cardNumberDigits) {
      newErrors.cardNumber = 'Card number is required'
    } else if (cardNumberDigits.length < 13 || cardNumberDigits.length > 19) {
      newErrors.cardNumber = 'Invalid card number'
    }

    if (!formData.cardExpiry) {
      newErrors.cardExpiry = 'Expiry date is required'
    } else if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) {
      newErrors.cardExpiry = 'Invalid expiry (MM/YY)'
    } else {
      const [month, year] = formData.cardExpiry.split('/').map(Number)
      const currentYear = new Date().getFullYear() % 100
      const currentMonth = new Date().getMonth() + 1
      if (month < 1 || month > 12) {
        newErrors.cardExpiry = 'Invalid month'
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.cardExpiry = 'Card has expired'
      }
    }

    if (!formData.cardCvc) {
      newErrors.cardCvc = 'CVC is required'
    } else if (formData.cardCvc.length < 3 || formData.cardCvc.length > 4) {
      newErrors.cardCvc = 'Invalid CVC'
    }

    if (!formData.zipCode) {
      newErrors.zipCode = 'ZIP code is required'
    } else if (formData.zipCode.length !== 5) {
      newErrors.zipCode = 'Invalid ZIP code'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsProcessing(true)

    try {
      let userId = user?.id

      if (!user) {
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        })

        if (authError) throw authError
        if (!authData.user) throw new Error('Failed to create account')

        userId = authData.user.id

        const customerAccountNumber = `CUS-${Math.random().toString(36).substring(2, 10).toUpperCase()}`

        const { error: profileError } = await supabase.from('profiles').insert({
          id: userId,
          email: formData.email,
          full_name: formData.fullName,
          phone: formData.phone,
          business_name: formData.businessName,
          customer_account_number: customerAccountNumber,
        })

        if (profileError) throw profileError
      }

      const [expMonth, expYear] = formData.cardExpiry.split('/')
      const cardNumber = formData.cardNumber.replace(/\s/g, '')

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-payment-intent`

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: calculateFinalPrice(),
          planName: selectedPlan.name,
          priceId: appliedPromo?.stripePriceId || selectedPlan.priceId,
          customerEmail: formData.email,
          customerName: formData.fullName,
          cardNumber: cardNumber,
          expMonth: expMonth,
          expYear: `20${expYear}`,
          cvc: formData.cardCvc,
          zipCode: formData.zipCode,
          promoCode: appliedPromo?.code,
          trialDays: 14,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Payment error response:', errorData)
        throw new Error(errorData.error || 'Payment failed')
      }

      await response.json()

      const { error: subError } = await supabase.from('subscriptions').insert({
        user_id: userId,
        plan_name: selectedPlan.name,
        plan_price: selectedPlan.price,
        status: 'active',
        payment_method_last4: cardNumber.slice(-4),
        payment_method_type: 'card',
        billing_zip_code: formData.zipCode,
        billing_email: formData.email,
      })

      if (subError) throw subError

      navigate('/portal/confirmation', {
        state: {
          planName: selectedPlan.name,
          planPrice: selectedPlan.price
        }
      })
    } catch (error: unknown) {
      console.error('Payment error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Payment failed. Please try again.'
      alert(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="page-container checkout-page">
      <div className="checkout-container">
        <button className="back-button" onClick={() => navigate('/pricing')}>
          <ArrowLeft size={20} />
          Back to Plans
        </button>

        <div className="checkout-content">
          <div className="checkout-main">
            <div className="checkout-header">
              <h1>Complete Your Order</h1>
              <p>Secure checkout powered by industry-leading encryption</p>
            </div>

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-section selected-plan-section">
                <h3>Your Selected Plan</h3>
                <div className="selected-plan-card">
                  <div className="plan-info">
                    <h4>{selectedPlan.name}</h4>
                    <p className="plan-price">${selectedPlan.price}<span>/month</span></p>
                    <p className="trial-badge">14-day free trial included</p>
                  </div>
                  <button
                    type="button"
                    className="change-plan-btn"
                    onClick={() => navigate('/pricing')}
                  >
                    Change Plan
                  </button>
                </div>
              </div>

              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={errors.fullName ? 'error' : ''}
                  />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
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
                      placeholder="john@example.com"
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="businessName">Business Name *</label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="Your Business Name"
                    className={errors.businessName ? 'error' : ''}
                  />
                  {errors.businessName && <span className="error-message">{errors.businessName}</span>}
                </div>
              </div>

              {!user && (
                <div className="form-section">
                  <h3>Create Password</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="password">Password *</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter password"
                          className={errors.password ? 'error' : ''}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                      {errors.password && <span className="error-message">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="confirmPassword">Confirm Password *</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm password"
                          className={errors.confirmPassword ? 'error' : ''}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                      {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                    </div>
                  </div>
                </div>
              )}

              <div className="form-section">
                <h3>Payment Information</h3>
                <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
                  Enter your card details. You will not be charged today.
                </p>

                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber || ''}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className={errors.cardNumber ? 'error' : ''}
                  />
                  {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cardExpiry">Expiry Date *</label>
                    <input
                      type="text"
                      id="cardExpiry"
                      name="cardExpiry"
                      value={formData.cardExpiry || ''}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      className={errors.cardExpiry ? 'error' : ''}
                    />
                    {errors.cardExpiry && <span className="error-message">{errors.cardExpiry}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="cardCvc">CVC *</label>
                    <input
                      type="text"
                      id="cardCvc"
                      name="cardCvc"
                      value={formData.cardCvc || ''}
                      onChange={handleChange}
                      placeholder="123"
                      maxLength={4}
                      className={errors.cardCvc ? 'error' : ''}
                    />
                    {errors.cardCvc && <span className="error-message">{errors.cardCvc}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="zipCode">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode || ''}
                    onChange={handleChange}
                    placeholder="12345"
                    maxLength={5}
                    className={errors.zipCode ? 'error' : ''}
                  />
                  {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                </div>
              </div>

              <div className="form-section">
                <h3>Promo Code</h3>
                <div className="promo-code-section">
                  {!appliedPromo ? (
                    <>
                      <div className="promo-input-group">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Enter promo code"
                          className="promo-input"
                          disabled={isValidatingPromo}
                        />
                        <button
                          type="button"
                          onClick={validatePromoCode}
                          className="btn btn-secondary apply-promo-btn"
                          disabled={!promoCode.trim() || isValidatingPromo}
                        >
                          {isValidatingPromo ? 'Validating...' : 'Apply'}
                        </button>
                      </div>
                      {promoError && <span className="error-message">{promoError}</span>}
                    </>
                  ) : (
                    <div className="applied-promo">
                      <div className="promo-success">
                        <span className="promo-code-text">{appliedPromo.code}</span>
                        <span className="promo-discount">
                          {appliedPromo.stripePriceId
                            ? 'Special Price: $0.99'
                            : `${appliedPromo.discount}% off`
                          }
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="remove-promo-btn"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-large checkout-submit"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Start Free Trial'}
              </button>

              <div className="security-notice">
                <Lock size={16} />
                <span>Secure 256-bit SSL encrypted payment</span>
              </div>
            </form>
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-content">
              <div className="summary-row">
                <span className="summary-label">Plan</span>
                <span className="summary-value">{selectedPlan.name}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Billing</span>
                <span className="summary-value">Monthly</span>
              </div>
              {appliedPromo && (
                <>
                  <div className="summary-row">
                    <span className="summary-label">Subtotal</span>
                    <span className="summary-value">${selectedPlan.price}</span>
                  </div>
                  <div className="summary-row discount-row">
                    <span className="summary-label">Discount ({appliedPromo.code})</span>
                    <span className="summary-value discount-value">
                      -${appliedPromo.stripePriceId
                        ? (selectedPlan.price - 0.99).toFixed(2)
                        : appliedPromo.discount
                          ? (selectedPlan.price * appliedPromo.discount / 100).toFixed(2)
                          : '0.00'
                      }
                    </span>
                  </div>
                </>
              )}
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span className="summary-label">Total due today</span>
                <span className="summary-value">$0.00</span>
              </div>
              <div className="summary-note">
                Your card will be charged ${calculateFinalPrice().toFixed(2)} after the 14-day trial.
              </div>
            </div>

            <div className="guarantee-badge">
              <h4>14-Day Free Trial</h4>
              <p>No charge today. Your subscription starts after the trial ends.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
