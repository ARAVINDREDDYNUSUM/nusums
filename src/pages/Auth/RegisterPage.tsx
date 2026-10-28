import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check, AlertCircle, Sparkles } from 'lucide-react';
import Logo from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

interface RegisterPageProps {
  onNavigate: (path: string) => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Password validation rules
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumberOrSpecial = /[0-9!@#$%^&*]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasNumberOrSpecial;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!company.trim()) {
      setErrorMessage('Please enter your company or organization name.');
      return;
    }
    if (!email.trim()) {
      setErrorMessage('Please enter your work email.');
      return;
    }
    if (!isPasswordValid) {
      setErrorMessage('Please ensure your password meets all required security criteria.');
      return;
    }

    setLoading(true);
    const result = await register(name, company, email, password);
    setLoading(false);

    if (result.success) {
      onNavigate('#/onboarding');
    } else {
      setErrorMessage(result.error || 'Failed to create account.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side: Brand Story */}
        <div className="auth-hero-pane">
          <div className="auth-hero-top">
            <Logo variant="light" size="md" />
            <a
              href="#/"
              className="auth-back-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/');
              }}
            >
              <ArrowLeft size={14} /> Back to Website
            </a>
          </div>

          <div className="auth-hero-body">
            <div className="auth-hero-badge">
              <span className="pulse-dot" />
              Autonomous Voice Workflows
            </div>
            <h2 className="auth-hero-title">
              Create your voice telecalling workspace.
            </h2>
            <p className="auth-hero-desc">
              Get self-serve access to Nusums AI phone callers. Deploy callers in Hindi, Telugu, Tamil, Marathi, Kannada, Malayalam, and Indian English without complex coding.
            </p>

            <div className="auth-hero-features">
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <Sparkles size={12} />
                </div>
                <span>Intuitive script instructions and objection-handling rules</span>
              </div>
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <Check size={12} />
                </div>
                <span>One-click test calls to your personal phone before going live</span>
              </div>
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <ArrowRight size={12} />
                </div>
                <span>Seamless CSV lead imports and CRM webhook handoffs</span>
              </div>
            </div>
          </div>

          <div className="auth-hero-footer">
            <span>Enterprise-Grade Encryption</span>
            <span>GDPR & DPDP Act Aligned</span>
          </div>
        </div>

        {/* Right Side: Account Creation Form */}
        <div className="auth-form-pane">
          <div className="auth-form-card">
            <div className="auth-header">
              <h1>Create an account</h1>
              <p>
                Start building your telecalling agents. Already have an account?{' '}
                <a
                  href="#/login"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/login');
                  }}
                >
                  Log in
                </a>
              </p>
            </div>

            {errorMessage && (
              <div className="auth-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-name">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  className="auth-input"
                  placeholder="e.g. Vikramaditya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-company">
                  Company / Organization
                </label>
                <input
                  id="reg-company"
                  type="text"
                  className="auth-input"
                  placeholder="e.g. Nexus Healthcare or Apex Logistics"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  autoComplete="organization"
                />
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-email">
                  Work Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className="auth-input"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="reg-password">
                  Create Password
                </label>
                <div className="auth-input-wrapper">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    className="auth-input auth-input--has-icon"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="auth-input-icon-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Live Password Requirements Checklist */}
                <div className="auth-checklist" aria-live="polite">
                  <div className={`auth-check-item ${hasMinLength ? 'valid' : ''}`}>
                    <Check size={14} color={hasMinLength ? '#15803d' : '#94a3b8'} />
                    <span>At least 8 characters long</span>
                  </div>
                  <div className={`auth-check-item ${hasUppercase ? 'valid' : ''}`}>
                    <Check size={14} color={hasUppercase ? '#15803d' : '#94a3b8'} />
                    <span>Includes at least one uppercase letter (A-Z)</span>
                  </div>
                  <div className={`auth-check-item ${hasNumberOrSpecial ? 'valid' : ''}`}>
                    <Check size={14} color={hasNumberOrSpecial ? '#15803d' : '#94a3b8'} />
                    <span>Includes at least one number or special symbol (!@#$)</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn--primary auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Creating Workspace...' : 'Create Account & Continue'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
