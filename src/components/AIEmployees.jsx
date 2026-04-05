import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import './AIEmployees.css'

const TEAM = [
  {
    id: 'arya',
    name: 'Arya',
    title: 'Sales SDR',
    emoji: '💼',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    headline: 'Your 24/7 sales rep who never misses a lead.',
    about: 'Arya qualifies every inbound WhatsApp lead using BANT framework, pitches your product naturally, handles objections, and pushes hot prospects straight to a booking — around the clock.',
    skills: ['Lead qualification (BANT)', 'Product pitch & objection handling', 'Pricing Q&A', 'Hot-lead escalation', 'Daily lead summary to you'],
    bestFor: ['Real Estate', 'SaaS', 'Finance', 'Ed-Tech'],
    stat: { val: '3x', lbl: 'More Bookings' },
  },
  {
    id: 'priya',
    name: 'Priya',
    title: 'Appointment Setter',
    emoji: '📅',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.15)',
    headline: 'Books your calendar while you sleep.',
    about: 'Priya checks live calendar availability, offers slots directly in WhatsApp, confirms bookings, sends reminders, and handles rescheduling — all automatically. Zero no-shows.',
    skills: ['Real-time slot booking', 'Confirmation messages', 'Reminder sequences', 'Rescheduling management', 'Calendar sync'],
    bestFor: ['Clinics', 'Salons', 'Consultants', 'Coaches'],
    stat: { val: '80%', lbl: 'Fewer No-Shows' },
  },
  {
    id: 'rohan',
    name: 'Rohan',
    title: 'Support Agent',
    emoji: '🎧',
    color: '#34d399',
    glow: 'rgba(52,211,153,0.15)',
    headline: 'Resolves 90% of support queries instantly.',
    about: 'Rohan handles your top 50 FAQs instantly via WhatsApp, creates support tickets for complex issues, and escalates to your human team only when truly needed.',
    skills: ['Instant FAQ resolution', 'Order/status tracking', 'Ticket creation', 'Human escalation trigger', 'Sentiment detection'],
    bestFor: ['E-commerce', 'EdTech', 'Hospitals', 'Clinics'],
    stat: { val: '90%', lbl: 'Query Resolution' },
  },
  {
    id: 'dev',
    name: 'Dev',
    title: 'Follow-Up Bot',
    emoji: '🔁',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.15)',
    headline: 'Turns cold leads into booked clients.',
    about: 'Dev runs smart Day 1 / Day 3 / Day 7 follow-up sequences for every lead that didn\'t convert. Custom messages, right timing, human tone — so no lead ever falls through the cracks.',
    skills: ['Automated drip sequences', 'Personalized re-engagement', 'Cold lead reactivation', 'Unsubscribe handling', 'Conversion tracking'],
    bestFor: ['All Industries', 'High-ticket Sales', 'B2B Agencies'],
    stat: { val: '40%', lbl: 'Lead Recovery' },
  },
  {
    id: 'kiran',
    name: 'Kiran',
    title: 'Onboarding Specialist',
    emoji: '🚀',
    color: '#f472b6',
    glow: 'rgba(244,114,182,0.15)',
    headline: 'Onboards new customers smoothly & automatically.',
    about: 'Kiran welcomes new customers, collects required documents or data via WhatsApp, sends welcome kits, and guides them step-by-step through your onboarding process.',
    skills: ['Welcome sequences', 'Document collection', 'Step-by-step guidance', 'Feedback collection', 'Referral asks'],
    bestFor: ['SaaS', 'Fintech', 'Insurance', 'EdTech'],
    stat: { val: '2x', lbl: 'Faster Onboarding' },
  },
]

export default function AIEmployees() {
  const [active, setActive] = useState(0)
  const emp = TEAM[active]

  return (
    <section className="ai-section section" id="employees">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-label">🤖 Your AI Team</div>
          <h2 className="section-heading">
            Meet Your AI Employees
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Not just chatbots. Real AI employees with defined roles, personalities, and specialisations — trained for your business, live on WhatsApp in 48 hours.
          </p>
        </div>

        <div className="ai-tabs">
          {TEAM.map((t, i) => (
            <button
              key={t.id}
              className={`ai-tab ${active === i ? 'active' : ''}`}
              style={{ '--c': t.color, '--g': t.glow }}
              onClick={() => setActive(i)}
              id={`emp-tab-${t.id}`}
            >
              <span className="ai-tab-emoji">{t.emoji}</span>
              <span className="ai-tab-name">{t.name}</span>
              <span className="ai-tab-title">{t.title}</span>
            </button>
          ))}
        </div>

        <div className="ai-detail" style={{ '--c': emp.color, '--g': emp.glow }} key={emp.id}>
          <div className="ai-detail-left">
            <div className="ai-avatar" style={{ background: emp.glow, borderColor: emp.color }}>
              <span className="ai-avatar-emoji">{emp.emoji}</span>
              <div className="ai-avatar-ring" style={{ borderColor: emp.color }} />
            </div>
            <div className="ai-name-block">
              <div className="ai-emp-name" style={{ color: emp.color }}>{emp.name}</div>
              <div className="ai-emp-title">{emp.title}</div>
            </div>
            <h3 className="ai-headline">{emp.headline}</h3>
            <p className="ai-about">{emp.about}</p>
            <div className="ai-emp-stat">
              <div className="ai-stat-val" style={{ color: emp.color }}>{emp.stat.val}</div>
              <div className="ai-stat-lbl">{emp.stat.lbl}</div>
            </div>
            <a href="#hire" className="btn btn-blue ai-hire-btn">
              Hire {emp.name} <ArrowRight size={15} />
            </a>
          </div>

          <div className="ai-detail-right">
            <div className="ai-skills-card">
              <div className="ai-skills-head">What {emp.name} does for you</div>
              {emp.skills.map(s => (
                <div key={s} className="ai-skill">
                  <span className="ai-skill-dot" style={{ background: emp.color }} />
                  {s}
                </div>
              ))}
            </div>
            <div className="ai-industries-card">
              <div className="ai-skills-head">Best for</div>
              <div className="ai-industry-chips">
                {emp.bestFor.map(b => (
                  <span key={b} className="ai-chip" style={{ borderColor: emp.color, color: emp.color, background: emp.glow }}>{b}</span>
                ))}
              </div>
            </div>
            <div className="ai-whatsapp-preview">
              <div className="wa-preview-head">
                <span className="wa-dot" />
                WhatsApp Preview
              </div>
              <div className="wa-preview-msg bot">{emp.emoji} Hi! I'm {emp.name}, your {emp.title}. How can I help you today?</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
