import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  ShieldCheck,
} from 'lucide-react';
import { SAMPLE_CUSTOMERS } from '../sampleData';
import type { AdminCustomer } from '../types';

const AdminCustomersSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<AdminCustomer | null>(null);

  const filteredCustomers = useMemo(() => {
    return SAMPLE_CUSTOMERS.filter((cust) => {
      const matchesSearch =
        cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cust.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cust.contactEmail.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || cust.status === statusFilter;
      const matchesPlan = planFilter === 'all' || cust.plan === planFilter;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [searchTerm, statusFilter, planFilter]);

  return (
    <div>
      {/* Header and Filter Toolbar */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Customer Accounts Directory</div>
            <div className="admin-card__desc">
              Manage enterprise clients, provisioned workspaces, and support profiles
            </div>
          </div>
          <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
            Showing {filteredCustomers.length} of {SAMPLE_CUSTOMERS.length} accounts
          </span>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={15} color="#64748b" />
            <input
              type="text"
              placeholder="Search company, contact, or vertical..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search customers"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                style={{ color: '#94a3b8', display: 'flex' }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            className="admin-filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by customer status"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            className="admin-filter-select"
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            aria-label="Filter by subscription plan"
          >
            <option value="all">All Plans</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Growth">Growth</option>
            <option value="Starter">Starter</option>
            <option value="Custom Pilot">Custom Pilot</option>
          </select>
        </div>

        {/* Customer Table */}
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Account / Company</th>
                <th>Status</th>
                <th>Plan Tier</th>
                <th>Workspaces</th>
                <th>Monthly Calls</th>
                <th>Minutes Used</th>
                <th>Billing Balance</th>
                <th>Joined Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                    No customer accounts match your current filters.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{cust.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{cust.organization}</div>
                    </td>
                    <td>
                      <span className={`admin-tag admin-tag--${cust.status}`}>
                        {cust.status}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 500, color: '#e2e8f0' }}>{cust.plan}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>{cust.workspacesCount}</td>
                    <td>{cust.totalCallsMonth.toLocaleString()}</td>
                    <td>{cust.minutesUsedMonth.toLocaleString()} min</td>
                    <td style={{ fontWeight: 600, color: cust.billingBalance.includes('-') ? '#f87171' : '#34d399' }}>
                      {cust.billingBalance}
                    </td>
                    <td>{cust.joinedDate}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                        onClick={() => setSelectedCustomer(cust)}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer */}
      {selectedCustomer && (
        <div className="admin-drawer-overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="admin-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer__header">
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
                  {selectedCustomer.name}
                </h3>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  Account ID: {selectedCustomer.id} • {selectedCustomer.organization}
                </span>
              </div>
              <button
                type="button"
                className="auth-modal-close"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="admin-drawer__body">
              {/* Status and Tier */}
              <div>
                <div className="admin-drawer__section-title">Account State</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Lifecycle Status</span>
                    <span className={`admin-tag admin-tag--${selectedCustomer.status}`}>
                      {selectedCustomer.status}
                    </span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Contract Plan</span>
                    <span className="admin-drawer__val">{selectedCustomer.plan}</span>
                  </div>
                </div>
              </div>

              {/* Usage & Telephony Metadata */}
              <div>
                <div className="admin-drawer__section-title">Voice Operations &amp; Usage</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Active Workspaces</span>
                    <span className="admin-drawer__val">{selectedCustomer.workspacesCount} workspaces</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Primary Languages</span>
                    <span className="admin-drawer__val">{selectedCustomer.primaryLanguage}</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Monthly Calls</span>
                    <span className="admin-drawer__val">{selectedCustomer.totalCallsMonth.toLocaleString()} calls</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Minutes Consumed</span>
                    <span className="admin-drawer__val">{selectedCustomer.minutesUsedMonth.toLocaleString()} mins</span>
                  </div>
                </div>
              </div>

              {/* Assigned AI Agent */}
              <div>
                <div className="admin-drawer__section-title">Assigned AI Agent</div>
                <div className="admin-drawer__key-value">
                  <span className="admin-drawer__key">Primary Campaign Caller</span>
                  <span className="admin-drawer__val">{selectedCustomer.assignedCaller}</span>
                </div>
              </div>

              {/* Billing Snapshot */}
              <div>
                <div className="admin-drawer__section-title">Billing Ledger Balance</div>
                <div className="admin-drawer__key-value">
                  <span className="admin-drawer__key">Prepaid Credits / Balance</span>
                  <span
                    className="admin-drawer__val"
                    style={{ color: selectedCustomer.billingBalance.includes('-') ? '#f87171' : '#34d399' }}
                  >
                    {selectedCustomer.billingBalance}
                  </span>
                </div>
              </div>

              {/* Support & Operations Notes */}
              <div>
                <div className="admin-drawer__section-title">Staff Support &amp; Policy Notes</div>
                <div
                  style={{
                    background: '#161c2d',
                    padding: '12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    fontSize: '0.82rem',
                    color: '#cbd5e1',
                    lineHeight: 1.5,
                  }}
                >
                  {selectedCustomer.supportNotes}
                </div>
              </div>

              {/* Privacy and Security Assurance */}
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  background: 'rgba(32, 111, 255, 0.08)',
                  border: '1px solid rgba(32, 111, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.75rem',
                  color: '#93c5fd',
                }}
              >
                <ShieldCheck size={16} style={{ flexShrink: 0 }} />
                <span>
                  Customer passwords, OAuth client secrets, and customer telephony keys are restricted and never surfaced in staff interfaces.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCustomersSection;
