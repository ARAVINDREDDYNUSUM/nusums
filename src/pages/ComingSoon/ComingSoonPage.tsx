import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, Sparkles, Globe2 } from 'lucide-react';
import Logo from '../../components/Logo';
import './ComingSoon.css';

interface ComingSoonPageProps {
  onNavigate: (path: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Workspace Coming Soon | Nusums';
    return () => {
      document.title = 'Nusums — Autonomous AI Telecalling';
    };
  }, []);

  const handleBackToWebsite = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('#/');
  };

  return (
    <div className="coming-soon-page">
      {/* Top Navigation Bar */}
      <header className="coming-soon__header">
        <a
          href="#/"
          onClick={handleBackToWebsite}
          aria-label="Nusums Home"
        >
          <Logo variant="light" size="md" />
        </a>

        <a
          href="#/"
          className="coming-soon__back-link"
          onClick={handleBackToWebsite}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to website</span>
        </a>
      </header>

      {/* Main Focus Area */}
      <main className="coming-soon__main">
        <div className="coming-soon__card">
          <div className="coming-soon__badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Platform Access</span>
          </div>

          <h1 className="coming-soon__title">Your workspace is coming soon</h1>

          <p className="coming-soon__desc">
            We’re preparing the Nusums platform. Check back soon.
          </p>

          <p className="coming-soon__note">
            We are currently onboarding enterprise telecalling partners and fine-tuning multi-lingual voice synthesis models across 7 Indian regional languages.
          </p>

          {/* Restrained capability indicators */}
          <div className="coming-soon__highlights" aria-label="Platform capabilities">
            <div className="coming-soon__highlight-pill">
              <Globe2 size={13} aria-hidden="true" />
              <span>7 Indian Languages</span>
            </div>
            <div className="coming-soon__highlight-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>Sub-Second Latency</span>
            </div>
            <div className="coming-soon__highlight-pill">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>TRAI & DND Compliant</span>
            </div>
          </div>

          <a
            href="#/"
            className="coming-soon__action"
            onClick={handleBackToWebsite}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to website</span>
          </a>
        </div>
      </main>

      {/* Grounding Footer */}
      <footer className="coming-soon__footer">
        <span>© {CURRENT_YEAR} Nusums Technologies. All rights reserved.</span>
        <span>Enterprise Voice Infrastructure & Data Isolation</span>
      </footer>
    </div>
  );
};

export default ComingSoonPage;
