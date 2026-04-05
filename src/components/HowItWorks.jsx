import { FileText, Cpu, Zap, BarChart3 } from 'lucide-react'
import './HowItWorks.css'

const STEPS = [
  {
    num: '01',
    icon: FileText,
    title: 'Fill the Intake Form',
    desc: 'Tell us about your business — your services, FAQs, tone of voice, and WhatsApp number. Takes 10 minutes.',
    detail: 'Tally form auto-generates your AI Employee brief',
    color: '#38bdf8',
  },
  {
    num: '02',
    icon: Cpu,
    title: 'We Build & Configure',
    desc: 'Our team trains your AI Employee on your business, writes the system prompt, and connects it to your WhatsApp.',
    detail: 'n8n + OpenAI GPT-4o + your business context',
    color: '#818cf8',
  },
  {
    num: '03',
    icon: Zap,
    title: 'You Go Live in 48 Hours',
    desc: 'Your AI Employee starts responding to every WhatsApp lead in under 10 seconds — automatically, 24/7.',
    detail: '< 10s response time, 24/7 operation, zero downtime',
    color: '#34d399',
  },
  {
    num: '04',
    icon: BarChart3,
    title: 'Monitor & Scale',
    desc: 'Track all conversations, leads, and bookings in your dashboard. Scale to more AI employees as you grow.',
    detail: 'Real-time lead tracking + weekly email reports',
    color: '#f59e0b',
  },
]

export default function HowItWorks() {
  return (
    <section className="hiw-section section" id="how-it-works">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label">⚡ Process</div>
          <h2 className="section-heading">Live in 48 Hours. Really.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            No technical setup required. You fill a form, we do the rest.
          </p>
        </div>

        <div className="hiw-steps">
          {STEPS.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className="hiw-step" style={{ '--c': s.color }}>
                <div className="hiw-step-line" />
                <div className="hiw-step-icon-wrap" style={{ background: s.color + '18', borderColor: s.color + '44' }}>
                  <Icon size={22} style={{ color: s.color }} />
                </div>
                <div className="hiw-step-num" style={{ color: s.color }}>{s.num}</div>
                <h3 className="hiw-step-title">{s.title}</h3>
                <p className="hiw-step-desc">{s.desc}</p>
                <div className="hiw-step-detail">{s.detail}</div>
              </div>
            )
          })}
        </div>

        <div className="hiw-cta">
          <div className="hiw-cta-text">
            <div className="hiw-cta-label">YOUR INVESTMENT</div>
            <div className="hiw-cta-val">₹4,999/month. One client closed = full ROI achieved.</div>
          </div>
          <a href="#hire" className="btn btn-blue btn-lg">Start in 48 Hours →</a>
        </div>
      </div>
    </section>
  )
}
