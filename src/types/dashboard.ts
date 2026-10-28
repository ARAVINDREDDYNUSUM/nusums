export type IndianLanguage = 
  | 'Hindi' 
  | 'Telugu' 
  | 'Tamil' 
  | 'Kannada' 
  | 'Malayalam' 
  | 'Marathi' 
  | 'Indian English';

export interface AICaller {
  id: string;
  name: string;
  language: IndianLanguage;
  voiceGender: 'female' | 'male';
  voiceTone: 'Professional' | 'Empathetic' | 'Energetic' | 'Conversational';
  purpose: string;
  transferNumber: string;
  openingGreeting: string;
  systemPrompt: string;
  status: 'ready' | 'draft' | 'archived';
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  callerId: string;
  callerName: string;
  targetAudience: string;
  totalLeads: number;
  completedCalls: number;
  connectedCalls: number;
  qualifiedLeads: number;
  callingWindow: string;
  dailyBudgetMinutes: number;
  status: 'draft' | 'scheduled' | 'running' | 'paused' | 'completed';
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  company?: string;
  language: IndianLanguage;
  status: 'new' | 'queued' | 'contacted' | 'qualified' | 'callback' | 'unreachable' | 'dnd';
  lastCallDate?: string;
  notes?: string;
  assignedCampaign?: string;
  createdAt: string;
}

export interface CallTranscriptMessage {
  speaker: 'AI Caller' | 'Customer' | 'System';
  text: string;
  timestamp: string;
}

export interface CallRecord {
  id: string;
  callerName: string;
  leadName: string;
  leadPhone: string;
  campaignName: string;
  durationSeconds: number;
  durationFormatted: string;
  outcome: 'qualified' | 'callback_requested' | 'not_interested' | 'unanswered' | 'transferred' | 'dnd';
  sentiment: 'positive' | 'neutral' | 'skeptical' | 'negative';
  startedAt: string;
  audioRecordingUrl?: string;
  callSummary: string;
  actionItems: string[];
  transcript: CallTranscriptMessage[];
}

export interface IntegrationService {
  id: string;
  name: string;
  category: 'Telephony & SIP' | 'CRM & Contacts' | 'Messaging' | 'Webhooks & Automation';
  description: string;
  icon: string;
  status: 'connected' | 'disconnected' | 'configuring';
  docsUrl: string;
  requiredFields: string[];
}
