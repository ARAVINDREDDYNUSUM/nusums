import React, { useState } from 'react';
import { Users, Plus, Search, ShieldCheck } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';

interface LeadsSectionProps {
  onOpenAddLead: () => void;
}

const LeadsSection: React.FC<LeadsSectionProps> = ({ onOpenAddLead }) => {
  const { leads } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      (lead.company && lead.company.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Lead Management & Lists</h1>
          <p className="dash-page-sub">
            Maintain customer contact lists, preferred regional languages, and automated call statuses.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="btn btn--primary" onClick={onOpenAddLead}>
            <Plus size={16} />
            Add / Import Leads
          </button>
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
                placeholder="Search by name, phone or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={15} color="#94a3b8" style={{ position: 'absolute', left: 12 }} />
            </div>

            <select
              className="onboarding-select"
              style={{ width: 'auto', height: 38, fontSize: '0.8rem' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Dispositions</option>
              <option value="new">New (Uncalled)</option>
              <option value="qualified">Qualified</option>
              <option value="callback">Callback Requested</option>
              <option value="dnd">DND / Unsubscribed</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#15803d', background: '#dcfce7', padding: '4px 10px', borderRadius: 999 }}>
            <ShieldCheck size={14} />
            <span>TRAI DND Scrub Active</span>
          </div>
        </div>

        {filteredLeads.length > 0 ? (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Contact Name</th>
                  <th>Phone Number</th>
                  <th>Company</th>
                  <th>Language</th>
                  <th>Disposition Status</th>
                  <th>Last Call</th>
                  <th>Context / Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{lead.name}</div>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{lead.phone}</td>
                    <td>{lead.company || '—'}</td>
                    <td>{lead.language}</td>
                    <td>
                      <span className={`status-pill status-pill--${lead.status}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: '#64748B' }}>
                      {lead.lastCallDate || 'Not called yet'}
                    </td>
                    <td style={{ maxWidth: 260, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', fontSize: '0.8rem', color: '#475569' }}>
                      {lead.notes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="dash-empty-state">
            <div className="dash-empty-icon">
              <Users size={26} />
            </div>
            <div className="dash-empty-title">
              {leads.length === 0 ? 'No contacts in lead database' : 'No matching contacts found'}
            </div>
            <p className="dash-empty-desc">
              Import leads via CSV file or add individual contact numbers with regional language tags to start calling.
            </p>
            <button type="button" className="btn btn--primary" onClick={onOpenAddLead}>
              <Plus size={16} />
              Add Contacts or Import CSV
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsSection;
