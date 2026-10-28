import React, { useState } from 'react';
import {
  X,
  CreditCard,
  Lock,
  AlertCircle,
  Info
} from 'lucide-react';
import { useBilling } from '../../../context/BillingContext';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBackendModal?: () => void;
}

const PRESET_AMOUNTS = [1000, 2500, 5000, 10000, 25000];

const TopUpModal: React.FC<TopUpModalProps> = ({ isOpen, onClose }) => {
  const { config, requestTopUp } = useBilling();
  const [selectedAmount, setSelectedAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [useCustom, setUseCustom] = useState<boolean>(false);
  const [topUpNotice, setTopUpNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const effectiveAmount = useCustom ? Number(customAmount) || 0 : selectedAmount;
  const effectiveCredits = Math.round(effectiveAmount / config.creditToInrRatio);

  const handleInitiateTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const result = requestTopUp(effectiveAmount);
    setTopUpNotice(result.message);
  };

  return (
    <div
      className="auth-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="topup-modal-title"
    >
      <div className="auth-modal-content" style={{ maxWidth: 540 }}>
        <button className="auth-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div
            style={{
              padding: 10,
              background: 'rgba(32, 111, 255, 0.1)',
              color: '#206FFF',
              borderRadius: '50%',
            }}
          >
            <CreditCard size={22} />
          </div>
          <div>
            <h2 id="topup-modal-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: 0 }}>
              Add Calling Credits
            </h2>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
              1 Credit = ₹{config.creditToInrRatio.toFixed(2)} • 30-second block talk-time billing
            </span>
          </div>
        </div>

        {/* Preset Amount Selector */}
        <form onSubmit={handleInitiateTopUp}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#12172A', marginBottom: 8 }}>
              Select Recharge Package (₹ INR)
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: 8 }}>
              {PRESET_AMOUNTS.map((amt) => {
                const isChosen = !useCustom && selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setUseCustom(false);
                      setTopUpNotice(null);
                    }}
                    style={{
                      padding: '10px 8px',
                      borderRadius: 8,
                      border: isChosen ? '2px solid #206FFF' : '1px solid #CBD5E1',
                      background: isChosen ? 'rgba(32, 111, 255, 0.08)' : '#FFFFFF',
                      color: isChosen ? '#206FFF' : '#12172A',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      minHeight: 44,
                    }}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Amount Field */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#12172A', marginBottom: 6 }}>
              Or Enter Custom Amount (₹)
            </label>
            <div className="auth-input-wrapper">
              <input
                type="number"
                min="500"
                step="100"
                placeholder="e.g. 15000"
                className="auth-input"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setUseCustom(true);
                  setTopUpNotice(null);
                }}
                onFocus={() => setUseCustom(true)}
              />
            </div>
          </div>

          {/* Summary Box */}
          <div
            style={{
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: 10,
              padding: '12px 16px',
              marginBottom: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Total Credits to Credit
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#206FFF' }}>
                {effectiveCredits.toLocaleString('en-IN')} Credits
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Total Payable</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A' }}>
                ₹{effectiveAmount.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Policy Disclosure */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '0.74rem', color: '#64748B', lineHeight: 1.45, marginBottom: 20 }}>
            <Info size={14} color="#64748B" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Validity Policy:</strong> {config.creditsExpiryPolicy} Unused connected credits remain in your balance for {config.creditsExpiryMonths} months.
            </span>
          </div>

          {/* Notice Box if clicked */}
          {topUpNotice ? (
            <div
              style={{
                background: '#FEF3C7',
                border: '1px solid #F59E0B',
                borderRadius: 8,
                padding: '12px 14px',
                marginBottom: 16,
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <AlertCircle size={18} color="#B45309" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.82rem', color: '#92400E', marginBottom: 2 }}>
                  Direct Top-Up Integration
                </div>
                <div style={{ fontSize: '0.78rem', color: '#B45309', lineHeight: 1.5 }}>
                  {topUpNotice}
                </div>
              </div>
            </div>
          ) : null}

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="submit"
              className="btn btn--primary"
              style={{ flex: 1, minHeight: 44, justifyContent: 'center' }}
            >
              <Lock size={14} />
              <span>Proceed to Checkout</span>
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
              style={{ minHeight: 44 }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TopUpModal;
