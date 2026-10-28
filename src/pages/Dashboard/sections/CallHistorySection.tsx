import React, { useState } from 'react';
import { PhoneCall, Search, FileText } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';
import type { CallRecord } from '../../../types/dashboard';

interface CallHistorySectionProps {
  onSelectCallRecord: (record: CallRecord) => void;
  onOpenCreateCaller: () => void;
}

const CallHistorySection: React.FC<CallHistorySectionProps> = ({ onSelectCallRecord, onOpenCreateCaller }) => {
  const { callRecords } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [outcomeFilter, setOutcomeFilter] = useState<string>('all');

  const filteredRecords = callRecords.filter((record) => {
    const matchesSearch =
      record.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.leadPhone.includes(searchTerm) ||
      record.callerName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesOutcome = outcomeFilter === 'all' || record.outcome === outcomeFilter;
    return matchesSearch && matchesOutcome;
  });

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Call History & Outbound Logs</h1>
          <p className="dash-page-sub">
            Review detailed conversation recordings, speech transcripts, sentiment ratings, and AI-extracted action items.
          </p>
        </div>
      </div>

      <div className="dash-card">
        {/* Search & Filter Bar */}
        <div className="dash-card-header">
          <div style={{ display: 'flex', gap: 12, flex: 1, maxWidth: 440 }}>
            <div className="auth-input-wrapper" style={{ flex: 1 }}>
              <input
                type="text"
                className="auth-input"
                style={{ height: 38, paddingLeft: 34 }}
                placeholder="Search by contact name, phone, or caller..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={15} color="#94a3b8" style={{ position: 'absolute', left: 12 }} />
            </div>

            <select
              className="onboarding-select"
              style={{ width: 'auto', height: 38, fontSize: '0.8rem' }}
              value={outcomeFilter}
              onChange={(e) => setOutcomeFilter(e.target.value)}
            >
              <option value="all">All Outcomes</option>
              <option value="qualified">Qualified</option>
              <option value="callback_requested">Callback Requested</option>
              <option value="transferred">Transferred to Human</option>
              <option value="unanswered">Unanswered</option>
              <option value="dnd">DND / Refused</option>
            </select>
          </div>

          <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
            Showing {filteredRecords.length} calls
          </span>
        </div>

        {filteredRecords.length > 0 ? (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Contact Details</th>
                  <th>AI Caller Assigned</th>
                  <th>Outcome Disposition</th>
                  <th>Sentiment</th>
                  <th>Duration</th>
                  <th>Call Time</th>
                  <th>Transcript & Summary</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{record.leadName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B', fontFamily: 'monospace' }}>
                        {record.leadPhone}
                      </div>
                    </td>
                    <td>{record.callerName}</td>
                    <td>
                      <span className={`status-pill status-pill--${record.outcome}`}>
                        {record.outcome.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 4,
                          backgroundColor:
                            record.sentiment === 'positive'
                              ? '#dcfce7'
                              : record.sentiment === 'negative'
                              ? '#fee2e2'
                              : '#f1f5f9',
                          color:
                            record.sentiment === 'positive'
                              ? '#15803d'
                              : record.sentiment === 'negative'
                              ? '#b91c1c'
                              : '#475569',
                          textTransform: 'capitalize',
                        }}
                      >
                        {record.sentiment}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{record.durationFormatted}</td>
                    <td style={{ fontSize: '0.8rem', color: '#64748B' }}>{record.startedAt}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        style={{ padding: '4px 10px', minHeight: 32, fontSize: '0.78rem' }}
                        onClick={() => onSelectCallRecord(record)}
                      >
                        <FileText size={13} color="#206FFF" />
                        Review Dialogue ({record.transcript.length})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="dash-empty-state">
            <div className="dash-empty-icon">
              <PhoneCall size={26} />
            </div>
            <div className="dash-empty-title">
              {callRecords.length === 0 ? 'No completed calls on record' : 'No matching calls found'}
            </div>
            <p className="dash-empty-desc">
              When your AI callers dial leads or receive inbound inquiries, detailed turn-by-turn dialogue transcripts and audio replays appear here.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={onOpenCreateCaller}
              >
                Create Caller & Place Test Call
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallHistorySection;
