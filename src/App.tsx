import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import LanguageCarousel from './sections/LanguageCarousel';
import Introduction from './sections/Introduction';
import Solutions from './sections/Solutions';
import UseCases from './sections/UseCases';
import BeforeAfter from './sections/BeforeAfter';
import AIAgents from './sections/AIAgents';
import WhyUsAndApproach from './sections/WhyUs';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Auth & Dashboard Providers
import { AuthProvider, useAuth } from './context/AuthContext';
import { DashboardProvider } from './context/DashboardContext';
import { BillingProvider } from './context/BillingContext';

// Pages
import ComingSoonPage from './pages/ComingSoon/ComingSoonPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import OnboardingPage from './pages/Onboarding/OnboardingPage';
import DashboardLayout from './pages/Dashboard/DashboardLayout';

// Lazy-loaded Admin Layout to split code and prevent bundling into public landing page assets
const AdminLayout = React.lazy(() => import('./pages/Admin/AdminLayout'));

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentHash, setCurrentHash] = useState<string>(() => window.location.hash || '');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (newHash: string) => {
    window.location.hash = newHash;
    setCurrentHash(newHash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route: Internal Admin Panel (Prototype for local staff development; unlinked from public navigation)
  if (currentHash.startsWith('#/admin')) {
    // In production deployments (e.g. Hostinger landing page), admin is blocked unless explicitly enabled
    const isAdminAllowed = import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN === 'true';
    if (!isAdminAllowed) {
      window.location.hash = '#/';
      return null;
    }
    const parts = currentHash.split('/');
    const section = parts[2] || 'overview';
    return (
      <React.Suspense fallback={<div style={{ minHeight: '100vh', background: '#0b0f19' }} />}>
        <AdminLayout initialSection={section} onNavigate={navigate} />
      </React.Suspense>
    );
  }

  // Route: Login Page
  if (currentHash === '#/login') {
    return <LoginPage onNavigate={navigate} />;
  }

  // Route: Dedicated Coming Soon Page
  if (currentHash === '#/coming-soon') {
    return <ComingSoonPage onNavigate={navigate} />;
  }

  // Route: Register / Account Creation Page
  if (currentHash === '#/register') {
    return <RegisterPage onNavigate={navigate} />;
  }

  // Route: Workspace Setup / Onboarding
  if (currentHash === '#/onboarding') {
    return <OnboardingPage onNavigate={navigate} />;
  }

  // Route: Authenticated Dashboard (e.g. #/dashboard, #/dashboard/callers, etc.)
  if (currentHash.startsWith('#/dashboard')) {
    if (!isAuthenticated) {
      return <LoginPage onNavigate={navigate} />;
    }
    const parts = currentHash.split('/');
    const section = parts[2] || 'overview';
    return <DashboardLayout initialSection={section} onNavigate={navigate} />;
  }

  // Default: Full Landing Page (100% intact with Hero and all sections)
  return (
    <>
      <a href="#hero" className="skip-to-content">Skip to main content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {/* HERO MUST REMAIN 100% UNCHANGED */}
        <Hero />

        {/* Indian Languages Carousel — Regional Telecalling Intelligence */}
        <LanguageCarousel />

        {/* 1. Introduce Nusums AI Telecalling Product & How It Works */}
        <Introduction />

        {/* 2. Demonstrate a Sample AI Call & Its Call Summary */}
        <Solutions />

        {/* 4. Present Relevant Telecalling Use Cases */}
        <UseCases />

        {/* 5. Show How Teams Review Calling Activity & Outcomes */}
        <BeforeAfter />

        {/* 6. Explain Human Oversight and Handoff */}
        <AIAgents />

        {/* 7A. Telecalling Rollout Methodology & Pilot Model */}
        <WhyUsAndApproach />

        {/* 7B. Telecalling Engagement & Pricing Tiers */}
        <Pricing />

        {/* 7C. Telecalling FAQs */}
        <FAQ />

        {/* 7C. Final Contact or Early-Access Action */}
        <Contact />
      </main>
      <Footer />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DashboardProvider>
        <BillingProvider>
          <AppContent />
        </BillingProvider>
      </DashboardProvider>
    </AuthProvider>
  );
};

export default App;
