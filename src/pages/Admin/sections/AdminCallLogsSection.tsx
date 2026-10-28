import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Info,
} from 'lucide-react';
import { SAMPLE_CALL_LOGS, SAMPLE_CUSTOMERS } from '../sampleData';
import type { AdminCallLog } from '../types';

const AdminCallLogsSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [customerFilter, setCustomerFilter] = useState('all');
  const [outcomeFilter, setOutcomeFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [selectedCall, setSelectedCall] = useState<AdminCallLog | null>(null);

  const filteredCalls = useMemo(() => {
    return SAMPLE_CALL_LOGS.filter((call) => {
      const matchesSearch =
        call.callSid.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.recipientPhone.includes(searchTerm);

      const matchesCustomer = customerFilter === 'all' || call.customerId === customerFilter;
      const matchesOutcome = outcomeFilter === 'all' || call.outcome === outcomeFilter;
      const matchesLang = languageFilter === 'all' || call.language === languageFilter;

      return matchesSearch && matchesCustomer && matchesOutcome && matchesLang;
    });
  }, [searchTerm, customerFilter, outcomeFilter, languageFilter]);

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Platform Call Telemetry Logs</div>
            <div className="admin-card__desc">
              Cross-tenant carrier routing, latency, and turn outcomes across speech pipelines
            </div>
          </div>
          <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
            Showing {filteredCalls.length} of {SAMPLE_CALL_LOGS.length} records
          </span>
        </div>

        {/* Filters */}
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={15} color="#64748b" />
            <input
              type="text"
              placeholder="Search Call SID, customer, or agent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search call logs"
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
            value={customerFilter}
            onChange={(e) => setCustomerFilter(e.target.value)}
            aria-label="Filter by customer"
          >
            <option value="all">All Customers</option>
            {SAMPLE_CUSTOMERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            className="admin-filter-select"
            value={outcomeFilter}
            onChange={(e) => setOutcomeFilter(e.target.value)}
            aria-label="Filter by call outcome"
          >
            <option value="all">All Outcomes</option>
            <option value="completed">Completed</option>
            <option value="busy">Busy</option>
            <option value="failed">Failed / Dropped</option>
            <option value="voicemail">Voicemail</option>
          </select>

          <select
            className="admin-filter-select"
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            aria-label="Filter by language"
          >
            <option value="all">All Languages</option>
            <option value="Hindi">Hindi</option>
            <option value="Tamil">Tamil</option>
            <option value="Kannada">Kannada</option>
            <option value="Marathi">Marathi</option>
            <option value="English">English</option>
          </select>
        </div>

        {/* Call Logs Table */}
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Call SID</th>
                <th>Timestamp</th>
                <th>Customer</th>
                <th>Agent</th>
                <th>Language</th>
                <th>Duration</th>
                <th>Outcome</th>
                <th>Carrier Trunk</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCalls.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                    No call telemetry matches the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredCalls.map((call) => (
                  <tr key={call.id}>
                    <td>
                      <code style={{ fontSize: '0.78rem', color: '#79aeff', background: 'rgba(32, 111, 255, 0.1)', padding: '2px 5px', borderRadius: 4 }}>
                        {call.callSid}
                      </code>
                    </td>
                    <td style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{call.timestamp}</td>
                    <td>
                      <span style={{ fontWeight: 600, color: '#f1f5f9' }}>{call.customerName}</span>
                    </td>
                    <td>{call.agentName}</td>
                    <td>{call.language}</td>
                    <td>{call.durationSeconds}s</td>
                    <td>
                      <span className={`admin-tag admin-tag--${call.outcome}`}>
                        {call.outcome}
                      </span>
                      {call.errorStatus && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.7rem',
                            color: '#f87171',
                            marginTop: 2,
                          }}
                        >
                          {call.errorStatus}
                        </span>
                      )}
                    </td>
                    <td>{call.telephonyProvider}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                        onClick={() => setSelectedCall(call)}
                      >
                        Diagnostics
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call Diagnostics Drawer */}
      {selectedCall && (
        <div className="admin-drawer-overlay" onClick={() => setSelectedCall(null)}>
          <div className="admin-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer__header">
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
                  Call Telemetry &amp; Diagnostics
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  SID: {selectedCall.callSid}
                </span>
              </div>
              <button
                type="button"
                className="auth-modal-close"
                onClick={() => setSelectedCall(null)}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="admin-drawer__body">
              {/* Outcome Banner */}
              <div
                style={{
                  padding: '12px',
                  borderRadius: '6px',
                  background: selectedCall.outcome === 'failed' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                  border: `1px solid ${selectedCall.outcome === 'failed' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Session Outcome</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF', textTransform: 'capitalize' }}>
                    {selectedCall.outcome}
                  </div>
                </div>
                <span className={`admin-tag admin-tag--${selectedCall.outcome}`}>
                  {selectedCall.outcome}
                </span>
              </div>

              {/* Telemetry Details */}
              <div>
                <div className="admin-drawer__section-title">SIP &amp; Pipeline Telemetry</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Turn Latency</span>
                    <span className="admin-drawer__val">{selectedCall.latencyMs > 0 ? `${selectedCall.latencyMs} ms` : 'N/A (Early Drop)'}</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Trunk Carrier</span>
                    <span className="admin-drawer__val">{selectedCall.telephonyProvider}</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Duration</span>
                    <span className="admin-drawer__val">{selectedCall.durationSeconds} seconds</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Regional Language</span>
                    <span className="admin-drawer__val">{selectedCall.language}</span>
                  </div>
                </div>
              </div>

              {/* Call Parties */}
              <div>
                <div className="admin-drawer__section-title">Session Metadata</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Customer</span>
                    <span className="admin-drawer__val">{selectedCall.customerName} ({selectedCall.customerId})</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Agent Profile</span>
                    <span className="admin-drawer__val">{selectedCall.agentName}</span>
                  </div>
                  <div className="admin-drawer__key-value">
                    <span className="admin-drawer__key">Recipient Phone (Masked)</span>
                    <span className="admin-drawer__val">{selectedCall.recipientPhone}</span>
                  </div>
                </div>
              </div>

              {/* Error or Diagnostic Summary */}
              <div>
                <div className="admin-drawer__section-title">Diagnostic Analysis</div>
                <div
                  style={{
                    background: '#161c2d',
                    padding: '12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    fontSize: '0.82rem',
                    color: '#e2e8f0',
                    lineHeight: 1.5,
                  }}
                >
                  {selectedCall.diagnosticSummary}
                </div>
              </div>

              {/* Privacy Notice */}
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.74rem',
                  color: '#94a3b8',
                }}
              >
                <Info size={16} style={{ flexShrink: 0 }} />
                <span>
                  Audio recordings and conversation transcripts are customer workspace property and are not stored in raw format within platform operations telemetry.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCallLogsSection;
