import React, { useState } from 'react';
import {
  CreditCard,
  AlertTriangle,
  Receipt,
  DollarSign,
  XCircle,
} from 'lucide-react';
import { SAMPLE_BILLING_TRANSACTIONS, SAMPLE_CUSTOMERS } from '../sampleData';

const AdminBillingSection: React.FC = () => {
  const [filterType, setFilterType] = useState('all');

  const filteredTransactions = SAMPLE_BILLING_TRANSACTIONS.filter((tx) => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  return (
    <div>
      {/* Sample Data Disclaimer Banner */}
      <div className="admin-alert-banner">
        <AlertTriangle size={18} className="admin-alert-banner__icon" />
        <div>
          <div className="admin-alert-banner__title">Billing Integration Status: Visual Prototype</div>
          <div className="admin-alert-banner__text">
            All credit balances, top-up amounts, and invoice figures shown below are mock operational records. Payment gateways (Razorpay / Stripe) and automated billing webhooks are not connected in this design preview.
          </div>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="admin-metrics-grid">
        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Monthly Billed Run-Rate</span>
            <DollarSign size={16} color="#34d399" />
          </div>
          <div className="admin-metric-card__value">₹1,50,000</div>
          <div className="admin-metric-card__footer admin-metric-card__footer--sample">
            Estimated from active contracts
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Prepaid Balance Pool</span>
            <CreditCard size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value">₹80,900</div>
          <div className="admin-metric-card__footer">
            <span>Customer-held call credits</span>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Overdue Invoices</span>
            <XCircle size={16} color="#f87171" />
          </div>
          <div className="admin-metric-card__value">1</div>
          <div className="admin-metric-card__footer" style={{ color: '#f87171' }}>
            <span>INV-2025-0512 (Prime FinServe)</span>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="admin-metric-card__header">
            <span>Settlement Gateway</span>
            <Receipt size={16} color="#79aeff" />
          </div>
          <div className="admin-metric-card__value" style={{ fontSize: '1.25rem' }}>
            Not Connected
          </div>
          <div className="admin-metric-card__footer">
            <span>Awaiting Razorpay API keys</span>
          </div>
        </div>
      </div>

      {/* Customer Credit Balances Table */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Customer Telephony Credit Ledgers</div>
            <div className="admin-card__desc">
              Track prepaid balances, automatic replenishment thresholds, and contract limits
            </div>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Plan Tier</th>
                <th>Current Balance</th>
                <th>Estimated Days Remaining</th>
                <th>Autopay Status</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_CUSTOMERS.map((cust) => (
                <tr key={cust.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{cust.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{cust.contactEmail}</div>
                  </td>
                  <td>{cust.plan}</td>
                  <td style={{ fontWeight: 600, color: cust.billingBalance.includes('-') ? '#f87171' : '#34d399' }}>
                    {cust.billingBalance}
                  </td>
                  <td>{cust.status === 'suspended' ? '0 days (Suspended)' : '18–24 days'}</td>
                  <td>
                    <span className={`admin-tag admin-tag--${cust.status === 'active' ? 'active' : 'suspended'}`}>
                      {cust.status === 'active' ? 'Configured' : 'Failed / Disabled'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Ledger Transactions */}
      <div className="admin-card">
        <div className="admin-card__header">
          <div>
            <div className="admin-card__title">Transaction &amp; Invoice History</div>
            <div className="admin-card__desc">
              Recent ledger mutations, subscription fees, and top-up orders
            </div>
          </div>

          <div className="admin-toolbar" style={{ margin: 0 }}>
            <select
              className="admin-filter-select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              aria-label="Filter transaction types"
            >
              <option value="all">All Types</option>
              <option value="monthly_charge">Monthly Charge</option>
              <option value="credit_topup">Credit Top-Up</option>
              <option value="pilot_fee">Pilot Fee</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td>
                    <code style={{ fontSize: '0.78rem', color: '#79aeff', background: 'rgba(32, 111, 255, 0.1)', padding: '2px 5px', borderRadius: 4 }}>
                      {tx.invoiceNumber}
                    </code>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: '#f1f5f9' }}>{tx.customerName}</span>
                  </td>
                  <td style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{tx.date}</td>
                  <td style={{ textTransform: 'capitalize' }}>
                    {tx.type.replace('_', ' ')}
                  </td>
                  <td style={{ fontWeight: 600, color: '#FFFFFF' }}>
                    ₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                  <td>
                    <span className={`admin-tag admin-tag--${tx.status}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBillingSection;
