import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, ShieldCheck, PhoneCall, Zap, ArrowLeft, AlertCircle } from 'lucide-react';
import Logo from '../../components/Logo';
import ForgotPasswordModal from './ForgotPasswordModal';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

interface LoginPageProps {
  onNavigate: (path: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter both your work email and password.');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      onNavigate('#/dashboard');
    } else {
      setErrorMessage(result.error || 'Authentication failed. Please verify your credentials.');
    }
  };

  const handleQuickDemo = async () => {
    setErrorMessage('');
    setEmail('demo@nusums.ai');
    setPassword('nusums123');
    setLoading(true);
    const result = await login('demo@nusums.ai', 'nusums123');
    setLoading(false);
    if (result.success) {
      onNavigate('#/dashboard');
    } else {
      setErrorMessage(result.error || 'Quick demo login failed.');
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage('');
    setGoogleLoading(true);
    const result = await loginWithGoogle();
    setGoogleLoading(false);

    if (result.configMissing) {
      setErrorMessage('Google OAuth is not configured. Supabase authentication setup is required.');
    } else if (!result.success) {
      setErrorMessage(result.error || 'Failed to authenticate with Google.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side: Brand & Product Story */}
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
              AI Telecalling Platform
            </div>
            <h2 className="auth-hero-title">
              Autonomous calling in 7 Indian languages.
            </h2>
            <p className="auth-hero-desc">
              Sign in to manage your AI callers, schedule targeted outbound campaigns, and review speech transcripts with sub-second response latency.
            </p>

            <div className="auth-hero-features">
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <PhoneCall size={12} />
                </div>
                <span>Sub-60s callback velocity for inbound marketing inquiries</span>
              </div>
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <Zap size={12} />
                </div>
                <span>Natural conversational turns with zero awkward robotic pauses</span>
              </div>
              <div className="auth-hero-feature-item">
                <div className="auth-hero-feature-icon">
                  <ShieldCheck size={12} />
                </div>
                <span>TRAI & DND compliant telecalling infrastructure with human handoff</span>
              </div>
            </div>
          </div>

          <div className="auth-hero-footer">
            <span>© {CURRENT_YEAR} Nusums Technologies</span>
            <span>Enterprise Security & Data Isolation</span>
          </div>
        </div>

        {/* Right Side: Sign-in Form */}
        <div className="auth-form-pane">
          <div className="auth-form-card">
            <div className="auth-header">
              <h1>Welcome back</h1>
              <p>
                Sign in to your Nusums workspace. New to Nusums?{' '}
                <a
                  href="#/register"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/register');
                  }}
                >
                  Create an account
                </a>
              </p>
            </div>

            {errorMessage && (
              <div className="auth-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Google Sign-in Button */}
            <button
              type="button"
              className="auth-google-btn"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              aria-label="Continue with Google"
            >
              <svg className="auth-google-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>

            <div className="auth-divider">or continue with work email</div>

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              <div className="auth-field">
                <label className="auth-label" htmlFor="login-email">
                  Work Email
                </label>
                <div className="auth-input-wrapper">
                  <input
                    id="login-email"
                    type="email"
                    className="auth-input"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="auth-field">
                <div className="auth-label-row">
                  <label className="auth-label" htmlFor="login-password">
                    Password
                  </label>
                  <button
                    type="button"
                    className="auth-forgot-link"
                    onClick={() => setForgotModalOpen(true)}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="auth-input-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="auth-input auth-input--has-icon"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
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
              </div>

              <button
                type="submit"
                className="btn btn--primary auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Authenticating...' : 'Sign In'}
                {!loading && <ArrowRight size={16} />}
              </button>

              <button
                type="button"
                className="btn btn--secondary auth-submit-btn"
                style={{ marginTop: '0.75rem', width: '100%', justifyContent: 'center' }}
                onClick={handleQuickDemo}
                disabled={loading}
              >
                ⚡ Instant Demo Login
              </button>
            </form>
          </div>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        defaultEmail={email}
      />
    </div>
  );
};

export default LoginPage;
