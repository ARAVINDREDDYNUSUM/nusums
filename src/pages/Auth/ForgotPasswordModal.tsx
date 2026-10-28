import React, { useState } from 'react';
import { X, Mail, CheckCircle2, ArrowRight } from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultEmail?: string;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ isOpen, onClose, defaultEmail = '' }) => {
  const [email, setEmail] = useState(defaultEmail);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid work email address.');
      return;
    }

    setLoading(true);
    // Simulated token dispatch
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="forgot-pw-title">
      <div className="auth-modal-content">
        <button className="auth-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'inline-flex', padding: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', borderRadius: '50%', marginBottom: 16 }}>
              <Mail size={24} />
            </div>
            <h2 id="forgot-pw-title" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#12172A', marginBottom: 8 }}>
              Reset your password
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.5, marginBottom: 20 }}>
              Enter the work email associated with your Nusums workspace and we’ll send you a secure verification link to choose a new password.
            </p>

            {error && (
              <div className="auth-error-alert" style={{ marginBottom: 16 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label className="auth-label" htmlFor="forgot-email">Work Email</label>
                <input
                  id="forgot-email"
                  type="email"
                  className="auth-input"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="btn btn--primary auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending link...' : 'Send reset instructions'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <div style={{ display: 'inline-flex', padding: 14, background: '#dcfce7', color: '#15803d', borderRadius: '50%', marginBottom: 16 }}>
              <CheckCircle2 size={32} />
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#12172A', marginBottom: 8 }}>
              Check your inbox
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.5, marginBottom: 24 }}>
              If an account exists for <strong>{email}</strong>, we have dispatched instructions with a secure link to reset your credentials. The link will remain valid for 15 minutes.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleReset}
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
