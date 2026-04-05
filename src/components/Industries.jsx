import './Industries.css'

const INDUSTRIES = [
  {
    name: 'Real Estate',
    emoji: '🏠',
    problem: 'Leads on WhatsApp at 11 PM go unanswered',
    solution: 'Arya qualifies and books site visits 24/7',
    result: '3x increase in site visit bookings',
    color: '#38bdf8',
    chatLines: [
      { r: 'user', t: 'Hi, I need a 2BHK in Baner under ₹85L' },
      { r: 'bot', t: 'Perfect! Skyline Heights in Baner — 2BHK ₹82L, Dec 2025. Want a site visit Sunday?' },
      { r: 'user', t: 'Yes! Morning slot please.' },
      { r: 'bot', t: '✅ Booked! Sunday 10:30 AM, Skyline Heights, Baner. Confirmation sent!' },
    ],
  },
  {
    name: 'Clinics',
    emoji: '🏥',
    problem: 'Receptionist can\'t handle 100+ appointment calls per day',
    solution: 'Priya books & confirms appointments on WhatsApp',
    result: '80% reduction in no-shows',
    color: '#34d399',
    chatLines: [
      { r: 'user', t: 'I need an appointment with Dr. Kumar for knee pain' },
      { r: 'bot', t: 'Dr. Kumar is available Thursday 4 PM or Friday 11 AM. Which works for you?' },
      { r: 'user', t: 'Thursday 4 PM' },
      { r: 'bot', t: '✅ Appointment confirmed with Dr. Kumar, Thursday 4 PM. Reminder will be sent 2 hours before!' },
    ],
  },
  {
    name: 'EdTech & Coaching',
    emoji: '🎓',
    problem: 'Counsellors spend 80% of time on enquiry calls',
    solution: 'Arya qualifies leads and books demo classes automatically',
    result: '5x more demo class bookings',
    color: '#818cf8',
    chatLines: [
      { r: 'user', t: 'Is your UPSC batch still open?' },
      { r: 'bot', t: 'Yes! UPSC 2026 batch starts April 15. Limited seats. Shall I book a free demo class for you?' },
      { r: 'user', t: 'Yes please' },
      { r: 'bot', t: '✅ Free demo class booked for Saturday 10 AM! You\'ll get a Zoom link shortly.' },
    ],
  },
  {
    name: 'E-commerce',
    emoji: '🛍️',
    problem: 'Customers abandon cart and never come back',
    solution: 'Dev sends smart follow-ups with discount nudges',
    result: '40% of abandoned carts recovered',
    color: '#f59e0b',
    chatLines: [
      { r: 'bot', t: 'Hi Priya! 👋 You left something in your cart — the Blue Silk Saree (₹2,499). Want to complete your order?' },
      { r: 'user', t: 'Is there any discount?' },
      { r: 'bot', t: 'Just for you — use code PRIYA10 for 10% off! Offer valid for 2 hours only 🎁' },
      { r: 'user', t: 'Done! Placed the order.' },
    ],
  },
]

export default function Industries() {
  return (
    <section className="ind-section section" id="industries">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label">🏭 Industries</div>
          <h2 className="section-heading">Built for Every Indian Business</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Pre-trained for the most common Indian SMB sectors — ready to deploy with minimal setup.
          </p>
        </div>

        <div className="ind-grid">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="ind-card card" style={{ '--c': ind.color }}>
              <div className="ind-head">
                <span className="ind-emoji">{ind.emoji}</span>
                <div className="ind-name" style={{ color: ind.color }}>{ind.name}</div>
              </div>
              <div className="ind-problem">
                <span className="ind-problem-label">❌ Problem</span>
                {ind.problem}
              </div>
              <div className="ind-solution">
                <span className="ind-solution-label">✅ Solution</span>
                {ind.solution}
              </div>

              <div className="ind-chat">
                {ind.chatLines.map((c, i) => (
                  <div key={i} className={`ind-bubble ${c.r}`}>{c.t}</div>
                ))}
              </div>

              <div className="ind-result" style={{ borderColor: ind.color, background: `${ind.color}12` }}>
                <span style={{ color: ind.color }}>📈</span>
                <strong style={{ color: ind.color }}>{ind.result}</strong>
              </div>

              <a href="#hire" className="btn ind-hire-btn" style={{ background: ind.color, color: '#000' }}>
                Get {ind.name} AI Employee →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
