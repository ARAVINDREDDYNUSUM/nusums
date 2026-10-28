import React, { useState } from 'react';
import { X, Play, Pause, FileText, CheckCircle2, Clock, User, Bot } from 'lucide-react';
import type { CallRecord } from '../../../types/dashboard';

interface CallTranscriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: CallRecord | null;
}

const CallTranscriptModal: React.FC<CallTranscriptModalProps> = ({ isOpen, onClose, record }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen || !record) return null;

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="transcript-modal-title">
      <div className="auth-modal-content" style={{ maxWidth: 680, maxHeight: '90vh', overflowY: 'auto' }}>
        <button className="auth-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ padding: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', borderRadius: '50%' }}>
            <FileText size={22} />
          </div>
          <div>
            <h2 id="transcript-modal-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
              Call Transcript & Outcome Review
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.8rem', color: '#64748B', marginTop: 2 }}>
              <span>{record.leadName} ({record.leadPhone})</span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={12} /> {record.durationFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Audio Player Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: '#12172A',
            color: '#FFFFFF',
            borderRadius: 10,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: '#206FFF',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? 'Pause call audio' : 'Play call audio'}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
            </button>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Audio Recording</div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                {isPlaying ? 'Simulating PCM 8kHz playback...' : 'Stereo dual-channel (Customer / AI Caller)'}
              </div>
            </div>
          </div>
          <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#79aeff' }}>
            {record.durationFormatted}
          </span>
        </div>

        {/* AI Summary Box */}
        <div style={{ padding: 14, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, marginBottom: 18 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#12172A', marginBottom: 4 }}>
            Executive Call Summary
          </div>
          <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>
            {record.callSummary}
          </p>

          {record.actionItems && record.actionItems.length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: '#64748B', letterSpacing: '0.05em', marginBottom: 6 }}>
                Automated Action Items & Next Steps
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {record.actionItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: '#15803d' }}>
                    <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Turn-by-turn Transcript */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#12172A', marginBottom: 10 }}>
            Dialogue Transcript ({record.transcript.length} turns)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {record.transcript.map((line, idx) => {
              const isAi = line.speaker === 'AI Caller';
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: isAi ? 'flex-start' : 'flex-end',
                    maxWidth: '85%',
                    background: isAi ? '#f1f5f9' : 'rgba(32, 111, 255, 0.08)',
                    border: isAi ? '1px solid #e2e8f0' : '1px solid rgba(32, 111, 255, 0.2)',
                    borderRadius: 10,
                    padding: '8px 12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, fontSize: '0.75rem', fontWeight: 600, color: isAi ? '#0f172a' : '#206FFF' }}>
                    {isAi ? <Bot size={12} /> : <User size={12} />}
                    <span>{line.speaker}</span>
                    <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 400 }}>{line.timestamp}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#1e293b', lineHeight: 1.45 }}>
                    {line.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn--primary" onClick={onClose}>
            Close Transcript
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallTranscriptModal;
