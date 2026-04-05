import { useState } from 'react'
import { Check, Zap } from 'lucide-react'
import './Pricing.css'

const PLANS = [
  {
    name: 'Starter',
    price: { m: 4999, y: 3999 },
    desc: 'Perfect for single-location businesses just getting started with AI.',
    color: '#38bdf8',
    features: [
      '1 AI Employee (your choice)',
      'WhatsApp integration',
      '500 conversations/month',
      'Standard response time',
      'Basic lead tracking dashboard',
      '48-hour setup',
      'Email support',
      '14-day money-back guarantee',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: { m: 9999, y: 7999 },
    desc: 'For growing businesses that want to automate more of their sales funnel.',
    color: '#818cf8',
    highlight: true,
    badge: 'Most Popular',
    features: [
      '3 AI Employees',
      'WhatsApp + Website widget',
      '2,000 conversations/month',
      'Priority response time',
      'Full CRM dashboard + analytics',
      'Day 1/3/7 follow-up sequences',
      '48-hour setup',
      'WhatsApp + Phone support',
      '14-day money-back guarantee',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: { m: 19999, y: 15999 },
    desc: 'For businesses that want maximum automation across all channels.',
    color: '#34d399',
    features: [
      'All 5 AI Employees',
      'WhatsApp + Website + Email',
      'Unlimited conversations',
      'Fastest response time (<5s)',
      'Advanced analytics + reports',
      'Custom integrations (CRM, ERP)',
      'Dedicated account manager',
      'Priority 24/7 support',
      'Custom AI Employee training',
      '14-day money-back guarantee',
    ],
    cta: 'Get Started',
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section className="pricing-section section" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 54 }}>
          <div className="section-label">💰 Pricing</div>
          <h2 className="section-heading">Simple, Transparent Pricing</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            No contracts. No hidden fees. Cancel anytime. One client closed pays for the whole month.
          </p>

          <div className="price-toggle">
            <span className={!annual ? 'toggle-active' : 'toggle-muted'}>Monthly</span>
            <button
              className={`toggle-switch ${annual ? 'on' : ''}`}
              onClick={() => setAnnual(a => !a)}
              id="pricing-toggle"
            >
              <div className="toggle-thumb" />
            </button>
            <span className={annual ? 'toggle-active' : 'toggle-muted'}>
              Annual <span className="toggle-save">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="plans-grid">
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={`plan-card card ${plan.highlight ? 'plan-highlight' : ''}`}
              style={{ '--c': plan.color }}
            >
              {plan.badge && (
                <div className="plan-badge" style={{ background: plan.color }}>
                  <Zap size={10} /> {plan.badge}
                </div>
              )}
              <div className="plan-name" style={{ color: plan.color }}>{plan.name}</div>
              <div className="plan-price">
                <span className="price-currency">₹</span>
                <span className="price-val">{(annual ? plan.price.y : plan.price.m).toLocaleString('en-IN')}</span>
                <span className="price-per">/mo</span>
              </div>
              {annual && (
                <div className="price-billed">Billed annually (save ₹{((plan.price.m - plan.price.y) * 12).toLocaleString('en-IN')}/yr)</div>
              )}
              <p className="plan-desc">{plan.desc}</p>
              <ul className="plan-features">
                {plan.features.map(f => (
                  <li key={f}>
                    <Check size={14} style={{ color: plan.color, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#hire"
                className={`btn plan-cta ${plan.highlight ? 'btn-blue' : 'btn-ghost'}`}
              >
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>

        <div className="pricing-note">
          <span>🛡️</span>
          <span>All plans include a <strong>14-day money-back guarantee</strong>. Not seeing more leads in 14 days? Full refund, no questions asked.</span>
        </div>
      </div>
    </section>
  )
}
