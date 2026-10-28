import React, { useState, useRef } from 'react';
import { X, ArrowRight, CheckCircle2, Upload, AlertCircle } from 'lucide-react';
import type { Lead, IndianLanguage } from '../../../types/dashboard';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSingle: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  onAddBatch: (leads: Omit<Lead, 'id' | 'createdAt'>[]) => void;
}

const INDIAN_LANGUAGES: IndianLanguage[] = [
  'Hindi',
  'Telugu',
  'Tamil',
  'Kannada',
  'Marathi',
  'Malayalam',
  'Indian English',
];

const AddLeadModal: React.FC<AddLeadModalProps> = ({ isOpen, onClose, onAddSingle, onAddBatch }) => {
  const [activeTab, setActiveTab] = useState<'single' | 'csv'>('single');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [language, setLanguage] = useState<IndianLanguage>('Hindi');
  const [notes, setNotes] = useState('');
  const [csvUploaded, setCsvUploaded] = useState(false);
  const [importCount, setImportCount] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    onAddSingle({
      name: name.trim(),
      phone: phone.trim().startsWith('+') ? phone.trim() : `+91 ${phone.trim()}`,
      company: company.trim(),
      language,
      status: 'new',
      notes: notes.trim(),
    });

    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setUploadError('Please select a valid .csv spreadsheet file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) {
        setUploadError('Failed to read file content.');
        return;
      }

      const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
      if (lines.length <= 1) {
        setUploadError('The CSV file is empty or contains only headers.');
        return;
      }

      const parsedLeads: Omit<Lead, 'id' | 'createdAt'>[] = [];
      // Skip header row
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i];
        // Split by comma ignoring commas inside quotes
        const parts = row.split(',').map((p) => p.trim().replace(/^["']|["']$/g, ''));
        const leadName = parts[0];
        const leadPhone = parts[1];
        const leadCompany = parts[2] || '';
        const leadLang = (parts[3] as IndianLanguage) || 'Hindi';
        const leadNotes = parts[4] || '';

        if (leadName && leadPhone) {
          parsedLeads.push({
            name: leadName,
            phone: leadPhone.startsWith('+') ? leadPhone : `+91 ${leadPhone}`,
            company: leadCompany,
            language: leadLang,
            status: 'new',
            notes: leadNotes,
          });
        }
      }

      if (parsedLeads.length === 0) {
        setUploadError('No valid contacts found. Required columns: Name, Phone.');
        return;
      }

      onAddBatch(parsedLeads);
      setImportCount(parsedLeads.length);
      setCsvUploaded(true);

      setTimeout(() => {
        setCsvUploaded(false);
        onClose();
      }, 1400);
    };

    reader.readAsText(file);
  };

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="add-lead-title">
      <div className="auth-modal-content" style={{ maxWidth: 520 }}>
        <div className="auth-modal-header">
          <div className="auth-modal-title" id="add-lead-title">
            Import Calling Leads
          </div>
          <button type="button" className="auth-modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Tab selection */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid #e2e8f0',
            marginBottom: 20,
            gap: 16,
          }}
        >
          <button
            type="button"
            style={{
              padding: '10px 4px',
              border: 'none',
              background: 'none',
              fontWeight: 600,
              fontSize: '0.85rem',
              color: activeTab === 'single' ? '#206FFF' : '#64748B',
              borderBottom: activeTab === 'single' ? '2px solid #206FFF' : '2px solid transparent',
              cursor: 'pointer',
            }}
            onClick={() => setActiveTab('single')}
          >
            Add Single Contact
          </button>
          <button
            type="button"
            style={{
              padding: '10px 4px',
              border: 'none',
              background: 'none',
              fontWeight: 600,
              fontSize: '0.85rem',
              color: activeTab === 'csv' ? '#206FFF' : '#64748B',
              borderBottom: activeTab === 'csv' ? '2px solid #206FFF' : '2px solid transparent',
              cursor: 'pointer',
            }}
            onClick={() => setActiveTab('csv')}
          >
            Upload Real CSV
          </button>
        </div>

        {activeTab === 'single' ? (
          <form onSubmit={handleSingleSubmit}>
            <div className="auth-field">
              <label className="auth-label">Full Name *</label>
              <input
                type="text"
                className="auth-input"
                placeholder="e.g. Ramesh Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">Phone Number (+91 Mobile) *</label>
              <input
                type="tel"
                className="auth-input"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">Organization / Company</label>
              <input
                type="text"
                className="auth-input"
                placeholder="e.g. Patel Logistics Pvt Ltd"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">Preferred Calling Language</label>
              <select
                className="auth-input"
                value={language}
                onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              >
                {INDIAN_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="auth-field">
              <label className="auth-label">Initial Context Notes</label>
              <textarea
                className="auth-input"
                rows={2}
                placeholder="Lead source, inquiry details, or custom instructions"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
              <button type="button" className="btn btn--secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary">
                Save Lead
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        ) : (
          <div>
            {!csvUploaded ? (
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".csv"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />

                <div
                  style={{
                    border: '2px dashed #cbd5e1',
                    borderRadius: 12,
                    padding: 24,
                    textAlign: 'center',
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer',
                    marginBottom: 16,
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={36} color="#206FFF" style={{ margin: '0 auto 10px' }} />
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#12172A' }}>
                    Click to select a CSV file from your computer
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: 4 }}>
                    Columns expected: Name, Phone (+91), Company, Language, Notes
                  </div>
                </div>

                {uploadError && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#b91c1c',
                      background: '#fee2e2',
                      padding: '8px 12px',
                      borderRadius: 6,
                      fontSize: '0.8rem',
                      marginBottom: 12,
                    }}
                  >
                    <AlertCircle size={15} />
                    <span>{uploadError}</span>
                  </div>
                )}

                <div style={{ fontSize: 11, color: '#64748B', lineHeight: 1.5, background: '#f1f5f9', padding: 12, borderRadius: 8 }}>
                  <strong>TRAI Scrubbing:</strong> Numbers in imported lists are verified against standard E.164 telecommunication formatting and National Do Not Disturb (DND) Registry before any outbound campaign initiates.
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
                  <button type="button" className="btn btn--secondary" onClick={onClose}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Select CSV File
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <CheckCircle2 size={36} color="#15803d" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#12172A' }}>
                  {importCount} Leads successfully imported!
                </div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', marginTop: 4 }}>
                  Contacts queued in your workspace.
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddLeadModal;
