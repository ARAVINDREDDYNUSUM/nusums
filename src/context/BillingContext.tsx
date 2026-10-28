import React, { createContext, useContext, useState, useMemo } from 'react';
import type {
  BillingConfig,
  BillingTransaction,
  CallUsageItem,
  GstSettings,
  InvoiceRecord,
  VoiceTier,
  CallBillingCalculation,
} from '../types/billing';
import {
  DEFAULT_BILLING_CONFIG,
  calculateCallBilling,
} from '../types/billing';
import { useDashboard } from './DashboardContext';

interface TopUpRequestResult {
  success: boolean;
  requiresGateway: boolean;
  message: string;
}

interface BillingContextType {
  config: BillingConfig;
  updateConfig: (newConfig: Partial<BillingConfig>) => void;
  balanceCredits: number;
  balanceInr: number;
  spendLast14DaysInr: number;
  lastTopUp: BillingTransaction | null;
  transactions: BillingTransaction[];
  usageItems: CallUsageItem[];
  gstSettings: GstSettings;
  updateGstSettings: (newSettings: Partial<GstSettings>) => void;
  invoices: InvoiceRecord[];
  isPaymentGatewayConfigured: boolean;
  requestTopUp: (amountInr: number) => TopUpRequestResult;
  recordCallDeduction: (
    callRecordId: string,
    contactName: string,
    contactPhone: string,
    callerName: string,
    durationSeconds: number,
    voiceTier: VoiceTier,
    isConnected: boolean,
    outcome: string,
    timestamp: string
  ) => CallBillingCalculation;
}

const INITIAL_GST_SETTINGS: GstSettings = {
  isConfigured: false,
  gstin: '',
  legalEntityName: '',
  registeredState: '',
  stateCode: '',
  billingAddress: '',
  hsnSacCode: '9984', // Telecommunications, voice telephony & speech processing
  taxRatePercent: 18.0,
};

const INITIAL_TRANSACTIONS: BillingTransaction[] = [];

const BillingContext = createContext<BillingContextType | undefined>(undefined);

