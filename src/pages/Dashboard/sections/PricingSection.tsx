import React, { useState } from 'react';
import {
  CreditCard,
  ShieldCheck,
  PhoneCall,
  FileText,
  AlertCircle,
  TrendingDown,
  RefreshCw,
  Plus,
  Sliders,
  Search,
  Check,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useBilling } from '../../../context/BillingContext';
import TopUpModal from '../modals/TopUpModal';

interface PricingSectionProps {
  onNavigate: (path: string) => void;
}

type BillingTab = 'overview' | 'credits' | 'transactions' | 'usage' | 'invoices';

const PricingSection: React.FC<PricingSectionProps> = ({ onNavigate }) => {
  const { workspace } = useAuth();
  const {
    config,
    updateConfig,
    balanceCredits,
    balanceInr,
    spendLast14DaysInr,
    lastTopUp,
    transactions,
    usageItems,
    gstSettings,
    updateGstSettings,
    invoices,
  } = useBilling();

  const [activeTab, setActiveTab] = useState<BillingTab>('overview');
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [showConfigEditor, setShowConfigEditor] = useState(false);

  // Editable config state
  const [stdRateInput, setStdRateInput] = useState(config.standardVoiceRatePerMin.toString());
  const [premRateInput, setPremRateInput] = useState(config.premiumVoiceRatePerMin.toString());
  const [blockSecInput, setBlockSecInput] = useState(config.billingBlockSeconds.toString());
  const [configSuccessMsg, setConfigSuccessMsg] = useState<string | null>(null);

  // Transactions filter
  const [txTypeFilter, setTxTypeFilter] = useState<string>('all');
  const [txSearchTerm, setTxSearchTerm] = useState('');

  // Usage search & filter
  const [usageSearchTerm, setUsageSearchTerm] = useState('');
  const [usageOutcomeFilter, setUsageOutcomeFilter] = useState('all');

  // GST form state
  const [gstinInput, setGstinInput] = useState(gstSettings.gstin || '');
  const [legalNameInput, setLegalNameInput] = useState(gstSettings.legalEntityName || workspace?.name || '');
  const [stateInput, setStateInput] = useState(gstSettings.registeredState || 'Maharashtra');
  const [billingAddressInput, setBillingAddressInput] = useState(gstSettings.billingAddress || '');
  const [gstSaveMsg, setGstSaveMsg] = useState<string | null>(null);

  // Filtered transactions
  const filteredTransactions = transactions.filter((tx) => {
    const matchesType = txTypeFilter === 'all' || tx.type === txTypeFilter;
    const matchesSearch =
      tx.referenceId.toLowerCase().includes(txSearchTerm.toLowerCase()) ||
      tx.description.toLowerCase().includes(txSearchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Filtered usage items
  const filteredUsage = usageItems.filter((item) => {
    const matchesOutcome =
      usageOutcomeFilter === 'all' ||
      (usageOutcomeFilter === 'connected' && item.calculation.isConnected) ||
      (usageOutcomeFilter === 'unanswered' && !item.calculation.isConnected);
    const matchesSearch =
      item.contactName.toLowerCase().includes(usageSearchTerm.toLowerCase()) ||
      item.contactPhone.includes(usageSearchTerm) ||
      item.callerName.toLowerCase().includes(usageSearchTerm.toLowerCase());
    return matchesOutcome && matchesSearch;
  });

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const newStd = parseFloat(stdRateInput);
    const newPrem = parseFloat(premRateInput);
    const newBlock = parseInt(blockSecInput, 10);

    if (newStd > 0 && newPrem > 0 && newBlock > 0) {
      updateConfig({
        standardVoiceRatePerMin: newStd,
        premiumVoiceRatePerMin: newPrem,
        billingBlockSeconds: newBlock,
      });
      setConfigSuccessMsg('Billing configuration updated in active session.');
      setTimeout(() => setConfigSuccessMsg(null), 2500);
    }
  };

  const handleSaveGst = (e: React.FormEvent) => {
    e.preventDefault();
    if (gstinInput.trim().length >= 10) {
      updateGstSettings({
        isConfigured: true,
        gstin: gstinInput.trim().toUpperCase(),
        legalEntityName: legalNameInput.trim(),
        registeredState: stateInput.trim(),
        billingAddress: billingAddressInput.trim(),
      });
      setGstSaveMsg('GSTIN entity registered. Invoices generated below.');
      setTimeout(() => setGstSaveMsg(null), 3000);
    } else {
      setGstSaveMsg('Please enter a valid GSTIN format (15 characters).');
    }
  };

  return (
    <div>
      {/* Top Header */}
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Pricing &amp; Telecalling Billing</h1>
          <p className="dash-page-sub">
            Manage calling credits, inspect itemized 30-second talk-time deductions, and review tax invoices.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => onNavigate('#contact')}
            style={{ minHeight: 38, fontSize: '0.8rem' }}
          >
            <span>Talk to Sales</span>
            <ArrowRight size={13} />
          </button>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setIsTopUpModalOpen(true)}
          >
            <Plus size={15} />
            Add Credits
          </button>
        </div>
      </div>

      {/* Verified Rate Card Engine Banner */}
      <div
        style={{
          background: '#EFF6FF',
          border: '1px solid #BFDBFE',
          borderRadius: 12,
          padding: '12px 18px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#206FFF',
              boxShadow: '0 0 8px #206FFF',
            }}
          />
          <span style={{ fontSize: '0.82rem', color: '#1E40AF', fontWeight: 600 }}>
            Central Billing Engine: Live Rate Cards Active (1 Credit = ₹1.00 • 30-sec block deduction • ₹0 unanswered)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: '0.74rem',
              color: '#1E40AF',
              background: '#DBEAFE',
              padding: '2px 8px',
              borderRadius: 4,
              fontWeight: 600,
            }}
          >
            INR Billing Standard
          </span>
        </div>
      </div>

      {/* Tabs Sub-Navigation */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          borderBottom: '1px solid #E2E8F0',
          marginBottom: 24,
          overflowX: 'auto',
          paddingBottom: 4,
          scrollbarWidth: 'none',
        }}
      >
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'credits', label: 'Credits & Top-Up' },
          { id: 'transactions', label: `Transactions (${transactions.length})` },
          { id: 'usage', label: `Usage Breakdown (${usageItems.length})` },
          { id: 'invoices', label: 'GST & Invoices' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as BillingTab)}
              style={{
                padding: '10px 18px',
                borderRadius: '8px 8px 0 0',
                border: 'none',
                background: isActive ? '#FFFFFF' : 'transparent',
                color: isActive ? '#206FFF' : '#64748B',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.86rem',
                cursor: 'pointer',
                borderBottom: isActive ? '2px solid #206FFF' : '2px solid transparent',
                transition: 'all 0.15s ease',
                whiteSpace: 'nowrap',
                minHeight: 44,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* TAB 1: OVERVIEW */}
      {/* ========================================================= */}
      {activeTab === 'overview' && (
        <div>
          {/* Top 4 KPI Metrics */}
          <div className="dash-stats-grid">
            <div className="dash-stat-card">
              <div className="dash-stat-top">
                <span>Credit Balance</span>
                <CreditCard size={16} color="#206FFF" />
              </div>
              <div className="dash-stat-val" style={{ color: '#206FFF' }}>
                {balanceCredits.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="dash-stat-sub">
                ₹{balanceInr.toLocaleString('en-IN', { minimumFractionDigits: 2 })} available balance
              </div>
            </div>

            <div className="dash-stat-card">
              <div className="dash-stat-top">
                <span>14-Day Call Spend</span>
                <TrendingDown size={16} color="#DC2626" />
              </div>
              <div className="dash-stat-val">
                ₹{spendLast14DaysInr.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              <div className="dash-stat-sub">
                {usageItems.length} call attempts evaluated
              </div>
            </div>

            <div className="dash-stat-card">
              <div className="dash-stat-top">
                <span>Last Top-Up</span>
                <RefreshCw size={16} color="#059669" />
              </div>
              <div className="dash-stat-val" style={{ fontSize: '1.45rem', color: '#12172A' }}>
                {lastTopUp ? `₹${lastTopUp.amountInr.toLocaleString('en-IN')}` : 'None'}
              </div>
              <div className="dash-stat-sub">
                {lastTopUp ? lastTopUp.referenceId : 'No recharge logged'}
              </div>
            </div>

            <div className="dash-stat-card">
              <div className="dash-stat-top">
                <span>Active Rate Card</span>
                <Sliders size={16} color="#475569" />
              </div>
              <div className="dash-stat-val" style={{ fontSize: '1.45rem' }}>
                ₹{config.standardVoiceRatePerMin.toFixed(2)} / min
              </div>
              <div className="dash-stat-sub">
                30s pulse • ₹{config.unansweredCallCost.toFixed(2)} for unanswered
              </div>
            </div>
          </div>

          {/* Quick Rate Card Box */}
          <div className="dash-card" style={{ marginBottom: 24 }}>
            <div className="dash-card-header">
              <div>
                <div className="dash-card-title">Nusums Official Telecalling Rate Card</div>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  Centralized billing rules applied deterministically across all campaigns
                </span>
              </div>

              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setShowConfigEditor(!showConfigEditor)}
                style={{ minHeight: 36, padding: '4px 12px', fontSize: '0.78rem' }}
              >
                <Sliders size={13} />
                <span>{showConfigEditor ? 'Hide Rate Editor' : 'Edit Billing Parameters'}</span>
              </button>
            </div>

            {/* Editable Configuration Accordion */}
            {showConfigEditor && (
              <div style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', padding: 20 }}>
                <form onSubmit={handleSaveConfig}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#12172A', marginBottom: 6 }}>
                    Central Configuration Settings (In-Memory Override)
                  </div>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', marginBottom: 14 }}>
                    Adjust telecalling voice rates or pulse block size. All call deductions and usage breakdown update instantly.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 14 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, color: '#12172A', marginBottom: 4 }}>
                        Standard Voice Rate (₹ / min)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        className="auth-input"
                        style={{ height: 38 }}
                        value={stdRateInput}
                        onChange={(e) => setStdRateInput(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, color: '#12172A', marginBottom: 4 }}>
                        Premium Voice Rate (₹ / min)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        className="auth-input"
                        style={{ height: 38 }}
                        value={premRateInput}
                        onChange={(e) => setPremRateInput(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, color: '#12172A', marginBottom: 4 }}>
                        Billing Block Size (Seconds)
                      </label>
                      <input
                        type="number"
                        step="1"
                        className="auth-input"
                        style={{ height: 38 }}
                        value={blockSecInput}
                        onChange={(e) => setBlockSecInput(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {configSuccessMsg && (
                    <div style={{ fontSize: '0.78rem', color: '#059669', marginBottom: 10, fontWeight: 600 }}>
                      ✓ {configSuccessMsg}
                    </div>
                  )}

                  <button type="submit" className="btn btn--primary" style={{ minHeight: 38, fontSize: '0.8rem' }}>
                    Save &amp; Recalculate
                  </button>
                </form>
              </div>
            )}

            {/* Rate Cards Grid */}
            <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
              {/* Standard Voice */}
              <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#206FFF' }}>
                    Standard Voice Engine
                  </span>
                  <span className="status-pill status-pill--connected">Active</span>
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#12172A' }}>
                  ₹{config.standardVoiceRatePerMin.toFixed(2)}{' '}
                  <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 400 }}>/ min</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem', color: '#475569' }}>
                  <li>• <strong>30-sec billing pulse:</strong> &le;30s = 0.5 min (₹{(config.standardVoiceRatePerMin * 0.5).toFixed(2)})</li>
                  <li>• <strong>40-sec call:</strong> 2 blocks = 1.0 min (₹{config.standardVoiceRatePerMin.toFixed(2)})</li>
                  <li>• Natural Indian accents (Hindi, Telugu, Tamil, Marathi)</li>
                  <li>• Sub-600ms speech synthesis response</li>
                </ul>
              </div>

              {/* Premium Voice */}
              <div style={{ background: '#FFFFFF', border: '1.5px solid #206FFF', borderRadius: 12, padding: 18, position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#206FFF' }}>
                    Premium Ultra-Low Latency
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#206FFF', background: '#EFF6FF', padding: '2px 8px', borderRadius: 999 }}>
                    Recommended
                  </span>
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#12172A' }}>
                  ₹{config.premiumVoiceRatePerMin.toFixed(2)}{' '}
                  <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 400 }}>/ min</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem', color: '#475569' }}>
                  <li>• <strong>30-sec billing pulse:</strong> &le;30s = 0.5 min (₹{(config.premiumVoiceRatePerMin * 0.5).toFixed(2)})</li>
                  <li>• <strong>40-sec call:</strong> 2 blocks = 1.0 min (₹{config.premiumVoiceRatePerMin.toFixed(2)})</li>
                  <li>• Deep colloquial Indian English &amp; multilingual prosody</li>
                  <li>• Sub-450ms human-grade interruption response</li>
                </ul>
              </div>

              {/* Zero-Charge Policy */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669', marginBottom: 8 }}>
                  Zero-Waste Guarantee
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#059669' }}>
                  ₹0.00{' '}
                  <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 400 }}>unconnected</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem', color: '#475569' }}>
                  <li>• Unanswered, busy, or ringing-only calls cost ₹0</li>
                  <li>• No setup, signup, or monthly minimum fees</li>
                  <li>• Inbound connected calls billed at selected voice rate</li>
                  <li>• Credits valid for {config.creditsExpiryMonths} months from top-up</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: CREDITS & TOP-UP */}
      {/* ========================================================= */}
      {activeTab === 'credits' && (
        <div>
          <div className="dash-card" style={{ marginBottom: 24 }}>
            <div className="dash-card-header">
              <div>
                <div className="dash-card-title">Calling Credits Account</div>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  1 Credit = ₹1.00 • Unified credit ledger for automated voice processing
                </span>
              </div>

              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setIsTopUpModalOpen(true)}
              >
                <Plus size={15} />
                Recharge Credits
              </button>
            </div>

            <div style={{ padding: 24 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 20,
                  marginBottom: 24,
                }}
              >
                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Available Credits
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: '#206FFF', margin: '4px 0' }}>
                    {balanceCredits.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#12172A', fontWeight: 600 }}>
                    Equivalent to ₹{balanceInr.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                </div>

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Estimated Calling Time Remaining
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: '#12172A', margin: '4px 0' }}>
                    ~{Math.floor(balanceCredits / config.standardVoiceRatePerMin)} mins
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                    Based on Standard Voice rate (₹{config.standardVoiceRatePerMin.toFixed(2)}/min)
                  </div>
                </div>

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Approved Validity Policy
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', margin: '6px 0' }}>
                    {config.creditsExpiryMonths} Months Validity
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: 1.45 }}>
                    {config.creditsExpiryPolicy}
                  </div>
                </div>
              </div>

              {/* Recharge Packages Grid */}
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#12172A', marginBottom: 12 }}>
                Standard Recharge Packages
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 14,
                  marginBottom: 24,
                }}
              >
                {[
                  { inr: 1000, credits: 1000, estMins: 200, label: 'Starter Test' },
                  { inr: 5000, credits: 5000, estMins: 1000, label: 'Pilot Batch', popular: true },
                  { inr: 10000, credits: 10000, estMins: 2000, label: 'Growth Run' },
                  { inr: 25000, credits: 25000, estMins: 5000, label: 'Campaign Scale' },
                ].map((pkg) => (
                  <div
                    key={pkg.inr}
                    style={{
                      border: pkg.popular ? '2px solid #206FFF' : '1px solid #E2E8F0',
                      borderRadius: 12,
                      padding: 16,
                      background: pkg.popular ? '#F9FBFF' : '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      {pkg.popular && (
                        <span style={{ fontSize: 9, fontWeight: 700, color: '#206FFF', background: '#EFF6FF', padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Most Popular
                        </span>
                      )}
                      <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#12172A', marginTop: pkg.popular ? 4 : 0 }}>
                        ₹{pkg.inr.toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#206FFF', fontWeight: 600 }}>
                        {pkg.credits.toLocaleString('en-IN')} Credits
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: 4 }}>
                        ~{pkg.estMins} calling minutes
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => setIsTopUpModalOpen(true)}
                      style={{ marginTop: 14, minHeight: 36, fontSize: '0.8rem', justifyContent: 'center' }}
                    >
                      Top Up ₹{pkg.inr.toLocaleString('en-IN')}
                    </button>
                  </div>
                ))}
              </div>

              {/* Payment Gateway Status Card */}
              <div
                style={{
                  background: '#F8FAFC',
                  border: '1px dashed #CBD5E1',
                  borderRadius: 12,
                  padding: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#12172A' }}>
                    Payment Methods & Invoicing
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: 2 }}>
                    Supports corporate bank wire / RTGS, online payments, and formal tax invoices with input tax credit.
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => onNavigate('#contact')}
                  style={{ minHeight: 38, fontSize: '0.8rem' }}
                >
                  <CreditCard size={14} />
                  <span>Contact Billing Support</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: TRANSACTIONS LEDGER */}
      {/* ========================================================= */}
      {activeTab === 'transactions' && (
        <div className="dash-card">
          <div className="dash-card-header">
            <div>
              <div className="dash-card-title">Billing Transactions Ledger</div>
              <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                Complete audit trail distinguishing top-ups, connected call talk-time deductions, and refunds
              </span>
            </div>

            {/* Filter & Search */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="auth-input-wrapper" style={{ width: 220 }}>
                <input
                  type="text"
                  placeholder="Search reference or description..."
                  className="auth-input"
                  style={{ height: 36, paddingLeft: 32, fontSize: '0.78rem' }}
                  value={txSearchTerm}
                  onChange={(e) => setTxSearchTerm(e.target.value)}
                />
                <Search size={14} color="#94A3B8" style={{ position: 'absolute', left: 10 }} />
              </div>

              <select
                className="onboarding-select"
                style={{ width: 'auto', height: 36, fontSize: '0.78rem' }}
                value={txTypeFilter}
                onChange={(e) => setTxTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="topup">Top-Ups Only</option>
                <option value="call_deduction">Call Deductions</option>
                <option value="refund">Refunds</option>
              </select>
            </div>
          </div>

          {filteredTransactions.length > 0 ? (
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Reference ID</th>
                    <th>Date &amp; Time</th>
                    <th>Transaction Type</th>
                    <th>Description</th>
                    <th>Amount (₹ / Credits)</th>
                    <th>Balance After</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...filteredTransactions].reverse().map((tx) => {
                    const isCredit = tx.amountCredits > 0;
                    return (
                      <tr key={tx.id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.8rem' }}>
                          {tx.referenceId}
                        </td>
                        <td style={{ fontSize: '0.8rem', color: '#64748B' }}>
                          {new Date(tx.timestamp).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </td>
                        <td>
                          <span
                            className="status-pill"
                            style={{
                              background:
                                tx.type === 'topup'
                                  ? '#DCFCE7'
                                  : tx.type === 'refund'
                                  ? '#FEF3C7'
                                  : '#F1F5F9',
                              color:
                                tx.type === 'topup'
                                  ? '#15803D'
                                  : tx.type === 'refund'
                                  ? '#B45309'
                                  : '#334155',
                            }}
                          >
                            {tx.type === 'topup'
                              ? 'Top-Up'
                              : tx.type === 'refund'
                              ? 'Refund'
                              : 'Call Deduction'}
                          </span>
                        </td>
                        <td style={{ fontSize: '0.82rem', color: '#1E293B' }}>{tx.description}</td>
                        <td
                          style={{
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            color: isCredit ? '#15803D' : '#DC2626',
                          }}
                        >
                          {isCredit ? '+' : ''}₹{Math.abs(tx.amountInr).toFixed(2)}{' '}
                          <span style={{ fontSize: '0.74rem', fontWeight: 500 }}>
                            ({isCredit ? '+' : ''}
                            {tx.amountCredits.toFixed(2)} cr)
                          </span>
                        </td>
                        <td style={{ fontWeight: 600, fontSize: '0.82rem', color: '#12172A' }}>
                          ₹{tx.balanceAfter.toFixed(2)}
                        </td>
                        <td>
                          <span className="status-pill status-pill--connected">
                            {tx.status}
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
                <FileText size={26} />
              </div>
              <div className="dash-empty-title">No transactions found</div>
              <p className="dash-empty-desc">
                No billing entries match the selected filter or search term.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: USAGE BREAKDOWN */}
      {/* ========================================================= */}
      {activeTab === 'usage' && (
        <div className="dash-card">
          <div className="dash-card-header">
            <div>
              <div className="dash-card-title">Itemized Call Usage &amp; Calculation Audit</div>
              <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                Every connected call is evaluated in transparent 30-second billing increments
              </span>
            </div>

            {/* Filter & Search */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="auth-input-wrapper" style={{ width: 220 }}>
                <input
                  type="text"
                  placeholder="Search contact, phone or caller..."
                  className="auth-input"
                  style={{ height: 36, paddingLeft: 32, fontSize: '0.78rem' }}
                  value={usageSearchTerm}
                  onChange={(e) => setUsageSearchTerm(e.target.value)}
                />
                <Search size={14} color="#94A3B8" style={{ position: 'absolute', left: 10 }} />
              </div>

              <select
                className="onboarding-select"
                style={{ width: 'auto', height: 36, fontSize: '0.78rem' }}
                value={usageOutcomeFilter}
                onChange={(e) => setUsageOutcomeFilter(e.target.value)}
              >
                <option value="all">All Calls</option>
                <option value="connected">Connected Only (Billed)</option>
                <option value="unanswered">Unanswered / Ringing (₹0)</option>
              </select>
            </div>
          </div>

          {filteredUsage.length > 0 ? (
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Contact &amp; Caller</th>
                    <th>Voice Tier</th>
                    <th>Call Status</th>
                    <th>Raw Duration</th>
                    <th>Billed Blocks (30s pulse)</th>
                    <th>Transparent Calculation Formula</th>
                    <th>Deduction</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsage.map((item) => {
                    const isBilled = item.calculation.totalCredits > 0;
                    return (
                      <tr key={item.id}>
                        <td>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{item.contactName}</div>
                          <div style={{ fontSize: '0.74rem', color: '#64748B', fontFamily: 'monospace' }}>
                            {item.contactPhone} • {item.callerName}
                          </div>
                        </td>

                        <td>
                          <span
                            className="status-pill"
                            style={{
                              background: item.voiceTier === 'premium' ? 'rgba(32, 111, 255, 0.1)' : '#F1F5F9',
                              color: item.voiceTier === 'premium' ? '#206FFF' : '#475569',
                            }}
                          >
                            {item.voiceTier === 'premium' ? 'Premium (₹6.80/m)' : 'Standard (₹5.00/m)'}
                          </span>
                        </td>

                        <td>
                          <span
                            className="status-pill"
                            style={{
                              background: item.calculation.isConnected ? '#DCFCE7' : '#F1F5F9',
                              color: item.calculation.isConnected ? '#15803D' : '#475569',
                            }}
                          >
                            {item.outcome.replace('_', ' ')}
                          </span>
                        </td>

                        <td style={{ fontSize: '0.82rem', fontFamily: 'monospace' }}>
                          {item.durationFormatted} ({item.durationSeconds}s)
                        </td>

                        <td style={{ fontSize: '0.82rem' }}>
                          {item.calculation.isConnected ? (
                            <span>
                              <strong>{item.calculation.billedBlocks} block{item.calculation.billedBlocks > 1 ? 's' : ''}</strong>{' '}
                              ({item.calculation.billedMinutes.toFixed(1)} min)
                            </span>
                          ) : (
                            <span style={{ color: '#94A3B8' }}>0 blocks</span>
                          )}
                        </td>

                        <td style={{ fontSize: '0.78rem', color: '#1E293B', fontFamily: 'monospace' }}>
                          {item.calculation.calculationExplanation}
                        </td>

                        <td style={{ fontWeight: 700, fontSize: '0.85rem', color: isBilled ? '#DC2626' : '#059669' }}>
                          {isBilled ? `-₹${item.calculation.totalInr.toFixed(2)}` : '₹0.00'}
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
                <PhoneCall size={26} />
              </div>
              <div className="dash-empty-title">No call usage data recorded</div>
              <p className="dash-empty-desc">
                Call records with verified talk time will appear here with complete block-by-block calculation auditing.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 5: GST / INVOICES */}
      {/* ========================================================= */}
      {activeTab === 'invoices' && (
        <div>
          {/* Status Banner */}
          <div
            style={{
              background: gstSettings.isConfigured ? '#F0FDF4' : '#FFFBEB',
              border: gstSettings.isConfigured ? '1px solid #BBF7D0' : '1px solid #FDE68A',
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            {gstSettings.isConfigured ? (
              <ShieldCheck size={22} color="#059669" style={{ flexShrink: 0 }} />
            ) : (
              <AlertCircle size={22} color="#D97706" style={{ flexShrink: 0 }} />
            )}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: gstSettings.isConfigured ? '#166534' : '#92400E',
                }}
              >
                {gstSettings.isConfigured
                  ? `GST Entity Configured: ${gstSettings.legalEntityName} (GSTIN: ${gstSettings.gstin})`
                  : 'GST Registration & Tax Invoicing: Inactive'}
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: gstSettings.isConfigured ? '#15803D' : '#B45309',
                  marginTop: 2,
                }}
              >
                {gstSettings.isConfigured
                  ? `SAC Code 9984 applied. Compliant Indian B2B tax invoices generated for monthly telecalling expenditures.`
                  : `Invoices and GST credit details (CGST + SGST or IGST) are shown only after providing verified legal entity GSTIN and registered state settings.`}
              </div>
            </div>
          </div>

          {/* GST Configuration Form */}
          <div className="dash-card" style={{ marginBottom: 24 }}>
            <div className="dash-card-header">
              <div>
                <div className="dash-card-title">Tax Profile &amp; GSTIN Settings</div>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  Required by Indian Ministry of Finance for B2B input tax credit (ITC)
                </span>
              </div>
            </div>

            <div style={{ padding: 24 }}>
              <form onSubmit={handleSaveGst}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  <div className="auth-field">
                    <label className="auth-label">15-Digit GSTIN</label>
                    <input
                      type="text"
                      className="auth-input"
                      placeholder="e.g. 27AAAAA0000A1Z5"
                      value={gstinInput}
                      onChange={(e) => setGstinInput(e.target.value)}
                      maxLength={15}
                      required
                    />
                  </div>

                  <div className="auth-field">
                    <label className="auth-label">Legal Registered Entity Name</label>
                    <input
                      type="text"
                      className="auth-input"
                      placeholder="e.g. Acme Technologies Private Limited"
                      value={legalNameInput}
                      onChange={(e) => setLegalNameInput(e.target.value)}
                      required
                    />
                  </div>

                  <div className="auth-field">
                    <label className="auth-label">Registered State (Place of Supply)</label>
                    <input
                      type="text"
                      className="auth-input"
                      placeholder="e.g. Maharashtra, Karnataka, Delhi"
                      value={stateInput}
                      onChange={(e) => setStateInput(e.target.value)}
                      required
                    />
                  </div>

                  <div className="auth-field">
                    <label className="auth-label">Service Accounting Code (SAC)</label>
                    <input
                      type="text"
                      className="auth-input"
                      value="9984 (Telecommunications / AI Speech Processing)"
                      disabled
                      style={{ background: '#F1F5F9', color: '#64748B' }}
                    />
                  </div>
                </div>

                <div className="auth-field" style={{ marginBottom: 16 }}>
                  <label className="auth-label">Full Registered Billing Address</label>
                  <input
                    type="text"
                    className="auth-input"
                    placeholder="Floor 4, Cyber City, Bandra Kurla Complex, Mumbai, Maharashtra 400051"
                    value={billingAddressInput}
                    onChange={(e) => setBillingAddressInput(e.target.value)}
                  />
                </div>

                {gstSaveMsg && (
                  <div style={{ fontSize: '0.8rem', color: '#059669', marginBottom: 14, fontWeight: 600 }}>
                    {gstSaveMsg}
                  </div>
                )}

                <button type="submit" className="btn btn--primary" style={{ minHeight: 42 }}>
                  <Check size={14} />
                  <span>Save Tax Profile &amp; Generate Invoice</span>
                </button>
              </form>
            </div>
          </div>

          {/* Generated Invoices Table (Only shown when configured) */}
          {gstSettings.isConfigured && invoices.length > 0 ? (
            <div className="dash-card">
              <div className="dash-card-header">
                <div>
                  <div className="dash-card-title">Generated B2B Tax Invoices</div>
                  <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                    SAC 9984 compliant invoices for input tax credit claiming
                  </span>
                </div>
              </div>

              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Invoice Number</th>
                      <th>Billing Period</th>
                      <th>Taxable Value</th>
                      <th>CGST (9%)</th>
                      <th>SGST (9%)</th>
                      <th>IGST (18%)</th>
                      <th>Total Invoice Value</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv) => (
                      <tr key={inv.id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 600, color: '#206FFF' }}>
                          {inv.invoiceNumber}
                        </td>
                        <td style={{ fontSize: '0.82rem' }}>
                          {inv.periodStart} – {inv.periodEnd}
                        </td>
                        <td style={{ fontWeight: 600 }}>₹{inv.subtotalInr.toFixed(2)}</td>
                        <td>₹{inv.cgstInr.toFixed(2)}</td>
                        <td>₹{inv.sgstInr.toFixed(2)}</td>
                        <td>₹{inv.igstInr.toFixed(2)}</td>
                        <td style={{ fontWeight: 700, color: '#12172A' }}>₹{inv.totalInr.toFixed(2)}</td>
                        <td>
                          <span className="status-pill status-pill--connected">
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* TopUp Modal */}
      <TopUpModal
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
      />
    </div>
  );
};

export default PricingSection;
