import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Users,
  PhoneCall,
  CreditCard,
  Activity,
  ShieldCheck,
  Menu,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import Logo from '../../components/Logo';
import AdminOverviewSection from './sections/AdminOverviewSection';
import AdminCustomersSection from './sections/AdminCustomersSection';
import AdminCallLogsSection from './sections/AdminCallLogsSection';
import AdminBillingSection from './sections/AdminBillingSection';
import AdminPlatformHealthSection from './sections/AdminPlatformHealthSection';
import AdminSettingsAuditSection from './sections/AdminSettingsAuditSection';
import './Admin.css';

interface AdminLayoutProps {
  initialSection?: string;
  onNavigate: (path: string) => void;
}

interface AdminNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'calls', label: 'Call Logs', icon: PhoneCall },
  { id: 'billing', label: 'Usage & Billing', icon: CreditCard },
  { id: 'health', label: 'Platform Health', icon: Activity },
  { id: 'settings', label: 'Settings & Audit', icon: ShieldCheck },
];

const AdminLayout: React.FC<AdminLayoutProps> = ({ initialSection = 'overview', onNavigate }) => {
  const [activeSection, setActiveSection] = useState<string>(initialSection);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    document.title = 'Internal Staff Console | Nusums Admin';
    return () => {
      document.title = 'Nusums — Autonomous AI Telecalling';
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileSidebarOpen(false);
    onNavigate(`#/admin/${sectionId}`);
  };

  const currentNav = ADMIN_NAV_ITEMS.find((item) => item.id === activeSection) || ADMIN_NAV_ITEMS[0];

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside
        className={`admin-sidebar${sidebarCollapsed ? ' admin-sidebar--collapsed' : ''}${
          mobileSidebarOpen ? ' admin-sidebar--mobile-open' : ''
        }`}
        aria-label="Internal admin navigation"
      >
        <div className="admin-sidebar__header">
          {!sidebarCollapsed && (
            <div className="admin-sidebar__brand">
              <Logo variant="light" size="sm" />
              <span className="admin-sidebar__badge">Internal Admin</span>
            </div>
          )}

          {sidebarCollapsed && (
            <div style={{ margin: '0 auto' }}>
              <Logo variant="light" size="sm" markOnly />
            </div>
          )}

          <button
            type="button"
            className="auth-modal-close"
            style={{ position: 'static', width: 32, height: 32, color: '#94a3b8' }}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="admin-sidebar__nav">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-sidebar__item${isActive ? ' admin-sidebar__item--active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="admin-sidebar__item-icon">
                  <Icon size={18} />
                </span>
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          {!sidebarCollapsed && (
            <>
              <div className="admin-sidebar__staff-card">
                <div className="admin-sidebar__avatar">QL</div>
                <div className="admin-sidebar__staff-info">
                  <span className="admin-sidebar__staff-name">Operations Console</span>
                  <span className="admin-sidebar__staff-role">Staff Superadmin Mode</span>
                </div>
              </div>

              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/');
                }}
                className="btn btn--secondary btn--sm"
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem' }}
              >
                <ArrowLeft size={13} style={{ marginRight: 6 }} /> Public Website
              </a>
            </>
          )}

          {sidebarCollapsed && (
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94a3b8',
                padding: '8px 0',
              }}
              title="Return to Public Website"
            >
              <ArrowLeft size={18} />
            </a>
          )}
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className={`admin-main${sidebarCollapsed ? ' admin-main--collapsed' : ''}`}>
        {/* Placeholder Access Gate Notice Bar */}
        <div className="admin-gate-banner">
          <div className="admin-gate-banner__left">
            <span className="admin-gate-banner__tag">Internal Admin</span>
            <span>
              <strong>Access Gate: Visual Prototype.</strong> Not linked from public site. Server-side role authorization required for production.
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
              Cluster: <strong>in-south-1 (Mumbai)</strong>
            </span>
          </div>
        </div>

        {/* Header Bar */}
        <header className="admin-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              aria-label="Toggle mobile admin menu"
            >
              <Menu size={20} />
            </button>
            <div className="admin-header__title-group">
              <h1 className="admin-header__title">{currentNav.label}</h1>
              <span className="admin-header__subtitle">
                Nusums Central Operations &amp; Cross-Customer Management
              </span>
            </div>
          </div>

          <div className="admin-header__actions">
            <span
              style={{
                fontSize: '0.75rem',
                color: '#34d399',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                padding: '4px 10px',
                borderRadius: '9999px',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: '#34d399',
                }}
              />
              Staff Session Active
            </span>
          </div>
        </header>

        {/* Section Router */}
        <main className="admin-content">
          {activeSection === 'overview' && (
            <AdminOverviewSection onSelectTab={handleNavClick} />
          )}

          {activeSection === 'customers' && <AdminCustomersSection />}

          {activeSection === 'calls' && <AdminCallLogsSection />}

          {activeSection === 'billing' && <AdminBillingSection />}

          {activeSection === 'health' && <AdminPlatformHealthSection />}

          {activeSection === 'settings' && <AdminSettingsAuditSection />}
        </main>
      </div>

      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div
          className="admin-drawer-overlay"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default AdminLayout;
