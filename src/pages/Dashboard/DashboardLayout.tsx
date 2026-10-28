import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Bot,
  Layers,
  Users,
  PhoneCall,
  Plug,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  Plus,
  LogOut,
  ArrowLeft,
  ChevronDown,
  X,
} from 'lucide-react';
import Logo from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';
import { useDashboard } from '../../context/DashboardContext';
import type { CallRecord } from '../../types/dashboard';

// Sections
import OverviewSection from './sections/OverviewSection';
import AICallersSection from './sections/AICallersSection';
import CampaignsSection from './sections/CampaignsSection';
import LeadsSection from './sections/LeadsSection';
import CallHistorySection from './sections/CallHistorySection';
import IntegrationsSection from './sections/IntegrationsSection';
import PricingSection from './sections/PricingSection';
import SettingsSection from './sections/SettingsSection';

// Modals
import CreateCallerModal from './modals/CreateCallerModal';
import CreateCampaignModal from './modals/CreateCampaignModal';
import AddLeadModal from './modals/AddLeadModal';
import CallTranscriptModal from './modals/CallTranscriptModal';

import './Dashboard.css';

interface DashboardLayoutProps {
  initialSection?: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'callers', label: 'AI Callers', icon: Bot },
  { id: 'campaigns', label: 'Campaigns', icon: Layers },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'history', label: 'Call History', icon: PhoneCall },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'pricing', label: 'Pricing', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ initialSection = 'overview', onNavigate }) => {
  const { user, workspace, logout } = useAuth();
  const { callers, addCaller, addCampaign, addLead, addLeadsBatch } = useDashboard();

  const [activeSection, setActiveSection] = useState<string>(initialSection);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isCollapsed = sidebarCollapsed && !isMobile;

  useEffect(() => {
    if (initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  // Modals state
  const [isCallerModalOpen, setIsCallerModalOpen] = useState(false);
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [selectedTranscriptRecord, setSelectedTranscriptRecord] = useState<CallRecord | null>(null);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileSidebarOpen(false);
    onNavigate(`#/dashboard/${sectionId}`);
  };

  const handleSignOut = () => {
    logout();
    onNavigate('#/');
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection) || NAV_ITEMS[0];

  return (
    <div className="dashboard-shell">
      {/* Sidebar Overlay on Mobile */}
      {mobileSidebarOpen && (
        <div
          className="auth-modal-backdrop"
          style={{ zIndex: 35 }}
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Collapsible Sidebar */}
      <aside
        className={`dashboard-sidebar ${isCollapsed ? 'dashboard-sidebar--collapsed' : ''} ${
          mobileSidebarOpen ? 'dashboard-sidebar--mobile-open' : ''
        }`}
        aria-label="Application sidebar"
      >
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <Logo variant="light" size="sm" markOnly={isCollapsed} />
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            type="button"
            className="sidebar-toggle-btn desktop-only-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSidebarCollapsed(!sidebarCollapsed);
              }
            }}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={18} aria-hidden="true" /> : <ChevronLeft size={18} aria-hidden="true" />}
          </button>

          {/* Mobile Drawer Close Button */}
          <button
            type="button"
            className="sidebar-mobile-close-btn"
            onClick={() => setMobileSidebarOpen(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setMobileSidebarOpen(false);
              }
            }}
            aria-label="Close navigation drawer"
            title="Close drawer"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Workspace pill */}
        {!isCollapsed && (
          <div className="sidebar-workspace-box">
            <div className="workspace-avatar">
              {(workspace?.name || 'Q')[0]}
            </div>
            <div className="workspace-meta">
              <span className="workspace-title">{workspace?.name || 'Workspace'}</span>
              <span className="workspace-badge">
                {workspace?.primaryLanguage || 'Hindi'} • +91 India
              </span>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="sidebar-nav" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} className="sidebar-link-icon" aria-hidden="true" />
                {!isCollapsed && <span className="sidebar-link-text">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          {!isCollapsed ? (
            <button
              type="button"
              className="sidebar-link"
              style={{ padding: '8px 10px', fontSize: 12 }}
              onClick={() => onNavigate('#/')}
              title="Return to Landing Page"
              aria-label="Return to Landing Page"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Return to Landing Page</span>
            </button>
          ) : (
            <button
              type="button"
              className="sidebar-link sidebar-link--collapsed-action"
              onClick={() => onNavigate('#/')}
              title="Return to Landing Page"
              aria-label="Return to Landing Page"
            >
              <ArrowLeft size={18} className="sidebar-link-icon" aria-hidden="true" />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* Top Navigation Bar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-mobile-menu-btn"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open mobile navigation"
            >
              <Menu size={22} />
            </button>

            <div className="topbar-breadcrumbs">
              <span className="topbar-bc-root">Workspace</span>
              <span style={{ color: '#cbd5e1' }}>/</span>
              <span className="topbar-bc-current">{currentNav.label}</span>
            </div>
          </div>

          <div className="topbar-right">
            {/* Quick Action Button */}
            <button
              type="button"
              className="btn btn--primary"
              style={{ minHeight: 36, padding: '6px 14px', fontSize: '0.8rem' }}
              onClick={() => {
                if (activeSection === 'campaigns') {
                  setIsCampaignModalOpen(true);
                } else if (activeSection === 'leads') {
                  setIsAddLeadModalOpen(true);
                } else {
                  setIsCallerModalOpen(true);
                }
              }}
            >
              <Plus size={14} />
              <span>
                {activeSection === 'campaigns'
                  ? 'New Campaign'
                  : activeSection === 'leads'
                  ? 'Add Lead'
                  : 'New Caller'}
              </span>
            </button>

            {/* User Profile Menu */}
            <div className="user-menu-wrap">
              <button
                type="button"
                className="user-profile-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
              >
                <div className="user-avatar-sm">
                  {(user?.name || 'U')[0]}
                </div>
                <span className="user-profile-name">{user?.name?.split(' ')[0] || 'Account'}</span>
                <ChevronDown size={14} color="#64748B" />
              </button>

              {userDropdownOpen && (
                <div className="user-dropdown-card">
                  <div className="user-dropdown-header">
                    <div style={{ fontWeight: 600, fontSize: '0.82rem', color: '#12172A' }}>
                      {user?.name}
                    </div>
                    <div className="user-dropdown-email">{user?.email}</div>
                  </div>

                  <button
                    type="button"
                    className="user-dropdown-item"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      handleNavClick('settings');
                    }}
                  >
                    <Settings size={14} />
                    <span>Workspace Settings</span>
                  </button>

                  <button
                    type="button"
                    className="user-dropdown-item user-dropdown-item--danger"
                    onClick={handleSignOut}
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Section View */}
        <main className="dashboard-content" id="dashboard-main-content">
          {activeSection === 'overview' && (
            <OverviewSection
              onNavigateSection={handleNavClick}
              onOpenCreateCaller={() => setIsCallerModalOpen(true)}
              onOpenCreateCampaign={() => setIsCampaignModalOpen(true)}
              onSelectCallRecord={(record) => setSelectedTranscriptRecord(record)}
            />
          )}

          {activeSection === 'callers' && (
            <AICallersSection
              onOpenCreateCaller={() => setIsCallerModalOpen(true)}
            />
          )}

          {activeSection === 'campaigns' && (
            <CampaignsSection
              onOpenCreateCampaign={() => setIsCampaignModalOpen(true)}
            />
          )}

          {activeSection === 'leads' && (
            <LeadsSection
              onOpenAddLead={() => setIsAddLeadModalOpen(true)}
            />
          )}

          {activeSection === 'history' && (
            <CallHistorySection
              onSelectCallRecord={(record) => setSelectedTranscriptRecord(record)}
              onOpenCreateCaller={() => setIsCallerModalOpen(true)}
            />
          )}

          {activeSection === 'integrations' && (
            <IntegrationsSection />
          )}

          {activeSection === 'pricing' && (
            <PricingSection
              onNavigate={onNavigate}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsSection />
          )}
        </main>
      </div>

      {/* Global Modals */}
      <CreateCallerModal
        isOpen={isCallerModalOpen}
        onClose={() => setIsCallerModalOpen(false)}
        onSave={(caller) => addCaller(caller)}
      />

      <CreateCampaignModal
        isOpen={isCampaignModalOpen}
        onClose={() => setIsCampaignModalOpen(false)}
        callers={callers}
        onSave={(cmp) => addCampaign(cmp)}
      />

      <AddLeadModal
        isOpen={isAddLeadModalOpen}
        onClose={() => setIsAddLeadModalOpen(false)}
        onAddSingle={(lead) => addLead(lead)}
        onAddBatch={(batch) => addLeadsBatch(batch)}
      />

      <CallTranscriptModal
        isOpen={!!selectedTranscriptRecord}
        onClose={() => setSelectedTranscriptRecord(null)}
        record={selectedTranscriptRecord}
      />
    </div>
  );
};

export default DashboardLayout;
