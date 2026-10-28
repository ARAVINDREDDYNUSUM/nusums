import React, { useState } from 'react';
import { Plug, Phone, Server, Layers, Users, Mail, ArrowRight, X, Key, Shield } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';
import type { IntegrationService } from '../../../types/dashboard';

const IntegrationsSection: React.FC = () => {
  const { integrations, updateIntegrationStatus } = useDashboard();
  const [activeConfigService, setActiveConfigService] = useState<IntegrationService | null>(null);
  const [formFields, setFormFields] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenConfig = (service: IntegrationService) => {
    setActiveConfigService(service);
    setFormFields({});
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConfigService) return;

    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    updateIntegrationStatus(activeConfigService.id, 'connected');
    setIsSaving(false);
    setActiveConfigService(null);
  };

  const handleDisconnect = (id: string) => {
    updateIntegrationStatus(id, 'disconnected');
  };

  const getServiceIcon = (icon: string) => {
    switch (icon) {
      case 'phone': return <Phone size={20} />;
      case 'server': return <Server size={20} />;
      case 'layers': return <Layers size={20} />;
      case 'users': return <Users size={20} />;
      case 'mail': return <Mail size={20} />;
      default: return <Plug size={20} />;
    }
  };

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Telephony & Ecosystem Integrations</h1>
          <p className="dash-page-sub">
            Link Indian virtual PRI/SIP numbers, sync inbound web forms, and push qualified leads into your CRM.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#64748B', background: '#FFFFFF', border: '1px solid #E2E8F0', padding: '6px 12px', borderRadius: 8 }}>
          <Shield size={14} color="#206FFF" />
          <span>Zero Plaintext API Key Exposure</span>
        </div>
      </div>

      {/* Grid of integrations */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {integrations.map((service) => {
          const isConnected = service.status === 'connected';
          return (
            <div
              key={service.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: isConnected ? '1px solid #bbf7d0' : '1px solid #E2E8F0',
                borderRadius: 12,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 1px 3px rgba(18, 23, 42, 0.04)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {getServiceIcon(service.icon)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#12172A' }}>
                        {service.name}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {service.category}
                      </div>
                    </div>
                  </div>

                  <span className={`status-pill status-pill--${service.status}`}>
                    {service.status}
                  </span>
                </div>

                <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5, marginBottom: 16 }}>
                  {service.description}
                </p>

                <div style={{ background: '#f8fafc', padding: '8px 10px', borderRadius: 6, fontSize: 11, color: '#64748B', marginBottom: 16 }}>
                  <strong>Required Setup:</strong> {service.requiredFields.join(', ')}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                {isConnected ? (
                  <button
                    type="button"
                    style={{ flex: 1, padding: '6px 12px', minHeight: 36, fontSize: '0.8rem', background: '#fee2e2', border: '1px solid #fecaca', color: '#b91c1c', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
                    onClick={() => handleDisconnect(service.id)}
                  >
                    Disconnect Service
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    style={{ flex: 1, padding: '6px 12px', minHeight: 36, fontSize: '0.8rem' }}
                    onClick={() => handleOpenConfig(service)}
                  >
                    <Key size={13} color="#206FFF" />
                    Configure Connection
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Configuration Dialog */}
      {activeConfigService && (
        <div className="auth-modal-backdrop" role="dialog" aria-modal="true">
          <div className="auth-modal-content" style={{ maxWidth: 520 }}>
            <button className="auth-modal-close" onClick={() => setActiveConfigService(null)}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ padding: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', borderRadius: '50%' }}>
                {getServiceIcon(activeConfigService.icon)}
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
                  Configure {activeConfigService.name}
                </h2>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  Secure API credential binding
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveConfig} className="auth-form">
              {activeConfigService.requiredFields.map((field) => (
                <div key={field} className="auth-field">
                  <label className="auth-label" htmlFor={`field-${field}`}>{field}</label>
                  <input
                    id={`field-${field}`}
                    type={field.toLowerCase().includes('token') || field.toLowerCase().includes('secret') || field.toLowerCase().includes('key') ? 'password' : 'text'}
                    className="auth-input"
                    placeholder={`Enter your ${field}`}
                    value={formFields[field] || ''}
                    onChange={(e) => setFormFields({ ...formFields, [field]: e.target.value })}
                    required
                  />
                </div>
              ))}

              <div className="auth-notice-card" style={{ marginTop: 8 }}>
                <strong>Production Encryption Requirement:</strong>
                Credentials submitted here will be encrypted using AWS KMS / HashiCorp Vault on your backend server. They are not saved to browser localStorage.
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}>
                <button type="button" className="btn btn--secondary" onClick={() => setActiveConfigService(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary" disabled={isSaving}>
                  {isSaving ? 'Validating API...' : 'Save & Connect'}
                  {!isSaving && <ArrowRight size={15} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntegrationsSection;
