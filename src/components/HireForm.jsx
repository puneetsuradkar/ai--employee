import { useState } from 'react'
import { CheckCircle2, MessageCircle, ArrowRight, Briefcase, Building2, GraduationCap, ShoppingBag, Stethoscope, MoreHorizontal } from 'lucide-react'
import './HireForm.css'

const AI_EMPLOYEES = [
  { id: 'arya', name: 'Arya', role: 'Sales SDR', emoji: '💼', desc: 'Qualifies leads & pushes to call' },
  { id: 'priya', name: 'Priya', role: 'Appointment Setter', emoji: '📅', desc: 'Books calls & site visits' },
  { id: 'rohan', name: 'Rohan', role: 'Support Agent', emoji: '🎧', desc: 'Handles FAQs & tickets' },
  { id: 'dev', name: 'Dev', role: 'Follow-Up Bot', emoji: '🔁', desc: 'Re-engages cold leads' },
]

const INDUSTRIES = [
  { id: 'real_estate', label: 'Real Estate', icon: Building2 },
  { id: 'clinic', label: 'Clinic / Hospital', icon: Stethoscope },
  { id: 'edtech', label: 'EdTech / Coaching', icon: GraduationCap },
  { id: 'ecommerce', label: 'E-commerce', icon: ShoppingBag },
  { id: 'consulting', label: 'Consulting / Agency', icon: Briefcase },
  { id: 'other', label: 'Other', icon: MoreHorizontal },
]

const PLANS = ['Starter — ₹4,999/mo', 'Growth — ₹9,999/mo', 'Pro — ₹19,999/mo']

