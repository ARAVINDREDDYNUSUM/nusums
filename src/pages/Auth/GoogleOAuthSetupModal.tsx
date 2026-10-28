import React from 'react';
import { X, ExternalLink, ShieldAlert, Key } from 'lucide-react';

interface GoogleOAuthSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GoogleOAuthSetupModal: React.FC<GoogleOAuthSetupModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="auth-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="oauth-modal-title"
    >
      <div
        className="auth-modal-card"
        style={{ maxWidth: 580, maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="auth-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '8px',
                background: 'rgba(32, 111, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#206FFF',
              }}
            >
              <Key size={18} />
            </div>
            <div>
              <h2 id="oauth-modal-title" style={{ fontSize: '1.05rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
                Google OAuth Setup Required
              </h2>
              <span style={{ fontSize: '0.78rem', color: '#64748B' }}>
                Real Supabase Auth Integration Guide
              </span>
            </div>
          </div>

          <button
            type="button"
            className="auth-modal-close"
            onClick={onClose}
            aria-label="Close setup modal"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '8px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              fontSize: '0.84rem',
              color: '#334155',
              lineHeight: 1.5,
            }}
          >
            Nusums is wired to <strong>Supabase Auth</strong> for real Google OAuth 2.0 flow. To prevent simulated states, Google sign-in requires connecting your live Supabase project and Google Cloud credentials:
          </div>

          {/* Step 1 */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: '#206FFF',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              1
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#12172A', marginBottom: 4 }}>
                Set Frontend Environment Variables
              </div>
              <p style={{ fontSize: '0.8rem', color: '#64748B', margin: '0 0 8px 0', lineHeight: 1.45 }}>
                Create or edit <code>.env</code> in the project root with your public Supabase keys (never commit service role keys or client secrets):
              </p>
              <div
                style={{
                  background: '#12172A',
                  color: '#e2e8f0',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  fontSize: '0.78rem',
                  lineHeight: 1.6,
                }}
              >
                <div>VITE_SUPABASE_URL=https://&lt;your-project&gt;.supabase.co</div>
                <div>VITE_SUPABASE_ANON_KEY=&lt;your-anon-public-key&gt;</div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: '#206FFF',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              2
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#12172A', marginBottom: 4 }}>
                Configure Google Cloud OAuth 2.0 Client
              </div>
              <p style={{ fontSize: '0.8rem', color: '#64748B', margin: '0 0 6px 0', lineHeight: 1.45 }}>
                In Google Cloud Console under <strong>APIs & Services &gt; Credentials</strong>:
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.79rem', color: '#475569', lineHeight: 1.6 }}>
                <li>Application type: <strong>Web application</strong></li>
                <li>Authorized JavaScript origins: <code>http://localhost:5173</code></li>
                <li>
                  Authorized redirect URI:{' '}
                  <code style={{ background: '#f1f5f9', padding: '2px 4px', borderRadius: 4 }}>
                    https://&lt;your-project&gt;.supabase.co/auth/v1/callback
                  </code>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: '#206FFF',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              3
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#12172A', marginBottom: 4 }}>
                Enable Google in Supabase Dashboard
              </div>
              <p style={{ fontSize: '0.8rem', color: '#64748B', margin: '0 0 6px 0', lineHeight: 1.45 }}>
                In your Supabase project under <strong>Authentication &gt; Providers &gt; Google</strong>:
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.79rem', color: '#475569', lineHeight: 1.6 }}>
                <li>Toggle <strong>Enable Google provider</strong></li>
                <li>Paste your Google <strong>Client ID</strong> and <strong>Client Secret</strong></li>
                <li>Save changes</li>
              </ul>
            </div>
          </div>

          <div
            style={{
              padding: '10px 14px',
              borderRadius: '6px',
              background: '#fef3c7',
              border: '1px solid #fde68a',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
              fontSize: '0.78rem',
              color: '#92400e',
            }}
          >
            <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              <strong>Security Protocol:</strong> Client secrets and service keys are held strictly by Supabase backend authentication servers and are never bundled into client browser code.
            </span>
          </div>
        </div>

        <div className="auth-modal-footer" style={{ padding: '14px 24px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onClose}
          >
            Close Guide
          </button>
          <a
            href="https://supabase.com/docs/guides/auth/social-login/auth-google"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <span>Supabase Google Docs</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default GoogleOAuthSetupModal;
