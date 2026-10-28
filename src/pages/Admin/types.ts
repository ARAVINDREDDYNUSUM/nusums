export type CustomerStatus = 'active' | 'trial' | 'suspended' | 'pending';
export type PlanTier = 'Starter' | 'Growth' | 'Enterprise' | 'Custom Pilot';

export interface AdminCustomer {
  id: string;
  name: string;
  contactEmail: string;
  organization: string;
  status: CustomerStatus;
  plan: PlanTier;
  workspacesCount: number;
  totalCallsMonth: number;
  minutesUsedMonth: number;
  billingBalance: string;
  joinedDate: string;
  primaryLanguage: string;
  assignedCaller: string;
  supportNotes: string;
}

export type CallOutcome = 'answered' | 'completed' | 'voicemail' | 'busy' | 'failed' | 'dropped';

export interface AdminCallLog {
  id: string;
  callSid: string;
  customerId: string;
  customerName: string;
  timestamp: string;
  recipientPhone: string; // Masked for privacy
  agentName: string;
  language: string;
  durationSeconds: number;
  outcome: CallOutcome;
  errorStatus?: string;
  latencyMs: number;
  telephonyProvider: 'Exotel' | 'Twilio' | 'Direct SIP';
  diagnosticSummary: string;
}

export interface AdminBillingTransaction {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  type: 'monthly_charge' | 'credit_topup' | 'pilot_fee' | 'adjustment';
  amount: number;
  currency: 'INR' | 'USD';
  status: 'paid' | 'pending' | 'failed';
  invoiceNumber: string;
}

export interface PlatformServiceStatus {
  serviceName: string;
  category: 'Database & Auth' | 'Voice Synthesis' | 'Telephony Trunk' | 'Speech Recognition';
  provider: string;
  status: 'operational' | 'not_connected' | 'unavailable' | 'degraded';
  details: string;
  endpointChecked?: string;
  latency?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Superadmin' | 'Operations' | 'Support Specialist' | 'Read Only';
  lastActive: string;
  mfaEnabled: boolean;
}

export interface AdminAuditEntry {
  id: string;
  timestamp: string;
  adminUser: string;
  action: string;
  targetResource: string;
  ipAddress: string;
  outcome: 'success' | 'flagged' | 'denied';
}
