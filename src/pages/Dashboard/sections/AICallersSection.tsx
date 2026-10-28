import React, { useState } from 'react';
import { Bot, Plus, PhoneCall, Trash2, Globe, Volume2, PhoneForwarded } from 'lucide-react';
import { useDashboard } from '../../../context/DashboardContext';
import type { AICaller } from '../../../types/dashboard';

interface AICallersSectionProps {
  onOpenCreateCaller: () => void;
}

const AICallersSection: React.FC<AICallersSectionProps> = ({ onOpenCreateCaller }) => {
  const { callers, deleteCaller, addCallRecord } = useDashboard();
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [simulatingCallerId, setSimulatingCallerId] = useState<string | null>(null);
  const [simulationStatus, setSimulationStatus] = useState<string>('');

  const filteredCallers = selectedLanguage === 'All'
    ? callers
    : callers.filter((c) => c.language === selectedLanguage);

  const handleTestCall = async (caller: AICaller) => {
    setSimulatingCallerId(caller.id);
    setSimulationStatus('Dialing test number (+91)...');

    await new Promise((r) => setTimeout(r, 1200));
    setSimulationStatus('Call connected. Streaming greeting...');

    await new Promise((r) => setTimeout(r, 1500));
    setSimulationStatus('Simulating AI voice interaction & response...');

    await new Promise((r) => setTimeout(r, 1200));

    // Save test call into history so user can inspect it immediately!
    addCallRecord({
      callerName: `${caller.name} (${caller.language})`,
      leadName: 'Self Test Simulation',
      leadPhone: '+91 99999 00000',
      campaignName: 'Manual Persona Test',
      durationSeconds: 42,
      outcome: 'qualified',
      sentiment: 'positive',
      startedAt: 'Just now',
      callSummary: `Placed a test verification call using ${caller.name}. Verified opening prompt in ${caller.language} with <650ms latency.`,
      actionItems: ['Persona voice quality verified', 'Opening greeting confirmed'],
      transcript: [
        {
          speaker: 'AI Caller',
          text: caller.openingGreeting,
          timestamp: '00:02',
        },
        {
          speaker: 'Customer',
          text: 'Hello, yes I can hear you clearly. Testing the voice quality.',
          timestamp: '00:08',
        },
        {
          speaker: 'AI Caller',
          text: 'Thank you for testing! My speech models are responding with sub-second latency in ' + caller.language + '.',
          timestamp: '00:14',
        },
      ],
    });

    setSimulationStatus('Test call complete! Logged in Call History.');
    setTimeout(() => {
      setSimulatingCallerId(null);
      setSimulationStatus('');
    }, 1800);
  };

  return (
    <div>
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">AI Telecalling Agents</h1>
          <p className="dash-page-sub">
            Configure conversational AI employees with regional Indian language accents, domain prompts, and human escalation rules.
          </p>
        </div>

        <button type="button" className="btn btn--primary" onClick={onOpenCreateCaller}>
          <Plus size={16} />
          Create AI Caller
        </button>
      </div>

      {/* Language filter pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 20 }}>
        {['All', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Marathi', 'Indian English'].map((lang) => (
          <button
            key={lang}
            type="button"
            className={`language-chip-btn ${selectedLanguage === lang ? 'active' : ''}`}
            onClick={() => setSelectedLanguage(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {filteredCallers.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {filteredCallers.map((caller) => (
            <div
              key={caller.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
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
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Bot size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#12172A' }}>
                        {caller.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                        <Globe size={11} /> {caller.language}
                        <span>•</span>
                        <Volume2 size={11} /> {caller.voiceTone} ({caller.voiceGender})
                      </div>
                    </div>
                  </div>

                  <span className="status-pill status-pill--ready">
                    {caller.status}
                  </span>
                </div>

                <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5, marginBottom: 14 }}>
                  <strong>Objective:</strong> {caller.purpose}
                </div>

                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: 10, fontSize: '0.8rem', color: '#1e293b', marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', color: '#64748B', letterSpacing: '0.05em', marginBottom: 4 }}>
                    Opening Greeting
                  </div>
                  <div style={{ fontStyle: 'italic' }}>
                    "{caller.openingGreeting}"
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#64748B', marginBottom: 16 }}>
                  <PhoneForwarded size={12} color="#206FFF" />
                  <span>Escalation: <strong>{caller.transferNumber}</strong></span>
                </div>
              </div>

              {simulatingCallerId === caller.id ? (
                <div style={{ padding: 10, background: '#eff6ff', borderRadius: 8, fontSize: '0.8rem', color: '#1d4ed8', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="backend-indicator-dot" style={{ backgroundColor: '#206FFF', animation: 'pulse 1s infinite' }} />
                  <span>{simulationStatus}</span>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 8, borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    style={{ flex: 1, padding: '6px 12px', minHeight: 36, fontSize: '0.8rem' }}
                    onClick={() => handleTestCall(caller)}
                  >
                    <PhoneCall size={13} color="#206FFF" />
                    Place Test Call
                  </button>
                  <button
                    type="button"
                    style={{ padding: '6px 10px', background: 'none', border: '1px solid #fee2e2', color: '#dc2626', borderRadius: 6, cursor: 'pointer' }}
                    onClick={() => deleteCaller(caller.id)}
                    aria-label="Delete caller persona"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="dash-card">
          <div className="dash-empty-state">
            <div className="dash-empty-icon">
              <Bot size={26} />
            </div>
            <div className="dash-empty-title">
              {selectedLanguage === 'All' ? 'No AI Callers configured yet' : `No callers found in ${selectedLanguage}`}
            </div>
            <p className="dash-empty-desc">
              AI Callers are virtual phone representatives tailored to your business rules. Create a caller in your target regional language to begin automating calls.
            </p>
            <button type="button" className="btn btn--primary" onClick={onOpenCreateCaller}>
              <Plus size={16} />
              Create your first AI Caller
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AICallersSection;