export const BillingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { callRecords } = useDashboard();
  const [config, setConfig] = useState<BillingConfig>(DEFAULT_BILLING_CONFIG);
  const [manualTransactions, setManualTransactions] = useState<BillingTransaction[]>(INITIAL_TRANSACTIONS);
  const [gstSettings, setGstSettings] = useState<GstSettings>(INITIAL_GST_SETTINGS);
  const isPaymentGatewayConfigured = false; // Live payment gateway integration status

  // Compute live call usage items and deduplicated transactions based on real call records
  const usageItems = useMemo<CallUsageItem[]>(() => {
    return callRecords.map((record) => {
      // Assign voice tier: Pooja & Aarav standard, Priya & Vikram premium
      const voiceTier: VoiceTier =
        record.callerName.toLowerCase().includes('vikram') ||
        record.callerName.toLowerCase().includes('priya')
          ? 'premium'
          : 'standard';

      const isConnected =
        record.outcome === 'qualified' ||
        record.outcome === 'callback_requested' ||
        record.outcome === 'transferred';

      const calculation = calculateCallBilling(
        record.durationSeconds,
        voiceTier,
        isConnected,
        config
      );

      return {
        id: `usage_${record.id}`,
        callRecordId: record.id,
        contactName: record.leadName,
        contactPhone: record.leadPhone,
        callerName: record.callerName,
        voiceTier,
        direction: 'outbound',
        durationSeconds: record.durationSeconds,
        durationFormatted: record.durationFormatted,
        outcome: record.outcome,
        calculation,
        timestamp: record.startedAt,
      };
    });
  }, [callRecords, config]);

  // Derive call deductions from usage items with idempotency
  const allTransactions = useMemo<BillingTransaction[]>(() => {
    let runningBalance = 0;
    const initialTxSorted = [...manualTransactions].sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );

    const callDeductions: BillingTransaction[] = usageItems
      .filter((item) => item.calculation.totalCredits > 0)
      .map((item) => ({
        id: `tx_deduct_${item.callRecordId}`,
        type: 'call_deduction',
        amountCredits: -item.calculation.totalCredits,
        amountInr: -item.calculation.totalInr,
        balanceAfter: 0, // Calculated below
        description: `Connected Call (${item.calculation.billedMinutes} min) to ${item.contactName}`,
        referenceId: `CALL-${item.callRecordId.toUpperCase()}`,
        timestamp:
          item.timestamp.includes('ago') || item.timestamp === 'Just now'
            ? new Date().toISOString()
            : item.timestamp,
        status: 'completed',
        idempotencyKey: `idemp_call_${item.callRecordId}`,
        callRecordId: item.callRecordId,
      }));

    // Merge & sequence transactions
    const combined = [...initialTxSorted, ...callDeductions];
    return combined.map((tx) => {
      runningBalance = Math.max(0, runningBalance + tx.amountCredits);
      return {
        ...tx,
        balanceAfter: Number(runningBalance.toFixed(2)),
      };
    });
  }, [manualTransactions, usageItems]);

  const balanceCredits = useMemo(() => {
    if (allTransactions.length === 0) return 0;
    return allTransactions[allTransactions.length - 1].balanceAfter;
  }, [allTransactions]);

  const balanceInr = useMemo(() => {
    return Number((balanceCredits * config.creditToInrRatio).toFixed(2));
  }, [balanceCredits, config]);

  const spendLast14DaysInr = useMemo(() => {
    const totalDeducted = usageItems.reduce(
      (acc, item) => acc + item.calculation.totalInr,
      0
    );
    return Number(totalDeducted.toFixed(2));
  }, [usageItems]);

  const lastTopUp = useMemo(() => {
    const topups = allTransactions.filter((tx) => tx.type === 'topup');
    return topups.length > 0 ? topups[topups.length - 1] : null;
  }, [allTransactions]);

  // Invoices: Generated only when real GST settings are configured
  const invoices = useMemo<InvoiceRecord[]>(() => {
    if (!gstSettings.isConfigured || !gstSettings.gstin) {
      return [];
    }

    const subtotal = spendLast14DaysInr;
    const tax = Number((subtotal * 0.18).toFixed(2));
    const isSameState = gstSettings.registeredState?.toLowerCase() === 'maharashtra';

    return [
      {
        id: 'inv_oct_2026',
        invoiceNumber: 'QL-INV-2026-10-001',
        periodStart: '01 Oct 2026',
        periodEnd: '24 Oct 2026',
        subtotalInr: subtotal,
        cgstInr: isSameState ? Number((tax / 2).toFixed(2)) : 0,
        sgstInr: isSameState ? Number((tax / 2).toFixed(2)) : 0,
        igstInr: isSameState ? 0 : tax,
        totalInr: Number((subtotal + tax).toFixed(2)),
        status: 'generated',
        createdAt: '2026-10-24T10:00:00Z',
      },
    ];
  }, [gstSettings, spendLast14DaysInr]);

  const updateConfig = (newConfig: Partial<BillingConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const updateGstSettings = (newSettings: Partial<GstSettings>) => {
    setGstSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const requestTopUp = (_amountInr: number): TopUpRequestResult => {
    return {
      success: false,
      requiresGateway: true,
      message:
        'Direct payment gateway (Razorpay / Stripe) is not yet active on this backend instance. Please contact Nusums commercial billing support or wire funds via verified RTGS invoice.',
    };
  };

  const recordCallDeduction = (
    callRecordId: string,
    contactName: string,
    _contactPhone: string,
    _callerName: string,
    durationSeconds: number,
    voiceTier: VoiceTier,
    isConnected: boolean,
    _outcome: string,
    timestamp: string
  ): CallBillingCalculation => {
    const calc = calculateCallBilling(durationSeconds, voiceTier, isConnected, config);

    // Prevent duplicate deductions (idempotency)
    setManualTransactions((prev) => {
      const alreadyExists = prev.some((tx) => tx.callRecordId === callRecordId);
      if (alreadyExists || calc.totalCredits <= 0) return prev;

      const lastBal = prev.length > 0 ? prev[prev.length - 1].balanceAfter : 0;
      const newBal = Math.max(0, lastBal - calc.totalCredits);

      const newTx: BillingTransaction = {
        id: `tx_deduct_${callRecordId}`,
        type: 'call_deduction',
        amountCredits: -calc.totalCredits,
        amountInr: -calc.totalInr,
        balanceAfter: Number(newBal.toFixed(2)),
        description: `Connected Call (${calc.billedMinutes} min) to ${contactName}`,
        referenceId: `CALL-${callRecordId.toUpperCase()}`,
        timestamp,
        status: 'completed',
        idempotencyKey: `idemp_call_${callRecordId}`,
        callRecordId,
      };

      return [...prev, newTx];
    });

    return calc;
  };

  return (
    <BillingContext.Provider
      value={{
        config,
        updateConfig,
        balanceCredits,
        balanceInr,
        spendLast14DaysInr,
        lastTopUp,
        transactions: allTransactions,
        usageItems,
        gstSettings,
        updateGstSettings,
        invoices,
        isPaymentGatewayConfigured,
        requestTopUp,
        recordCallDeduction,
      }}
    >
      {children}
    </BillingContext.Provider>
  );
};

export const useBilling = (): BillingContextType => {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error('useBilling must be used within a BillingProvider');
  }
  return context;
};
