import { Zap, MessageCircle, Mail, X, Share2, Globe, ArrowRight } from 'lucide-react'
import './Footer.css'

const LINKS = {
  'Product': ['AI Employees', 'How It Works', 'Pricing', 'Demo', 'Integrations'],
  'Industries': ['Real Estate', 'Clinics & Hospitals', 'EdTech', 'E-commerce', 'Consulting'],
  'Company': ['About Us', 'Blog', 'Careers', 'Privacy Policy', 'Terms of Service'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta-band">
        <div className="container footer-cta-inner">
          <div>
            <h2 className="footer-cta-title">
              Ready to Hire Your First <span className="gradient-text">AI Employee?</span>
            </h2>
            <p className="footer-cta-sub">
              Live in 48 hours. No technical setup. First month backed by our guarantee.
            </p>
          </div>
          <div className="footer-cta-btns">
            <a href="#hire" className="btn btn-primary btn-lg">
              <MessageCircle size={18} />
              Hire AI Employee Now
            </a>
            <a href="#pricing" className="btn btn-secondary btn-lg">
              View Pricing <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-body">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800 }}>
                <div className="logo-icon" style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  <Zap size={16} />
                </div>
                NeetAI
              </a>
              <p className="footer-tagline">
                AI Employees for Indian SMBs. WhatsApp-first, setup in 48 hours, backed by results.
              </p>
              <div className="footer-contact">
                <a href="mailto:hello@neetai.in" className="contact-link">
                  <Mail size={14} />
                  hello@neetai.in
                </a>
                <a href="https://wa.me/919340164313" className="contact-link">
                  <MessageCircle size={14} />
                  WhatsApp Us
                </a>
              </div>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="X (Twitter)"><X size={16} /></a>
                <a href="#" className="social-link" aria-label="LinkedIn"><Share2 size={16} /></a>
                <a href="#" className="social-link" aria-label="Website"><Globe size={16} /></a>
              </div>
            </div>

            {Object.entries(LINKS).map(([cat, items]) => (
              <div key={cat} className="footer-col">
                <div className="footer-col-title">{cat}</div>
                <ul className="footer-col-links">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className="footer-link">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <p>© 2025 NeetAI. All rights reserved. Built in India 🇮🇳</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
