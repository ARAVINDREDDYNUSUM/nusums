import React from 'react';
import { PhoneCall, CheckCircle2, Clock, Bot, Sparkles } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';
import { useAuth } from '../../../context/AuthContext';
import type { CallRecord } from '../../../types/dashboard';

interface OverviewSectionProps {
  onNavigateSection: (section: string) => void;
  onOpenCreateCaller: () => void;
  onOpenCreateCampaign: () => void;
  onSelectCallRecord: (record: CallRecord) => void;
}

const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigateSection,
  onOpenCreateCaller,
  onOpenCreateCampaign,
  onSelectCallRecord,
}) => {
  const { workspace } = useAuth();
  const { callers, campaigns, leads, callRecords } = useDashboard();

  // Calculated activity metrics
  const totalCalls = callRecords.length;
  const connectedCalls = callRecords.filter((c) => c.outcome === 'qualified' || c.outcome === 'transferred' || c.outcome === 'callback_requested').length;
  const connectRate = totalCalls > 0 ? `${Math.round((connectedCalls / totalCalls) * 100)}%` : '—';
  const totalMinutes = callRecords.reduce((acc, c) => acc + Math.round(c.durationSeconds / 60), 0);

  // Setup completion progress
  const hasCallers = callers.length > 0;
  const hasLeads = leads.length > 0;
  const hasCampaigns = campaigns.length > 0;

  return (
    <div>
      {/* Top Welcome / Header */}
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">
            {workspace?.name || 'Telecalling Workspace'} Overview
          </h1>
          <p className="dash-page-sub">
            Monitor real-time calling throughput, automated call dispositions, and next configuration steps.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn--primary"
            onClick={onOpenCreateCaller}
          >
            <Bot size={15} />
            Create AI Caller
          </button>
        </div>
      </div>

      {/* Activity Stat Cards */}
      <div className="dash-stats-grid">
        <div className="dash-stat-card">
          <div className="dash-stat-top">
            <span>Calls Initiated</span>
            <PhoneCall size={16} />
          </div>
          <div className="dash-stat-val">{totalCalls}</div>
          <div className="dash-stat-sub">
            {totalCalls === 0 ? 'Awaiting first campaign trigger' : `${connectedCalls} connected with customers`}
          </div>
        </div>

        <div className="dash-stat-card">
          <div className="dash-stat-top">
            <span>Connection Rate</span>
            <CheckCircle2 size={16} />
          </div>
          <div className="dash-stat-val">{connectRate}</div>
          <div className="dash-stat-sub">
            {totalCalls === 0 ? 'No call data collected yet' : 'Conversational pickups achieved'}
          </div>
        </div>

        <div className="dash-stat-card">
          <div className="dash-stat-top">
            <span>Talk Time Utilized</span>
            <Clock size={16} />
          </div>
          <div className="dash-stat-val">{totalMinutes}m</div>
          <div className="dash-stat-sub">
            {totalMinutes === 0 ? '0 billed minutes' : 'Sub-second latency pipeline'}
          </div>
        </div>

        <div className="dash-stat-card">
          <div className="dash-stat-top">
            <span>Active AI Callers</span>
            <Bot size={16} />
          </div>
          <div className="dash-stat-val">{callers.length}</div>
          <div className="dash-stat-sub">
            {callers.length === 0 ? '0 configured callers' : `${callers.map((c) => c.language).slice(0, 2).join(', ')}`}
          </div>
        </div>
      </div>

      {/* Next Setup Steps Checklist */}
      <div className="dash-setup-card">
        <div className="dash-setup-title">
          <Sparkles size={18} color="#206FFF" />
          Workspace Launch Checklist
        </div>
        <div className="dash-steps-grid">
          <div
            className={`dash-step-box ${hasCallers ? 'completed' : ''}`}
            onClick={() => onNavigateSection('callers')}
          >
            <div>
              <div className="dash-step-box-num">Step 1 {hasCallers && '✓'}</div>
              <div className="dash-step-box-title">Create your first AI Caller</div>
              <div className="dash-step-box-desc">
                Select language (Hindi, Telugu, etc.), voice tone, and conversation prompt.
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, fontWeight: 600, color: '#206FFF' }}>
              {hasCallers ? 'Caller ready →' : 'Set up caller →'}
            </div>
          </div>

          <div
            className={`dash-step-box ${hasLeads ? 'completed' : ''}`}
            onClick={() => onNavigateSection('leads')}
          >
            <div>
              <div className="dash-step-box-num">Step 2 {hasLeads && '✓'}</div>
              <div className="dash-step-box-title">Import Contact List</div>
              <div className="dash-step-box-desc">
                Add numbers individually or upload CSV with DND scrub protection.
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, fontWeight: 600, color: '#206FFF' }}>
              {hasLeads ? `${leads.length} leads in queue →` : 'Import contacts →'}
            </div>
          </div>

          <div
            className={`dash-step-box ${hasCampaigns ? 'completed' : ''}`}
            onClick={() => (hasCampaigns ? onNavigateSection('campaigns') : onOpenCreateCampaign())}
          >
            <div>
              <div className="dash-step-box-num">Step 3 {hasCampaigns && '✓'}</div>
              <div className="dash-step-box-title">Launch Calling Campaign</div>
              <div className="dash-step-box-desc">
                Schedule outbound calls or hook into web form instant speed-to-lead.
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, fontWeight: 600, color: '#206FFF' }}>
              {hasCampaigns ? 'Campaign active →' : 'Schedule campaign →'}
            </div>
          </div>

          <div
            className="dash-step-box"
            onClick={() => onNavigateSection('integrations')}
          >
            <div>
              <div className="dash-step-box-num">Step 4</div>
              <div className="dash-step-box-title">Connect Telephony SIP</div>
              <div className="dash-step-box-desc">
                Link Exotel, Tata Smartflo, or Twilio with verified +91 Caller ID.
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, fontWeight: 600, color: '#206FFF' }}>
              View integrations →
            </div>
          </div>
        </div>
      </div>

      {/* Recent Call Records Table or Honest Empty State */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <div className="dash-card-title">Recent Telecalling Activity</div>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
              Autonomous call outcomes, customer sentiment, and verified responses
            </span>
          </div>
          {callRecords.length > 0 && (
            <button
              type="button"
              className="btn btn--secondary"
              style={{ padding: '6px 14px', minHeight: 34, fontSize: '0.8rem' }}
              onClick={() => onNavigateSection('history')}
            >
              View Full History ({callRecords.length})
            </button>
          )}
        </div>

        {callRecords.length > 0 ? (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Contact</th>
                  <th>AI Caller</th>
                  <th>Outcome</th>
                  <th>Duration</th>
                  <th>Timestamp</th>
                  <th>Transcript</th>
                </tr>
              </thead>
              <tbody>
                {callRecords.slice(0, 5).map((call) => (
                  <tr key={call.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{call.leadName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{call.leadPhone}</div>
                    </td>
                    <td>{call.callerName}</td>
                    <td>
                      <span className={`status-pill status-pill--${call.outcome}`}>
                        {call.outcome.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{call.durationFormatted}</td>
                    <td style={{ color: '#64748B', fontSize: '0.8rem' }}>{call.startedAt}</td>
                    <td>
                      <button
                        type="button"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#206FFF',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                        }}
                        onClick={() => onSelectCallRecord(call)}
                      >
                        Review Dialogue →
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
            <div className="dash-empty-title">No calling activity recorded yet</div>
            <p className="dash-empty-desc">
              Your workspace is newly provisioned. To generate live call records, create an AI caller persona and initiate an outbound campaign or simulated test call.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={onOpenCreateCaller}
              >
                Create First AI Caller
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OverviewSection;
