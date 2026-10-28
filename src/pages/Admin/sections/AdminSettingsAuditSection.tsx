import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  UserPlus,
} from 'lucide-react';
import { SAMPLE_ADMIN_USERS, SAMPLE_AUDIT_LOGS } from '../sampleData';

const AdminSettingsAuditSection: React.FC = () => {
  const [auditFilter, setAuditFilter] = useState('all');

  const filteredAudits = SAMPLE_AUDIT_LOGS.filter((entry) => {
    if (auditFilter === 'all') return true;
    return entry.outcome === auditFilter;
  });

  return (
    <div>
      {/* RBAC Notice Banner */}
      <div className="admin-alert-banner">
        <Lock size={18} className="admin-alert-banner__icon" />
        <div>
          <div className="admin-alert-banner__title">Administrative Security Model (UI Concept)</div>
          <div className="admin-alert-banner__text">
            This settings console presents the administrative hierarchy and audit log layout as a visual prototype. Production enforcement requires Supabase Row Level Security (RLS) policies with <code>staff_role</code> claims, mandatory hardware MFA tokens, and server-side authorization gates.
          </div>
        </div>
      </div>

      {/* Staff Directory Card */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Internal Staff Directory &amp; RBAC Roles</div>
            <div className="admin-card__desc">
              Authorized Nusums engineers, operations managers, and customer support leads
            </div>
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            style={{ fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            onClick={() => alert('Staff invitations require production IdP / SSO directory synchronization.')}
          >
            <UserPlus size={14} /> Invite Staff Member
          </button>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Staff Member</th>
                <th>Role Tier</th>
                <th>Security Token (MFA)</th>
                <th>Last Console Activity</th>
                <th>Access Scope</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ADMIN_USERS.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{user.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{user.email}</div>
                  </td>
                  <td>
                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: 4,
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        background: user.role === 'Superadmin' ? 'rgba(32, 111, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                        color: user.role === 'Superadmin' ? '#79aeff' : '#cbd5e1',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#34d399' }}>
                      <ShieldCheck size={14} /> FIDO2 / WebAuthn Active
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{user.lastActive}</td>
                  <td style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {user.role === 'Superadmin' && 'Full Cluster & Billing Mutation'}
                    {user.role === 'Operations' && 'Telephony Routing & Customer Suspend'}
                    {user.role === 'Support Specialist' && 'Read Telemetry & Diagnostic Metadata'}
                    {user.role === 'Read Only' && 'Auditing & Compliance Inspection'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit History Log */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Administrative Action Audit History</div>
            <div className="admin-card__desc">
              Tamper-evident operational trail tracking configuration adjustments, account state changes, and authentication attempts
            </div>
          </div>

          <div className="admin-toolbar" style={{ margin: 0 }}>
            <select
              className="admin-filter-select"
              value={auditFilter}
              onChange={(e) => setAuditFilter(e.target.value)}
              aria-label="Filter audit entries"
            >
              <option value="all">All Outcomes</option>
              <option value="success">Success</option>
              <option value="flagged">Flagged</option>
              <option value="denied">Denied</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Audit ID</th>
                <th>Timestamp (IST)</th>
                <th>Admin Operator</th>
                <th>Action Performed</th>
                <th>Target Resource</th>
                <th>Source IP</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              {filteredAudits.map((entry) => (
                <tr key={entry.id}>
                  <td>
                    <code style={{ fontSize: '0.78rem', color: '#79aeff', background: 'rgba(32, 111, 255, 0.1)', padding: '2px 5px', borderRadius: 4 }}>
                      {entry.id}
                    </code>
                  </td>
                  <td style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{entry.timestamp}</td>
                  <td>
                    <span style={{ fontWeight: 600, color: '#f1f5f9' }}>{entry.adminUser}</span>
                  </td>
                  <td style={{ color: '#cbd5e1' }}>{entry.action}</td>
                  <td>
                    <code style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{entry.targetResource}</code>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: '#64748b' }}>{entry.ipAddress}</td>
                  <td>
                    <span className={`admin-tag admin-tag--${entry.outcome}`}>
                      {entry.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsAuditSection;
