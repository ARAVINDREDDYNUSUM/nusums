import React, { useState } from 'react';
import { X, Layers, ArrowRight, Clock, Users } from 'lucide-react';
import type { Campaign, AICaller } from '../../../types/dashboard';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  callers: AICaller[];
  onSave: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'completedCalls' | 'connectedCalls' | 'qualifiedLeads'>) => void;
}

const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  isOpen,
  onClose,
  callers,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [callerId, setCallerId] = useState(callers[0]?.id || '');
  const [targetAudience, setTargetAudience] = useState('');
  const [totalLeads, setTotalLeads] = useState(50);
  const [callingWindow, setCallingWindow] = useState('10:00 AM – 06:30 PM IST');
  const [dailyBudgetMinutes, setDailyBudgetMinutes] = useState(60);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const assignedCaller = callers.find((c) => c.id === callerId) || callers[0];

    onSave({
      name: name.trim(),
      callerId: assignedCaller ? assignedCaller.id : 'clr_default',
      callerName: assignedCaller ? assignedCaller.name : 'Primary Telecaller',
      targetAudience: targetAudience.trim() || 'Imported Lead List',
      totalLeads: Number(totalLeads) || 0,
      callingWindow,
      dailyBudgetMinutes: Number(dailyBudgetMinutes) || 60,
      status: 'scheduled',
    });

    onClose();
  };

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="create-cmp-title">
      <div className="auth-modal-content" style={{ maxWidth: 540 }}>
        <button className="auth-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ padding: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', borderRadius: '50%' }}>
            <Layers size={22} />
          </div>
          <div>
            <h2 id="create-cmp-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
              Schedule Outbound Campaign
            </h2>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
              Assign an AI caller, set scheduling rules, and target contacts
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label className="auth-label" htmlFor="cmp-name">Campaign Name</label>
            <input
              id="cmp-name"
              type="text"
              className="auth-input"
              placeholder="e.g. October Inbound Lead Qualification"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="cmp-caller">Assigned AI Caller</label>
            {callers.length > 0 ? (
              <select
                id="cmp-caller"
                className="onboarding-select"
                value={callerId}
                onChange={(e) => setCallerId(e.target.value)}
              >
                {callers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.language})
                  </option>
                ))}
              </select>
            ) : (
              <div style={{ padding: 10, background: '#fef3c7', borderRadius: 6, fontSize: 12, color: '#92400e' }}>
                No custom AI Callers found. An automated default caller will be assigned.
              </div>
            )}
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="cmp-audience">Target Audience Description</label>
            <input
              id="cmp-audience"
              type="text"
              className="auth-input"
              placeholder="e.g. Real Estate inquiries from Bangalore & Hyderabad"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="auth-field">
              <label className="auth-label" htmlFor="cmp-leads">
                <Users size={12} style={{ display: 'inline', marginRight: 4 }} />
                Lead Batch Size
              </label>
              <input
                id="cmp-leads"
                type="number"
                min={1}
                className="auth-input"
                value={totalLeads}
                onChange={(e) => setTotalLeads(Number(e.target.value))}
              />
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="cmp-budget">
                <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
                Budget Cap (Mins/Day)
              </label>
              <input
                id="cmp-budget"
                type="number"
                min={10}
                className="auth-input"
                value={dailyBudgetMinutes}
                onChange={(e) => setDailyBudgetMinutes(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="cmp-window">Calling Time Window</label>
            <select
              id="cmp-window"
              className="onboarding-select"
              value={callingWindow}
              onChange={(e) => setCallingWindow(e.target.value)}
            >
              <option value="10:00 AM – 06:30 PM IST">10:00 AM – 06:30 PM IST (Standard Business Hours)</option>
              <option value="09:00 AM – 08:00 PM IST">09:00 AM – 08:00 PM IST (Extended Outbound)</option>
              <option value="Custom Immediate Trigger">Custom Immediate Trigger (Instant Inbound Webhook)</option>
            </select>
            <span style={{ fontSize: 11, color: '#64748B' }}>
              Complies automatically with TRAI guidelines prohibiting calls after 8:00 PM.
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Launch Campaign
              <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCampaignModal;
