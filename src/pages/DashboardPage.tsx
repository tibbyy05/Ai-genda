import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import GoogleConnectButton from '../components/GoogleConnectButton'
import { getAllPlans, type PlanConfig } from '../config/plans'
import './DashboardPage.css'

interface Profile {
  full_name: string
  business_name: string | null
  email: string
  phone: string
  created_at: string
}

interface Subscription {
  plan_name: string
  plan_price: number
  status: string
  payment_method_last4: string
  payment_method_type: string
  billing_email: string
  next_billing_date: string
  created_at: string
}

function DashboardPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [editForm, setEditForm] = useState({ full_name: '', business_name: '', phone: '' })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!user) {
      navigate('/portal/login')
      return
    }

    loadData()
  }, [user, navigate])

  const loadData = async () => {
    if (!user) return

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()

    const { data: subData } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()

    setProfile(profileData)
    setSubscription(subData)
    if (profileData) {
      setEditForm({
        full_name: profileData.full_name || '',
        business_name: profileData.business_name || '',
        phone: profileData.phone || ''
      })
    }
    setLoading(false)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/portal/login')
  }

  const handleEdit = () => {
    if (profile) {
      setEditForm({
        full_name: profile.full_name || '',
        business_name: profile.business_name || '',
        phone: profile.phone || ''
      })
    }
    setEditMode(true)
    setSaveError('')
    setSaveSuccess(false)
  }

  const handleCancel = () => {
    setEditMode(false)
    setSaveError('')
    setSaveSuccess(false)
  }

  const handleSave = async () => {
    if (!user) return

    setSaving(true)
    setSaveError('')
    setSaveSuccess(false)

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: editForm.full_name,
        business_name: editForm.business_name || null,
        phone: editForm.phone,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)

    if (error) {
      setSaveError('Failed to update profile. Please try again.')
      setSaving(false)
      return
    }

    await loadData()
    setSaving(false)
    setSaveSuccess(true)
    setEditMode(false)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="loading-state">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Customer Portal</h1>
            <button onClick={handleSignOut} className="btn btn-secondary">
              Sign Out
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-section">
            <h2>Welcome back, {profile?.full_name}!</h2>
            <p>Manage your account and subscription below</p>
          </div>

          <GoogleConnectButton />

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <div className="card-header">
                <h3>Account Information</h3>
                {!editMode && (
                  <button onClick={handleEdit} className="btn btn-secondary btn-sm">
                    Edit
                  </button>
                )}
              </div>
              <div className="card-body">
                {saveSuccess && (
                  <div className="success-message">Profile updated successfully!</div>
                )}
                {saveError && (
                  <div className="error-message">{saveError}</div>
                )}

                {editMode ? (
                  <div className="edit-form">
                    <div className="form-group">
                      <label htmlFor="full_name">Full Name</label>
                      <input
                        type="text"
                        id="full_name"
                        value={editForm.full_name}
                        onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                        disabled={saving}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="business_name">Business Name (Optional)</label>
                      <input
                        type="text"
                        id="business_name"
                        value={editForm.business_name}
                        onChange={(e) => setEditForm({ ...editForm, business_name: e.target.value })}
                        placeholder="Enter your business name"
                        disabled={saving}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        disabled={saving}
                      />
                    </div>
                    <div className="form-actions">
                      <button onClick={handleSave} className="btn btn-primary" disabled={saving}>
                        {saving ? 'Saving...' : 'Save Changes'}
                      </button>
                      <button onClick={handleCancel} className="btn btn-secondary" disabled={saving}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="info-row">
                      <span className="info-label">Full Name</span>
                      <span className="info-value">{profile?.full_name}</span>
                    </div>
                    {profile?.business_name && (
                      <div className="info-row">
                        <span className="info-label">Business Name</span>
                        <span className="info-value">{profile.business_name}</span>
                      </div>
                    )}
                    <div className="info-row">
                      <span className="info-label">Email</span>
                      <span className="info-value">{profile?.email}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Phone</span>
                      <span className="info-value">{profile?.phone}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Member Since</span>
                      <span className="info-value">
                        {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {subscription && (
              <div className="dashboard-card">
                <div className="card-header">
                  <h3>Subscription</h3>
                  <span className={`status-badge ${subscription.status}`}>
                    {subscription.status}
                  </span>
                </div>
                <div className="card-body">
                  <div className="plan-info">
                    <div className="plan-name">{subscription.plan_name} Plan</div>
                    <div className="plan-price">${subscription.plan_price}/month</div>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Billing Email</span>
                    <span className="info-value">{subscription.billing_email}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Payment Method</span>
                    <span className="info-value">
                      {subscription.payment_method_type} •••• {subscription.payment_method_last4}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Next Billing Date</span>
                    <span className="info-value">
                      {new Date(subscription.next_billing_date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Subscription Started</span>
                    <span className="info-value">
                      {new Date(subscription.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {!subscription && (
              <div className="dashboard-card">
                <div className="card-header">
                  <h3>Subscription</h3>
                </div>
                <div className="card-body">
                  <p className="no-subscription">No active subscription</p>
                  <button className="btn btn-primary">Choose a Plan</button>
                </div>
              </div>
            )}
          </div>

          {subscription && (
            <div className="dashboard-card plan-change-section">
              <div className="card-header">
                <h3>Change or Upgrade Your Plan</h3>
              </div>
              <div className="card-body">
                <p className="upgrade-description">
                  Explore all available plans and switch to one that better fits your needs
                </p>
                <div className="upgrade-plans">
                  {getAllPlans().map((plan: PlanConfig) => {
                    const isCurrent = plan.price === subscription.plan_price
                    const isUpgrade = plan.price > subscription.plan_price
                    const isExpanded = expandedPlans[plan.id] || false
                    const displayFeatures = isExpanded ? plan.features : plan.features.slice(0, 4)
                    const hasMoreFeatures = plan.features.length > 4

                    return (
                      <div key={plan.id} className={`upgrade-plan-card ${isCurrent ? 'current-plan' : ''}`}>
                        {isCurrent && <div className="current-badge">Current Plan</div>}
                        <div className="upgrade-plan-header">
                          <h4>{plan.displayName}</h4>
                          <div className="upgrade-plan-price">
                            <span className="price">${plan.price}</span>
                            <span className="period">/month</span>
                          </div>
                        </div>
                        <p className="upgrade-plan-description">{plan.description}</p>
                        <ul className="upgrade-plan-features">
                          {displayFeatures.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                          {hasMoreFeatures && !isExpanded && (
                            <li
                              className="more-features clickable"
                              onClick={() => setExpandedPlans({ ...expandedPlans, [plan.id]: true })}
                            >
                              +{plan.features.length - 4} more features
                            </li>
                          )}
                          {hasMoreFeatures && isExpanded && (
                            <li
                              className="more-features clickable"
                              onClick={() => setExpandedPlans({ ...expandedPlans, [plan.id]: false })}
                            >
                              Show less
                            </li>
                          )}
                        </ul>
                        {!isCurrent && (
                          <button
                            onClick={() => navigate('/pricing')}
                            className={`btn ${isUpgrade ? 'btn-primary' : 'btn-secondary'} btn-upgrade`}
                          >
                            {isUpgrade ? `Upgrade to ${plan.displayName}` : `Switch to ${plan.displayName}`}
                          </button>
                        )}
                        {isCurrent && (
                          <div className="current-plan-indicator">
                            You're currently on this plan
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="trial-banner">
            <h4>14-Day Free Trial Active</h4>
            <p>You're currently on a free trial. Your card will be charged after the trial period ends.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
