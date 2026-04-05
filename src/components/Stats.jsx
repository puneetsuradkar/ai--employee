import './Stats.css'

const STATS = [
  { val: '500+', lbl: 'Businesses using NeetAI' },
  { val: '48h', lbl: 'Average go-live time' },
  { val: '3.2s', lbl: 'Avg response time' },
  { val: '94%', lbl: 'Lead capture rate' },
  { val: '₹4,999', lbl: 'Starting per month' },
  { val: '24/7', lbl: 'Always active' },
]

export default function Stats() {
  return (
    <div className="stats-bar">
      <div className="container stats-inner">
        {STATS.map((s, i) => (
          <div key={i} className="stat-item">
            <div className="stat-val">{s.val}</div>
            <div className="stat-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
