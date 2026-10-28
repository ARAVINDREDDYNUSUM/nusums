import React from 'react';
import {
  Users,
  Building2,
  PhoneCall,
  PhoneOff,
  Coins,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { SAMPLE_CUSTOMERS, SAMPLE_CALL_LOGS, SAMPLE_AUDIT_LOGS } from '../sampleData';

interface AdminOverviewSectionProps {
  onSelectTab: (tabId: string) => void;
}

const AdminOverviewSection: React.FC<AdminOverviewSectionProps> = ({ onSelectTab }) => {
  const totalCustomers = SAMPLE_CUSTOMERS.length;
  const activeWorkspaces = SAMPLE_CUSTOMERS.reduce((acc, c) => acc + c.workspacesCount, 0);
  const totalCallsLogged = 31210; // Sample aggregated daily total
  const failedCallsCount = SAMPLE_CALL_LOGS.filter((c) => c.outcome === 'failed').length;

  return (
    <div>
      {/* Sample Data Disclaimer Banner */}
      <div className="admin-alert-banner">
        <AlertTriangle size={18} className="admin-alert-banner__icon" />
        <div>
          <div className="admin-alert-banner__title">Operational Preview Mode (Sample Dataset)</div>
          <div className="admin-alert-banner__text">
            Metrics below are displayed from the prototype operational dataset for review. Real-time carrier metrics and Supabase aggregation queries will populate here once backend admin endpoints are authorized.
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="admin-metrics-grid">
        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Customer Accounts</span>
            <Users size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value">{totalCustomers}</div>
          <div className="admin-metric-card__footer">
            <CheckCircle2 size={12} color="#34d399" />
            <span>4 Active, 1 Suspended</span>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Active Workspaces</span>
            <Building2 size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value">{activeWorkspaces}</div>
          <div className="admin-metric-card__footer">
            <span>Across 5 enterprise accounts</span>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Calls Dispatched Today</span>
            <PhoneCall size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value">{totalCallsLogged.toLocaleString()}</div>
          <div className="admin-metric-card__footer admin-metric-card__footer--sample">
            Sample aggregation (10:00–18:00 IST)
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Carrier / SIP Drops</span>
            <PhoneOff size={16} color="#f87171" />
          </div>
          <div className="admin-metric-card__value">{failedCallsCount}</div>
          <div className="admin-metric-card__footer" style={{ color: '#f87171' }}>
            <span>SIP network reset on Exotel</span>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Platform Billing Total</span>
            <Coins size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value">₹1,50,000</div>
          <div className="admin-metric-card__footer admin-metric-card__footer--sample">
            Current billing cycle estimate
          </div>
        </div>
      </div>

      {/* Needs Attention Area */}
      <div className="admin-card" style={{ borderColor: 'rgba(239, 68, 68, 0.25)', background: '#131929' }}>
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={18} color="#f87171" />
              <span>Needs Attention (2 Items)</span>
            </div>
            <div className="admin-card__desc">
              Immediate operational issues requiring staff review or carrier escalation
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '6px',
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fca5a5' }}>
                Account Suspended: Prime FinServe Tech
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Overdue invoice INV-2025-0512 &amp; KYC documentation review pending. Outbound telephony blocked.
              </div>
            </div>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              style={{ fontSize: '0.78rem', padding: '4px 10px' }}
              onClick={() => onSelectTab('customers')}
            >
              Inspect Account
            </button>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '6px',
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fde68a' }}>
                Elevated SIP Drops on Exotel Gateway
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                One SIP 486 reset detected during peak traffic. Latency peaked at 890ms.
              </div>
            </div>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              style={{ fontSize: '0.78rem', padding: '4px 10px' }}
              onClick={() => onSelectTab('calls')}
            >
              View Call Diagnostics
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Calls & Recent Admin Audits */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {/* Recent Operations Activity */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Recent Call Activity</div>
              <div className="admin-card__desc">Latest outbound turns across enterprise callers</div>
            </div>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              style={{ fontSize: '0.78rem' }}
              onClick={() => onSelectTab('calls')}
            >
              All Logs <ArrowRight size={12} style={{ marginLeft: 4 }} />
            </button>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Language</th>
                  <th>Outcome</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_CALL_LOGS.slice(0, 4).map((call) => (
                  <tr key={call.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{call.customerName}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{call.agentName.split(' ')[0]}</div>
                    </td>
                    <td>{call.language}</td>
                    <td>
                      <span className={`admin-tag admin-tag--${call.outcome}`}>
                        {call.outcome}
                      </span>
                    </td>
                    <td>{call.durationSeconds}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Stream */}
        <div className="admin-card">
          <div className="admin-card__header">
            <div>
              <div className="admin-card__title">Administrative Audit Trail</div>
              <div className="admin-card__desc">Critical platform mutations by staff</div>
            </div>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              style={{ fontSize: '0.78rem' }}
              onClick={() => onSelectTab('settings')}
            >
              Audit History <ArrowRight size={12} style={{ marginLeft: 4 }} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SAMPLE_AUDIT_LOGS.slice(0, 3).map((audit) => (
              <div
                key={audit.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  background: '#161c2d',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  fontSize: '0.8rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: '#e2e8f0' }}>{audit.adminUser}</span>
                  <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={11} /> {audit.timestamp.split(' ')[1]}
                  </span>
                </div>
                <div style={{ color: '#94a3b8', lineHeight: 1.4 }}>{audit.action}</div>
                <div style={{ marginTop: 4 }}>
                  <span className={`admin-tag admin-tag--${audit.outcome}`}>{audit.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewSection;
