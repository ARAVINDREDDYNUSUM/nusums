import React from 'react';
import {
  Server,
  Database,
  Volume2,
  PhoneCall,
  AlertCircle,
} from 'lucide-react';
import { isSupabaseConfigured, getSupabaseConfigStatus } from '../../../lib/supabase';

const AdminPlatformHealthSection: React.FC = () => {
  const sbStatus = getSupabaseConfigStatus();

  return (
    <div>
      {/* Honesty & Architecture Disclaimer */}
      <div className="admin-alert-banner">
        <AlertCircle size={18} className="admin-alert-banner__icon" />
        <div>
          <div className="admin-alert-banner__title">Carrier &amp; Vendor Connectivity Status</div>
          <div className="admin-alert-banner__text">
            Nusums operational policy requires actual health checks. External voice synthesis (ElevenLabs) and telephony carriers (Exotel/Twilio) that lack active server-side monitoring workers are reported honestly as <strong>Not connected</strong> or <strong>Status unavailable</strong> rather than using simulated indicators.
          </div>
        </div>
      </div>

      {/* Health Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        {/* 1. Supabase */}
        <div className="admin-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(32, 111, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#206FFF',
                }}
              >
                <Database size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1rem' }}>Supabase Cloud</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>PostgreSQL &amp; Authentication</div>
              </div>
            </div>
            <span className={`admin-tag admin-tag--${isSupabaseConfigured ? 'operational' : 'not_connected'}`}>
              {isSupabaseConfigured ? 'Configured' : 'Not Configured'}
            </span>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: 14 }}>
            {isSupabaseConfigured
              ? 'Frontend environment variables VITE_SUPABASE_URL and anon key are populated. Client initialized.'
              : 'Environment variables VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY are missing or set to placeholder defaults.'}
          </p>

          <div style={{ background: '#161c2d', padding: '10px 12px', borderRadius: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
            <div><strong>URL Configured:</strong> {sbStatus.hasUrl ? 'Yes' : 'No'}</div>
            <div><strong>Anon Key Configured:</strong> {sbStatus.hasAnonKey ? 'Yes' : 'No'}</div>
          </div>
        </div>

        {/* 2. ElevenLabs */}
        <div className="admin-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(148, 163, 184, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                }}
              >
                <Volume2 size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1rem' }}>ElevenLabs Engine</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Multi-lingual Voice Synthesis</div>
              </div>
            </div>
            <span className="admin-tag admin-tag--not_connected">
              Not Connected
            </span>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: 14 }}>
            Voice generation API keys are kept server-side. No direct browser health ping exists for ElevenLabs in the frontend application.
          </p>

          <div style={{ background: '#161c2d', padding: '10px 12px', borderRadius: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
            <div><strong>Engine Health Endpoint:</strong> <code>api.elevenlabs.io/v1/health</code></div>
            <div><strong>Current Telemetry:</strong> Status unavailable in client</div>
          </div>
        </div>

        {/* 3. Primary Telephony Trunk (Exotel) */}
        <div className="admin-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(148, 163, 184, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                }}
              >
                <PhoneCall size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1rem' }}>Exotel Telecom Gateway</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Indian PSTN &amp; SIP Trunk</div>
              </div>
            </div>
            <span className="admin-tag admin-tag--unavailable">
              Status Unavailable
            </span>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: 14 }}>
            Carrier interconnection runs through dedicated server-side SIP bridges. Real-time carrier latency is not exposed directly to the public web client.
          </p>

          <div style={{ background: '#161c2d', padding: '10px 12px', borderRadius: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
            <div><strong>Carrier Type:</strong> Indian Tier-1 PRI / Cloud Telephony</div>
            <div><strong>SIP Connectivity:</strong> Managed via backend telephony node</div>
          </div>
        </div>

        {/* 4. Secondary International Fallback (Twilio) */}
        <div className="admin-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(148, 163, 184, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                }}
              >
                <Server size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '1rem' }}>Twilio Voice Fallback</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>International &amp; NRI Routing</div>
              </div>
            </div>
            <span className="admin-tag admin-tag--not_connected">
              Not Connected
            </span>
          </div>

          <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: 14 }}>
            Twilio voice webhook endpoints are standby fallback resources. Carrier keys not active in local development.
          </p>

          <div style={{ background: '#161c2d', padding: '10px 12px', borderRadius: 6, fontSize: '0.75rem', color: '#94a3b8' }}>
            <div><strong>Status:</strong> Standby / Not provisioned</div>
            <div><strong>Live Ping:</strong> Unavailable</div>
          </div>
        </div>
      </div>

      {/* Telecom Regulatory Architecture Note */}
      <div className="admin-card">
        <div className="admin-card__title" style={{ marginBottom: 8 }}>
          TRAI Telephony Infrastructure Standards
        </div>
        <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
          Under Indian Department of Telecommunications (DoT) and Telecom Regulatory Authority of India (TRAI) directives, telecalling infrastructure must observe strict National Do Not Call (NDNC / DND) scrubbing, commercial calling time restrictions (strictly 09:00 to 20:00 IST for promotional turn sequences), and designated 140-series sender headers. The platform automatically enforces these boundaries across all customer workspaces.
        </p>
      </div>
    </div>
  );
};

export default AdminPlatformHealthSection;
