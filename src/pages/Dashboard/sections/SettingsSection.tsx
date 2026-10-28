import React, { useState } from 'react';
import { Shield, Building2, Users, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import type { IndianLanguage } from '../../../types/dashboard';

const LANGUAGES: IndianLanguage[] = [
  'Hindi',
  'Telugu',
  'Tamil',
  'Kannada',
  'Malayalam',
  'Marathi',
  'Indian English',
];

const SettingsSection: React.FC = () => {
  const { user, workspace, updateWorkspace } = useAuth();
  const [workspaceName, setWorkspaceName] = useState(workspace?.name || 'Nusums Telecalling');
  const [primaryLang, setPrimaryLang] = useState<IndianLanguage>((workspace?.primaryLanguage as IndianLanguage) || 'Hindi');
  const [inviteEmail, setInviteEmail] = useState('');
  const [teamMembers, setTeamMembers] = useState([
    { name: user?.name || 'Administrator', email: user?.email || 'admin@company.com', role: 'Owner' },
  ]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateWorkspace({
      name: workspaceName,
      primaryLanguage: primaryLang,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setTeamMembers((prev) => [
      ...prev,
      {
        name: inviteEmail.split('@')[0],
        email: inviteEmail.trim(),
        role: 'Telecalling Specialist',
      },
    ]);
    setInviteEmail('');
  };

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Workspace Settings</h1>
          <p className="dash-page-sub">
            Manage organization profile, team members, telephony trunking, and API security.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {/* Workspace Profile Card */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Building2 size={18} color="#206FFF" />
              <div className="dash-card-title">Organization Profile</div>
            </div>
          </div>
          <div style={{ padding: 24 }}>
            <form onSubmit={handleSaveProfile} className="auth-form">
              <div className="auth-field">
                <label className="auth-label" htmlFor="settings-ws-name">Workspace Name</label>
                <input
                  id="settings-ws-name"
                  type="text"
                  className="auth-input"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="settings-lang">Default Regional Language</label>
                <select
                  id="settings-lang"
                  className="onboarding-select"
                  value={primaryLang}
                  onChange={(e) => setPrimaryLang(e.target.value as IndianLanguage)}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div className="auth-field">
                <label className="auth-label">Owner Account</label>
                <input
                  type="text"
                  className="auth-input"
                  value={`${user?.name} (${user?.email})`}
                  disabled
                  style={{ background: '#f8fafc', color: '#64748B' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                {savedSuccess ? (
                  <span style={{ fontSize: '0.8rem', color: '#15803d', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <CheckCircle2 size={14} /> Changes saved
                  </span>
                ) : <span />}
                <button type="submit" className="btn btn--primary" style={{ minHeight: 38 }}>
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Team Members */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Users size={18} color="#206FFF" />
              <div className="dash-card-title">Team Access & Roles</div>
            </div>
          </div>
          <div style={{ padding: 24 }}>
            <form onSubmit={handleInvite} style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
              <input
                type="email"
                className="auth-input"
                placeholder="colleague@company.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn--secondary" style={{ flexShrink: 0 }}>
                Invite Teammate
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {teamMembers.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#12172A' }}>{m.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{m.email}</div>
                  </div>
                  <span style={{ fontSize: 11, background: '#e2e8f0', padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security & Authentication Notice */}
        <div className="dash-card" style={{ gridColumn: '1 / -1' }}>
          <div className="dash-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={18} color="#206FFF" />
              <div className="dash-card-title">Data Privacy & Backend Isolation Notice</div>
            </div>
          </div>
          <div style={{ padding: 24, fontSize: '0.85rem', color: '#475569', lineHeight: 1.6 }}>
            <p style={{ margin: 0, marginBottom: 12 }}>
              Nusums operates on a strict <strong>Zero Trust</strong> telecalling policy.
              In production, user authentication uses cryptographic sessions with Row-Level Security (RLS) in PostgreSQL,
              ensuring that each workspace can access only its authorized callers, lead records, and recording streams.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontWeight: 500 }}>
                <CheckCircle2 size={16} /> Never stores passwords in browser storage
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontWeight: 500 }}>
                <CheckCircle2 size={16} /> TRAI National Do-Not-Disturb (DND) registry integration
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontWeight: 500 }}>
                <CheckCircle2 size={16} /> End-to-end TLS 1.3 speech pipeline
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsSection;
