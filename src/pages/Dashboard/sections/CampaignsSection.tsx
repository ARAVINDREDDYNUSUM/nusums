import React from 'react';
import { Layers, Plus, Clock } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';

interface CampaignsSectionProps {
  onOpenCreateCampaign: () => void;
}

const CampaignsSection: React.FC<CampaignsSectionProps> = ({ onOpenCreateCampaign }) => {
  const { campaigns } = useDashboard();

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Telecalling Campaigns</h1>
          <p className="dash-page-sub">
            Organize bulk outbound campaigns, configure dialing hours, and monitor automated disposition rates.
          </p>
        </div>

        <button type="button" className="btn btn--primary" onClick={onOpenCreateCampaign}>
          <Plus size={16} />
          Schedule Campaign
        </button>
      </div>

      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <div className="dash-card-title">Campaign Queue</div>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
              TRAI compliant calling windows and concurrency limits
            </span>
          </div>
        </div>

        {campaigns.length > 0 ? (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Campaign Name</th>
                  <th>Assigned Caller</th>
                  <th>Audience Target</th>
                  <th>Batch Progress</th>
                  <th>Calling Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((cmp) => {
                  const progressPct = cmp.totalLeads > 0
                    ? Math.round((cmp.completedCalls / cmp.totalLeads) * 100)
                    : 0;
                  return (
                    <tr key={cmp.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{cmp.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748B' }}>ID: {cmp.id}</div>
                      </td>
                      <td>{cmp.callerName}</td>
                      <td>{cmp.targetAudience}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 80, height: 6, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{ width: `${progressPct}%`, height: '100%', background: '#206FFF' }} />
                          </div>
                          <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                            {cmp.completedCalls}/{cmp.totalLeads} ({progressPct}%)
                          </span>
                        </div>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: '#475569' }}>
                        <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
                        {cmp.callingWindow}
                      </td>
                      <td>
                        <span className={`status-pill status-pill--${cmp.status}`}>
                          {cmp.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="dash-empty-state">
            <div className="dash-empty-icon">
              <Layers size={26} />
            </div>
            <div className="dash-empty-title">No campaigns currently scheduled</div>
            <p className="dash-empty-desc">
              Campaigns orchestrate calling queues, assign AI caller personalities, and control time windows for customer outreach.
            </p>
            <button type="button" className="btn btn--primary" onClick={onOpenCreateCampaign}>
              <Plus size={16} />
              Schedule your first Campaign
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignsSection;
