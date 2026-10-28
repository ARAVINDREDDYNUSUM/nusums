import React, { useState } from 'react';
import { ArrowRight, Bot, Globe, Shield } from 'lucide-react';
import Logo from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';
import type { IndianLanguage } from '../../types/dashboard';
import './Onboarding.css';

interface OnboardingPageProps {
  onNavigate: (path: string) => void;
}

const LANGUAGES: IndianLanguage[] = [
  'Hindi',
  'Telugu',
  'Tamil',
  'Kannada',
  'Malayalam',
  'Marathi',
  'Indian English',
];

const USE_CASES = [
  { id: 'speed-to-lead', label: 'Speed-to-Lead Follow-Up', desc: 'Call web form leads within 60 seconds' },
  { id: 'appointment', label: 'Appointment Reminders & Confirmation', desc: 'Verbal confirmation and rescheduling' },
  { id: 'qualification', label: 'Inbound Enquiry Qualification', desc: 'Intent screening before human transfer' },
  { id: 'service', label: 'Proactive Delivery & Service Updates', desc: 'Dispatch alerts and logistics notifications' },
];

const OnboardingPage: React.FC<OnboardingPageProps> = ({ onNavigate }) => {
  const { user, completeSetup } = useAuth();
  const [workspaceName, setWorkspaceName] = useState(
    user?.company ? `${user.company} Telecalling` : 'Primary Telecalling Workspace'
  );
  const [primaryLanguage, setPrimaryLanguage] = useState<IndianLanguage>('Hindi');
  const [selectedUseCase, setSelectedUseCase] = useState(USE_CASES[0].label);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await completeSetup(workspaceName, primaryLanguage, selectedUseCase);
    setLoading(false);
    onNavigate('#/dashboard');
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-card">
        <div className="onboarding-header">
          <div className="onboarding-logo-wrap">
            <Logo size="md" />
          </div>
          <div className="onboarding-step-indicator">
            <Bot size={13} />
            Step 1 of 1 — Workspace Setup
          </div>
          <h1 className="onboarding-title">Configure your calling environment</h1>
          <p className="onboarding-sub">
            Customize your primary regional language and default workflow focus. You can adjust these settings or add more callers at any time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="onboarding-field">
            <label className="onboarding-label" htmlFor="ws-name">
              Workspace Name
              <span className="onboarding-label-hint">Visible to your team</span>
            </label>
            <input
              id="ws-name"
              type="text"
              className="onboarding-input"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              required
              placeholder="e.g. Apex Telecalling Operations"
            />
          </div>

          <div className="onboarding-field">
            <label className="onboarding-label">
              Primary Regional Language
              <span className="onboarding-label-hint">Can be switched per caller</span>
            </label>
            <div className="onboarding-language-grid" role="radiogroup" aria-label="Primary regional language">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  role="radio"
                  aria-checked={primaryLanguage === lang}
                  className={`language-chip-btn ${primaryLanguage === lang ? 'active' : ''}`}
                  onClick={() => setPrimaryLanguage(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="onboarding-field">
            <label className="onboarding-label" htmlFor="ws-usecase">
              Primary Telecalling Objective
            </label>
            <select
              id="ws-usecase"
              className="onboarding-select"
              value={selectedUseCase}
              onChange={(e) => setSelectedUseCase(e.target.value)}
            >
              {USE_CASES.map((uc) => (
                <option key={uc.id} value={uc.label}>
                  {uc.label} — {uc.desc}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '0.8rem', color: '#64748B' }}>
            <Globe size={16} color="#206FFF" style={{ flexShrink: 0 }} />
            <span>Default Country Prefix: <strong>+91 (India)</strong>. TRAI DND scrub filter is enabled by default for all promotional outreach.</span>
          </div>

          <button
            type="submit"
            className="btn btn--primary onboarding-btn"
            disabled={loading}
          >
            {loading ? 'Creating Workspace...' : 'Launch Telecalling Dashboard'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Shield size={12} />
          <span>Zero third-party telemetry. End-to-end speech privacy.</span>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
