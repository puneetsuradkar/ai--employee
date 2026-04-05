import { useState } from 'react'
import { MessageCircle, Play, Building2, Stethoscope } from 'lucide-react'
import './DemoSection.css'

const DEMOS = {
  realestate: {
    label: 'Real Estate Agency',
    icon: Building2,
    color: '#0ea5e9',
    botName: 'Arya',
    botRole: 'Sales SDR · Skyline Homes',
    messages: [
      { role: 'user', text: 'Hi, I\'m looking for a 2BHK in Pune under ₹80 lakhs' },
      { role: 'ai', text: 'Hi! 👋 Welcome to Skyline Homes. I\'m Arya, your property consultant.\n\nGreat budget — Pune has excellent options in that range! Are you looking to buy immediately, or exploring for now? And which areas do you prefer?' },
      { role: 'user', text: 'Looking to buy in 2-3 months. Baner or Wakad preferred.' },
      { role: 'ai', text: 'Perfect timing! We have two excellent options right now:\n\n🏡 Skyline Vista, Wakad — 2BHK at ₹72L (ready to move)\n🏡 Skyline Heights, Baner — 2BHK at ₹85L (Dec 2025 possession)\n\nWould you like to schedule a site visit? I can book a slot for this Sunday or next week!' },
      { role: 'user', text: 'Sunday works! Morning slot please.' },
      { role: 'ai', text: 'Confirmed! ✅ Site visit booked for Sunday 10:30 AM at Skyline Vista, Wakad.\n\nYou\'ll receive a confirmation on WhatsApp. Our consultant Rahul will meet you there. Anything else you\'d like to know?' },
    ],
  },
  clinic: {
    label: 'Health Clinic',
    icon: Stethoscope,
    color: '#10b981',
    botName: 'Anika',
    botRole: 'Appointment Setter · HealthFirst',
    messages: [
      { role: 'user', text: 'Hello, I need to book a blood test' },
      { role: 'ai', text: 'Hi! 👋 Welcome to HealthFirst Diagnostics. I\'m Anika.\n\nWe offer a range of blood tests. Are you looking for a specific test (e.g. CBC, Diabetes panel, Thyroid) or a full body checkup package?' },
      { role: 'user', text: 'Full body checkup. What\'s the price?' },
      { role: 'ai', text: 'Great choice! Our Full Body Checkup includes 72 tests:\n\n🔬 Basic Plan: ₹999 (40 tests)\n🔬 Comprehensive: ₹1,799 (72 tests) — Most Popular\n🔬 Premium: ₹2,999 (100+ tests + doctor consult)\n\nSamples can be collected at home (free). Which plan suits you?' },
      { role: 'user', text: 'Comprehensive please. Home collection tomorrow morning.' },
      { role: 'ai', text: 'Booked! ✅ Home collection tomorrow between 7–9 AM.\n\nPlease share your address and we\'ll confirm the exact time. Payment: ₹1,799 (pay after collection). Reports ready in 24 hours!' },
    ],
  },
}

export default function DemoSection() {
  const [active, setActive] = useState('realestate')
  const demo = DEMOS[active]
  const Icon = demo.icon

  return (
    <section className="demo-section section" id="demo">
      <div className="orb demo-orb" />
      <div className="container">
        <div className="section-header">
          <div className="label">
            <Play size={12} />
            Live Demo
          </div>
          <h2 className="section-title">
            See It in Action —
            <br />
            <span className="gradient-text">Real Conversations, Real Results</span>
          </h2>
          <p className="section-subtitle">
            These are actual conversations your AI Employee would have.
            Every response is instant, contextual, and drives toward a booking.
          </p>
        </div>

        <div className="demo-tabs">
          {Object.entries(DEMOS).map(([key, d]) => {
            const TabIcon = d.icon
            return (
              <button
                key={key}
                className={`demo-tab ${active === key ? 'active' : ''}`}
                onClick={() => setActive(key)}
                style={{ '--tab-color': d.color }}
              >
                <TabIcon size={16} />
                {d.label}
              </button>
            )
          })}
        </div>

        <div className="demo-content">
          <div className="demo-chat-container">
            <div className="demo-chat-header" style={{ borderColor: `${demo.color}30` }}>
              <div className="demo-avatar" style={{ background: `${demo.color}20`, border: `1px solid ${demo.color}40` }}>
                <span style={{ color: demo.color, fontSize: '20px', fontWeight: 800 }}>
                  {demo.botName[0]}
                </span>
              </div>
              <div>
                <div className="demo-bot-name">{demo.botName}</div>
                <div className="demo-bot-role">{demo.botRole}</div>
              </div>
              <div className="demo-live-badge">
                <div className="live-dot" />
                AI is Live
              </div>
            </div>

            <div className="demo-messages">
              {demo.messages.map((msg, i) => (
                <div
                  key={`${active}-${i}`}
                  className={`demo-msg ${msg.role}`}
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div className={`demo-bubble ${msg.role}`} style={msg.role === 'ai' ? { borderColor: `${demo.color}20` } : {}}>
                    {msg.text.split('\n').map((line, j) => (
                      <span key={j}>{line}{j < msg.text.split('\n').length - 1 && <br />}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="demo-info">
            <div className="demo-stat-card">
              <div className="demo-stat-num gradient-text">3.2s</div>
              <div className="demo-stat-label">Average response time</div>
            </div>
            <div className="demo-stat-card">
              <div className="demo-stat-num gradient-text">100%</div>
              <div className="demo-stat-label">Leads responded to</div>
            </div>
            <div className="demo-stat-card">
              <div className="demo-stat-num gradient-text">5 turns</div>
              <div className="demo-stat-label">Average to booking</div>
            </div>

            <div className="demo-cta-card card">
              <MessageCircle size={28} className="demo-cta-icon" />
              <h3>Try It Yourself</h3>
              <p>WhatsApp our demo bot right now and experience it firsthand.</p>
              <a
                href="https://wa.me/919340164313?text=Hi%2C%20I%20want%20to%20see%20a%20demo"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <MessageCircle size={16} />
                WhatsApp Demo Now
              </a>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
