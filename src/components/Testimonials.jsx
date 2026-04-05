import './Testimonials.css'

const REVIEWS = [
  {
    text: 'NeetAI set us up in literally 2 days. Arya now handles all property enquiries — we went from missing 60% of leads to converting 40% into site visits. Best ₹9,999 we ever spent.',
    name: 'Rahul Mehta',
    role: 'Director, Skyline Homes, Pune',
    avatar: 'RM',
    color: '#38bdf8',
    result: '3x more site visits',
  },
  {
    text: 'Our receptionist was drowning in appointment calls. After Priya, our booking volume doubled and no-shows dropped to almost zero. I wish I had done this 2 years ago.',
    name: 'Dr. Priya Sharma',
    role: 'Founder, Sharma Wellness Clinic, Bangalore',
    avatar: 'PS',
    color: '#34d399',
    result: '80% fewer no-shows',
  },
  {
    text: 'We tried other AI chatbots before but they were too generic. NeetAI actually trained Arya on our specific courses and pricing. It feels like a real counsellor answering students.',
    name: 'Amit Joshi',
    role: 'Founder, NextStep Academy, Indore',
    avatar: 'AJ',
    color: '#818cf8',
    result: '5x more demo bookings',
  },
  {
    text: 'Dev (the follow-up bot) recovered ₹2.4L in orders in the first month alone by sending smart cart recovery messages. The ROI paid for the whole year in 30 days.',
    name: 'Neha Kapoor',
    role: 'Owner, Kapoor Fashions Online',
    avatar: 'NK',
    color: '#f59e0b',
    result: '₹2.4L recovered in 30 days',
  },
  {
    text: 'We handle 200+ WhatsApp enquiries daily. Before NeetAI our team of 3 was overwhelmed. Now Rohan handles 90% of FAQs and only the serious queries reach us. Game-changer.',
    name: 'Sanjay Patel',
    role: 'Ops Head, QuickBuy Electronics, Mumbai',
    avatar: 'SP',
    color: '#f472b6',
    result: '90% of queries auto-resolved',
  },
  {
    text: 'Setup took under 48 hours. The NeetAI team customized everything — Arya knows our inventory, our pricing, even handles Hindi conversations. Our agents are now free for high-intent buyers only.',
    name: 'Vikram Gupta',
    role: 'MD, PropFinder Realty, Delhi',
    avatar: 'VG',
    color: '#38bdf8',
    result: 'Agents focus only on hot leads',
  },
]

export default function Testimonials() {
  return (
    <section className="testi-section section" id="testimonials">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-label">⭐ Results</div>
          <h2 className="section-heading">
            Real Results from Real Businesses
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            500+ Indian businesses are already growing faster with NeetAI. Here's what they say.
          </p>
        </div>

        <div className="testi-grid">
          {REVIEWS.map((r, i) => (
            <div key={i} className="testi-card card" style={{ '--c': r.color }}>
              <div className="testi-top">
                <div className="testi-avatar" style={{ background: r.color + '22', color: r.color, border: `1px solid ${r.color}44` }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="testi-name">{r.name}</div>
                  <div className="testi-role">{r.role}</div>
                </div>
              </div>
              <p className="testi-text">"{r.text}"</p>
              <div className="testi-result" style={{ background: r.color + '14', color: r.color }}>
                📈 {r.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
