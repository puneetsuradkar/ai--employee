import { useEffect, useState } from 'react'
import { MessageCircle, ArrowRight, Star } from 'lucide-react'
import './Hero.css'

const WORDS = ['Sales Rep', 'Support Agent', 'Appointment Setter', 'Lead Qualifier', 'Follow-Up Bot']

const LOGOS = ['Reliance', 'Tata', 'HDFC', 'Infosys', 'Mahindra', 'ICICI', 'Byju\'s', 'Cred']

export default function Hero() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % WORDS.length), 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero grid-lines">
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="container hero-inner">
        <div className="hero-content fade-up">
          <div className="hero-badge">
            <span className="badge-dot" />
            Trusted by 500+ Indian Businesses · Live in 48 Hours
          </div>

          <h1 className="hero-title">
            Hire an AI Employee
            <br />
            <span className="hero-word-wrap">
              That Acts as Your{' '}
              <span className="hero-word grad" key={idx}>{WORDS[idx]}</span>
            </span>
          </h1>

          <p className="hero-sub">
            Your AI employee works 24/7 on WhatsApp — qualifies leads, books appointments,
            answers FAQs, and follows up automatically. No salary. No training. No leaves.
          </p>

          <div className="hero-pills">
            {['Sales SDR', 'Support Agent', 'Appointment Setter', 'Follow-Up Bot', 'Onboarding'].map(p => (
              <span key={p} className="hero-pill">✓ {p}</span>
            ))}
          </div>

          <div className="hero-cta">
            <a href="#hire" className="btn btn-blue btn-lg">
              <MessageCircle size={18} />
              Hire Your AI Employee
            </a>
            <a href="#employees" className="btn btn-ghost btn-lg">
              Meet the Team <ArrowRight size={16} />
            </a>
          </div>

          <div className="hero-social">
            <div className="hero-stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f59e0b" stroke="none" />)}
            </div>
            <span className="hero-social-text">
              <strong className="text-1">4.9/5</strong> · Rated by 500+ business owners
            </span>
          </div>
        </div>

        <div className="hero-visual fade-up" style={{ animationDelay: '0.2s' }}>
          <LiveChat />
        </div>
      </div>

      {/* Logo scroll */}
      <div className="hero-logos">
        <div className="logos-label">Trusted by businesses across India</div>
        <div className="logos-track">
          <div className="logos-inner">
            {[...LOGOS, ...LOGOS].map((l, i) => (
              <span key={i} className="logo-item">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const CHAT = [
  { role: 'user', text: 'Hi, I need a 2BHK in Pune under ₹80L' },
  { role: 'bot', text: 'Hi! 👋 Great choice — Pune has excellent options! Are you looking to buy immediately or still exploring?' },
  { role: 'user', text: 'Planning to buy in 2-3 months. Prefer Baner.' },
  { role: 'bot', text: 'Perfect! We have Skyline Heights in Baner — 2BHK at ₹78L, Dec 2025 possession. Want me to book a site visit?' },
  { role: 'user', text: 'Yes! Sunday morning works.' },
  { role: 'bot', text: '✅ Confirmed! Site visit booked for Sunday 10:30 AM at Skyline Heights, Baner. You\'ll get a WhatsApp confirmation shortly.' },
]

function LiveChat() {
  const [shown, setShown] = useState(1)

  useEffect(() => {
    if (shown < CHAT.length) {
      const t = setTimeout(() => setShown(s => s + 1), 1400)
      return () => clearTimeout(t)
    }
  }, [shown])

  return (
    <div className="chat-card">
      <div className="chat-head">
        <div className="chat-avatar">A</div>
        <div>
          <div className="chat-name">Arya · AI Sales Rep</div>
          <div className="chat-status"><span className="online-dot" />Online · Replies in 3s</div>
        </div>
        <div className="chat-wa">WhatsApp</div>
      </div>
      <div className="chat-body">
        {CHAT.slice(0, shown).map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>{m.text}</div>
        ))}
        {shown < CHAT.length && (
          <div className="typing">
            <span /><span /><span />
          </div>
        )}
      </div>
      <div className="chat-metrics">
        <div className="metric"><div className="metric-val">3.2s</div><div className="metric-lbl">Response</div></div>
        <div className="metric-div" />
        <div className="metric"><div className="metric-val">24/7</div><div className="metric-lbl">Active</div></div>
        <div className="metric-div" />
        <div className="metric"><div className="metric-val">94%</div><div className="metric-lbl">Lead Rate</div></div>
      </div>
    </div>
  )
}
