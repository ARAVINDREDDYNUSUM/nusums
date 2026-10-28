export type VoiceTier = 'standard' | 'premium';

export interface BillingConfig {
  creditToInrRatio: number; // 1 credit = 1 INR
  standardVoiceRatePerMin: number; // ₹5.00 / min
  premiumVoiceRatePerMin: number; // ₹6.80 / min
  billingBlockSeconds: number; // 30-second billing block
  unansweredCallCost: number; // ₹0
  incomingCallUsesSelectedVoiceRate: boolean; // true
  creditsExpiryMonths: number; // 12 months
  creditsExpiryPolicy: string; // Official policy statement
}

export const DEFAULT_BILLING_CONFIG: BillingConfig = {
  creditToInrRatio: 1.0,
  standardVoiceRatePerMin: 5.0,
  premiumVoiceRatePerMin: 6.8,
  billingBlockSeconds: 30,
  unansweredCallCost: 0.0,
  incomingCallUsesSelectedVoiceRate: true,
  creditsExpiryMonths: 12,
  creditsExpiryPolicy:
    'Credits are valid for 12 months from the date of top-up under Nusums standard commercial terms. Enterprise accounts may negotiate custom rollover in their written SLA.',
};

export interface CallBillingCalculation {
  rawDurationSeconds: number;
  voiceTier: VoiceTier;
  isConnected: boolean;
  billedBlocks: number;
  billedMinutes: number;
  ratePerMinute: number;
  totalCredits: number;
  totalInr: number;
  calculationExplanation: string;
}

export function calculateCallBilling(
  durationSeconds: number,
  voiceTier: VoiceTier,
  isConnected: boolean,
  config: BillingConfig = DEFAULT_BILLING_CONFIG
): CallBillingCalculation {
  const ratePerMinute =
    voiceTier === 'premium'
      ? config.premiumVoiceRatePerMin
      : config.standardVoiceRatePerMin;

  if (!isConnected || durationSeconds <= 0) {
    return {
      rawDurationSeconds: Math.max(0, durationSeconds),
      voiceTier,
      isConnected: false,
      billedBlocks: 0,
      billedMinutes: 0,
      ratePerMinute,
      totalCredits: 0,
      totalInr: 0,
      calculationExplanation: 'Unanswered / Busy / Ringing-only call → ₹0.00 (No deduction)',
    };
  }

  // Deduct credits for connected talk time in 30-second billing blocks.
  // A call under 30s uses half a minute; a 40s call uses one minute.
  const billedBlocks = Math.ceil(durationSeconds / config.billingBlockSeconds);
  const billedMinutes = billedBlocks * (config.billingBlockSeconds / 60); // 1 block = 0.5 min, 2 blocks = 1.0 min
  const totalCredits = Number((billedMinutes * ratePerMinute).toFixed(2));
  const totalInr = Number((totalCredits * config.creditToInrRatio).toFixed(2));

  return {
    rawDurationSeconds: durationSeconds,
    voiceTier,
    isConnected: true,
    billedBlocks,
    billedMinutes,
    ratePerMinute,
    totalCredits,
    totalInr,
    calculationExplanation: `${durationSeconds}s → ${billedBlocks} block${
      billedBlocks > 1 ? 's' : ''
    } (${billedMinutes.toFixed(1)} min) × ₹${ratePerMinute.toFixed(2)}/min = ₹${totalInr.toFixed(2)}`,
  };
}

export interface BillingTransaction {
  id: string;
  type: 'topup' | 'call_deduction' | 'refund';
  amountCredits: number;
  amountInr: number;
  balanceAfter: number;
  description: string;
  referenceId: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  idempotencyKey?: string;
  callRecordId?: string;
}

export interface CallUsageItem {
  id: string;
  callRecordId: string;
  contactName: string;
  contactPhone: string;
  callerName: string;
  voiceTier: VoiceTier;
  direction: 'outbound' | 'inbound';
  durationSeconds: number;
  durationFormatted: string;
  outcome: string;
  calculation: CallBillingCalculation;
  timestamp: string;
}

export interface GstSettings {
  isConfigured: boolean;
  gstin?: string;
  legalEntityName?: string;
  registeredState?: string;
  stateCode?: string;
  billingAddress?: string;
  hsnSacCode: string; // 9984 (Telecommunications / Voice services)
  taxRatePercent: number; // 18% (standard for telecom in India when configured)
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  periodStart: string;
  periodEnd: string;
  subtotalInr: number;
  cgstInr: number;
  sgstInr: number;
  igstInr: number;
  totalInr: number;
  pdfUrl?: string;
  status: 'generated' | 'draft' | 'pending_entity_verification';
  createdAt: string;
}
