import React, { useState } from 'react';
import { X, Bot, ArrowRight, Volume2 } from 'lucide-react';
import type { IndianLanguage, AICaller } from '../../../types/dashboard';

interface CreateCallerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (caller: Omit<AICaller, 'id' | 'createdAt'>) => void;
}

const LANGUAGES: IndianLanguage[] = [
  'Hindi',
  'Telugu',
  'Tamil',
  'Kannada',
  'Malayalam',
  'Marathi',
  'Indian English',
];

const TONES: Array<'Professional' | 'Empathetic' | 'Conversational' | 'Energetic'> = [
  'Professional',
  'Empathetic',
  'Conversational',
  'Energetic',
];

const CreateCallerModal: React.FC<CreateCallerModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<IndianLanguage>('Hindi');
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>('female');
  const [voiceTone, setVoiceTone] = useState<'Professional' | 'Empathetic' | 'Conversational' | 'Energetic'>('Professional');
  const [purpose, setPurpose] = useState('');
  const [openingGreeting, setOpeningGreeting] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [transferNumber, setTransferNumber] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      language,
      voiceGender,
      voiceTone,
      purpose: purpose.trim() || 'General telecalling inquiry handling',
      openingGreeting: openingGreeting.trim() || 'Namaste! Main Nusums se bol raha hoon.',
      systemPrompt: systemPrompt.trim() || 'You are an AI telecalling assistant. Answer queries politely and qualify buyer interest.',
      transferNumber: transferNumber.trim() || '+91 98000 00000',
      status: 'ready',
    });

    onClose();
  };

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="create-caller-title">
      <div className="auth-modal-content" style={{ maxWidth: 560, maxHeight: '90vh', overflowY: 'auto' }}>
        <button className="auth-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ padding: 10, background: 'rgba(32, 111, 255, 0.1)', color: '#206FFF', borderRadius: '50%' }}>
            <Bot size={22} />
          </div>
          <div>
            <h2 id="create-caller-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
              Create AI Telecaller
            </h2>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
              Configure voice persona, language, script rules, and human escalation
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label className="auth-label" htmlFor="caller-name">Caller Persona Name</label>
            <input
              id="caller-name"
              type="text"
              className="auth-input"
              placeholder="e.g. Priya — Speed-to-Lead Executive"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="auth-field">
              <label className="auth-label" htmlFor="caller-lang">Operating Language</label>
              <select
                id="caller-lang"
                className="onboarding-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="caller-tone">Voice Tone</label>
              <select
                id="caller-tone"
                className="onboarding-select"
                value={voiceTone}
                onChange={(e) => setVoiceTone(e.target.value as any)}
              >
                {TONES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label">Voice Gender</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {(['female', 'male'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`language-chip-btn ${voiceGender === g ? 'active' : ''}`}
                  style={{ flex: 1, textTransform: 'capitalize' }}
                  onClick={() => setVoiceGender(g)}
                >
                  <Volume2 size={13} style={{ display: 'inline', marginRight: 6 }} />
                  {g} Voice
                </button>
              ))}
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="caller-purpose">Objective & Purpose</label>
            <input
              id="caller-purpose"
              type="text"
              className="auth-input"
              placeholder="e.g. Call leads within 60s of form fill and verify budget"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="caller-greeting">Opening Greeting</label>
            <input
              id="caller-greeting"
              type="text"
              className="auth-input"
              placeholder="e.g. Namaste, main Nusums se Priya bol rahi hoon..."
              value={openingGreeting}
              onChange={(e) => setOpeningGreeting(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="caller-instructions">
              Job Instructions & Objection Handling
            </label>
            <textarea
              id="caller-instructions"
              className="auth-input"
              style={{ height: 80, padding: 10, resize: 'vertical' }}
              placeholder="Describe what to ask, what information to capture, and how to respond if the customer is busy or asks technical pricing questions."
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="caller-transfer">
              Human Escalation Phone Number
            </label>
            <div className="auth-input-wrapper">
              <input
                id="caller-transfer"
                type="tel"
                className="auth-input"
                placeholder="+91 98200 12345"
                value={transferNumber}
                onChange={(e) => setTransferNumber(e.target.value)}
              />
            </div>
            <span style={{ fontSize: 11, color: '#64748B' }}>
              Transfers the call smoothly to your human agent if caller demands complex pricing or human consultation.
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Create AI Caller
              <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCallerModal;
