import Pricing from '../components/Pricing'
import './PricingPage.css'

function PricingPage() {
  return (
    <div className="page-container pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <h1 className="page-title">Simple, <span className="gradient-text">Transparent Pricing</span></h1>
          <p className="page-subtitle">
            Choose the plan that fits your business. All plans include our core AI features with no hidden fees.
          </p>
        </div>
      </section>
      <Pricing />
    </div>
  )
}

export default PricingPage