export default function HireForm({ defaultPlan = '' }) {
  const [form, setForm] = useState({
    name: '',
    business: '',
    industry: '',
    phone: '',
    plan: defaultPlan,
    employees: [],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const toggleEmployee = (id) => {
    setForm(prev => ({
      ...prev,
      employees: prev.employees.includes(id)
        ? prev.employees.filter(e => e !== id)
        : [...prev.employees, id]
    }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.business.trim()) e.business = 'Required'
    if (!form.industry) e.industry = 'Please select your industry'
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit Indian mobile number'
    if (form.employees.length === 0) e.employees = 'Pick at least one AI Employee'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const employeeList = form.employees
      .map(id => AI_EMPLOYEES.find(emp => emp.id === id))
      .map(emp => `${emp.emoji} ${emp.name} (${emp.role})`)
      .join(', ')

    const industryLabel = INDUSTRIES.find(i => i.id === form.industry)?.label || form.industry

    const waText = encodeURIComponent(
      `Hi! I want to hire AI Employees for my business.\n\n` +
      `👤 Name: ${form.name}\n` +
      `🏢 Business: ${form.business}\n` +
      `🏷️ Industry: ${industryLabel}\n` +
      `📱 WhatsApp: ${form.phone}\n` +
      `💼 AI Employees Needed: ${employeeList}\n` +
      `📦 Plan: ${form.plan || 'To be decided'}\n` +
      (form.message ? `📝 Notes: ${form.message}` : '')
    )

    window.open(`https://wa.me/919340164313?text=${waText}`, '_blank')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="hire-section section" id="hire">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">✅</div>
            <h2 className="success-title">You're on your way!</h2>
            <p className="success-sub">
              Your WhatsApp has opened with your details pre-filled. Send the message and we'll get your AI Employee live within <strong>48 hours</strong>.
            </p>
            <div className="success-steps">
              {[
                'Send the WhatsApp message',
                'We confirm your plan & collect payment',
                'AI Employee goes live in 48 hours',
              ].map((s, i) => (
                <div key={i} className="success-step">
                  <div className="success-step-num">{i + 1}</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
              ← Fill form again
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="hire-section section" id="hire">
      <div className="container">
        <div className="section-header">
          <div className="label">
            <MessageCircle size={12} />
            Hire Now — Live in 48 Hours
          </div>
          <h2 className="section-title">
            Tell Us About Your Business
            <br />
            <span className="gradient-text">We'll Set Everything Up</span>
          </h2>
          <p className="section-subtitle">
            Fill in your details below. We'll reach out on WhatsApp within 2 hours to confirm your setup and get your AI Employee live.
          </p>
        </div>

        <div className="hire-grid">
          {/* FORM */}
          <form className="hire-form card" onSubmit={handleSubmit} noValidate>

            {/* Row 1 */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  id="hire-name"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  type="text"
                  placeholder="Rahul Sharma"
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Business Name *</label>
                <input
                  id="hire-business"
                  className={`form-input ${errors.business ? 'error' : ''}`}
                  type="text"
                  placeholder="Skyline Homes"
                  value={form.business}
                  onChange={e => update('business', e.target.value)}
                />
                {errors.business && <span className="form-error">{errors.business}</span>}
              </div>
            </div>

            {/* Industry */}
            <div className="form-group">
              <label className="form-label">Your Industry *</label>
              <div className={`industry-grid ${errors.industry ? 'error-border' : ''}`}>
                {INDUSTRIES.map(ind => {
                  const Icon = ind.icon
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      className={`industry-chip ${form.industry === ind.id ? 'selected' : ''}`}
                      onClick={() => update('industry', ind.id)}
                      id={`industry-${ind.id}`}
                    >
                      <Icon size={15} />
                      {ind.label}
                    </button>
                  )
                })}
              </div>
              {errors.industry && <span className="form-error">{errors.industry}</span>}
            </div>

            {/* WhatsApp */}
            <div className="form-group">
              <label className="form-label">Your WhatsApp Number * <span className="label-note">(we'll reach out here)</span></label>
              <div className="phone-input-wrap">
                <div className="phone-prefix">+91</div>
                <input
                  id="hire-phone"
                  className={`form-input phone-input ${errors.phone ? 'error' : ''}`}
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  value={form.phone}
                  onChange={e => update('phone', e.target.value.replace(/\D/g, ''))}
                />
              </div>
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            {/* AI Employees */}
            <div className="form-group">
              <label className="form-label">Which AI Employees do you need? * <span className="label-note">(pick one or more)</span></label>
              <div className={`employee-picker ${errors.employees ? 'error-border' : ''}`}>
                {AI_EMPLOYEES.map(emp => (
                  <button
                    key={emp.id}
                    type="button"
                    id={`emp-${emp.id}`}
                    className={`emp-pick-card ${form.employees.includes(emp.id) ? 'selected' : ''}`}
                    onClick={() => toggleEmployee(emp.id)}
                  >
                    <div className="emp-pick-top">
                      <span className="emp-pick-emoji">{emp.emoji}</span>
                      {form.employees.includes(emp.id) && (
                        <CheckCircle2 size={16} className="emp-check" />
                      )}
                    </div>
                    <div className="emp-pick-name">{emp.name}</div>
                    <div className="emp-pick-role">{emp.role}</div>
                    <div className="emp-pick-desc">{emp.desc}</div>
                  </button>
                ))}
              </div>
              {errors.employees && <span className="form-error">{errors.employees}</span>}
            </div>

            {/* Plan */}
            <div className="form-group">
              <label className="form-label">Which plan are you interested in? <span className="label-note">(optional)</span></label>
              <div className="plan-chips">
                {PLANS.map(p => (
                  <button
                    key={p}
                    type="button"
                    className={`plan-chip ${form.plan === p ? 'selected' : ''}`}
                    onClick={() => update('plan', form.plan === p ? '' : p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label className="form-label">Anything specific you want to tell us? <span className="label-note">(optional)</span></label>
              <textarea
                id="hire-notes"
                className="form-input form-textarea"
                placeholder="e.g. We get 200+ leads/month on WhatsApp and need someone to qualify and book site visits..."
                rows={3}
                value={form.message}
                onChange={e => update('message', e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg hire-submit" id="hire-submit-btn">
              <MessageCircle size={18} />
              Hire My AI Employee on WhatsApp →
            </button>

            <p className="form-note">
              ✅ No payment now &nbsp;·&nbsp; Setup in 48 hours &nbsp;·&nbsp; 14-day money-back guarantee
            </p>
          </form>

          {/* SIDE INFO */}
          <div className="hire-side">
            <div className="hire-promise card">
              <div className="promise-head">What happens next</div>
              {[
                { step: '01', title: 'We call you back', desc: 'Within 2 hours on WhatsApp to confirm your requirements' },
                { step: '02', title: 'We build your AI Employee', desc: 'Custom-trained on your business, services, and FAQs' },
                { step: '03', title: 'Live in 48 hours', desc: 'Your AI Employee starts handling leads on WhatsApp immediately' },
                { step: '04', title: 'You see the results', desc: 'Dashboard shows every lead, chat, and booking in real time' },
              ].map(s => (
                <div key={s.step} className="promise-step">
                  <div className="promise-num">{s.step}</div>
                  <div>
                    <div className="promise-title">{s.title}</div>
                    <div className="promise-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hire-trust card">
              <div className="trust-row">
                <span className="trust-icon">🛡️</span>
                <div>
                  <div className="trust-title">14-Day Money-Back Guarantee</div>
                  <div className="trust-desc">Not seeing more leads in 14 days? Full refund, no questions asked.</div>
                </div>
              </div>
              <div className="trust-row">
                <span className="trust-icon">⚡</span>
                <div>
                  <div className="trust-title">No Technical Setup Required</div>
                  <div className="trust-desc">We handle everything. You just approve and go live.</div>
                </div>
              </div>
              <div className="trust-row">
                <span className="trust-icon">🇮🇳</span>
                <div>
                  <div className="trust-title">India-First, WhatsApp-Native</div>
                  <div className="trust-desc">Built for Indian SMBs. Hindi + English support. Local pricing.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
