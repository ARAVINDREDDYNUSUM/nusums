import React from 'react';
import Logo from '../components/Logo';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const Footer: React.FC = () => {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" id="footer" role="contentinfo">
      <div className="container">
        {/* 1. Aligned groups of footer links near the top (no duplicate logo) */}
        <div className="footer__grid">
          {/* Solutions Column */}
          <div className="footer__col">
            <div className="footer__col-label">Telecalling Solutions</div>
            <ul className="footer__links">
              {[
                { label: 'Speed-to-Lead Follow-Up', href: '#solutions' },
                { label: 'Appointment Reminders', href: '#solutions' },
                { label: 'Enquiry Qualification', href: '#solutions' },
                { label: 'Service & Status Updates', href: '#solutions' },
                { label: 'Custom Call Scenarios', href: '#solutions' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Capabilities */}
          <div className="footer__col">
            <div className="footer__col-label">Platform</div>
            <ul className="footer__links">
              <li>
                <a href="#languages" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#languages'); }}>
                  Indic Language Support
                </a>
              </li>
              <li>
                <a href="#call-demo" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#call-demo'); }}>
                  Sample Call Demonstration
                </a>
              </li>
              <li>
                <a href="#use-cases" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#use-cases'); }}>
                  Industry Telecalling Cases
                </a>
              </li>
              <li>
                <a href="#activity" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#activity'); }}>
                  Activity Review &amp; CRM Sync
                </a>
              </li>
              <li>
                <a href="#oversight" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#oversight'); }}>
                  Human Oversight &amp; Handoff
                </a>
              </li>
            </ul>
          </div>

          {/* Methodology & FAQ */}
          <div className="footer__col">
            <div className="footer__col-label">Methodology</div>
            <ul className="footer__links">
              <li>
                <a href="#how-it-works" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#how-it-works'); }}>
                  Four-Step Call Architecture
                </a>
              </li>
              <li>
                <a href="#approach" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#approach'); }}>
                  Pilot Rollout Methodology
                </a>
              </li>
              <li>
                <a href="#faq" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#faq'); }}>
                  Telecalling FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="footer__link" onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}>
                  Deployment Guardrails
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Pilot Access */}
          <div className="footer__col">
            <div className="footer__col-label">Access &amp; Contact</div>
            <ul className="footer__links">
              <li>
                <a
                  href="#contact"
                  className="footer__cta-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('#contact');
                  }}
                >
                  Request Telecalling Pilot →
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                  aria-label="Nusums on LinkedIn"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
            <p className="footer__summary-text">
              Nusums builds voice AI telecalling software for qualified outreach, appointment coordination, and automated CRM disposition logging.
            </p>
          </div>
        </div>

        {/* 2. Thin divider beneath aligned link groups */}
        <div className="footer__divider" role="separator" />

        {/* 3. Compact copyright & confirmed legal row below divider */}
        <div className="footer__meta-row">
          <div className="footer__legal-group">
            <span className="footer__copyright">
              © {CURRENT_YEAR} Nusums. All rights reserved.
            </span>
            <span className="footer__legal-sep" aria-hidden="true">·</span>
            <a
              href="#privacy"
              className="footer__legal-link"
              onClick={(e) => { e.preventDefault(); }}
            >
              Privacy Policy
            </a>
            <span className="footer__legal-sep" aria-hidden="true">·</span>
            <a
              href="#terms"
              className="footer__legal-link"
              onClick={(e) => { e.preventDefault(); }}
            >
              Terms of Service
            </a>
          </div>

          <div className="footer__partner-group">
            <span className="footer__tagline">
              Enterprise Voice Telecalling Infrastructure
            </span>
          </div>
        </div>
      </div>

      {/* 4. Oversized Nusums logo lockup at the very bottom as a subtle, low-contrast brand signature */}
      <div className="footer__signature-section" aria-hidden="true">
        <Logo variant="dark" size="signature" className="footer__oversized-logo" />
      </div>
    </footer>
  );
};

export default Footer;
