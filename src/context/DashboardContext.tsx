import React, { createContext, useContext, useState } from 'react';
import type { AICaller, Campaign, Lead, CallRecord, IntegrationService } from '../types/dashboard';

interface DashboardContextType {
  callers: AICaller[];
  campaigns: Campaign[];
  leads: Lead[];
  callRecords: CallRecord[];
  integrations: IntegrationService[];
  addCaller: (caller: Omit<AICaller, 'id' | 'createdAt'>) => AICaller;
  deleteCaller: (id: string) => void;
  addCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'completedCalls' | 'connectedCalls' | 'qualifiedLeads'>) => Campaign;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => Lead;
  addLeadsBatch: (newLeads: Omit<Lead, 'id' | 'createdAt'>[]) => void;
  addCallRecord: (record: Omit<CallRecord, 'id' | 'durationFormatted'>) => CallRecord;
  updateIntegrationStatus: (id: string, status: 'connected' | 'disconnected' | 'configuring') => void;
}

const INITIAL_INTEGRATIONS: IntegrationService[] = [
  {
    id: 'int_exotel',
    name: 'Exotel Telephony SIP',
    category: 'Telephony & SIP',
    description: 'Indian virtual numbers and high-throughput PRI/SIP outbound trunks with DND compliance screening.',
    icon: 'phone',
    status: 'disconnected',
    docsUrl: 'https://developer.exotel.com/',
    requiredFields: ['Account SID', 'API Key', 'API Token', 'Caller ID Number (+91)'],
  },
  {
    id: 'int_tatatele',
    name: 'Tata Tele Services (Smartflo)',
    category: 'Telephony & SIP',
    description: 'Enterprise cloud communication suite for high-volume automated outbound and inbound telecalling.',
    icon: 'server',
    status: 'disconnected',
    docsUrl: 'https://www.tatateleservices.com/',
    requiredFields: ['Agent ID', 'Auth Bearer Token', 'Virtual Number Routing ID'],
  },
  {
    id: 'int_hubspot',
    name: 'HubSpot CRM',
    category: 'CRM & Contacts',
    description: 'Automatically trigger AI qualification calls when new leads enter deals, and log call outcomes.',
    icon: 'layers',
    status: 'disconnected',
    docsUrl: 'https://developers.hubspot.com/',
    requiredFields: ['HubSpot Private App Token', 'Target Pipeline Stage'],
  },
  {
    id: 'int_zoho',
    name: 'Zoho CRM',
    category: 'CRM & Contacts',
    description: 'Sync Indian SMB leads seamlessly. Sync transcripts, call status, and callback tasks to Zoho Leads module.',
    icon: 'users',
    status: 'disconnected',
    docsUrl: 'https://www.zoho.com/crm/developer/',
    requiredFields: ['Zoho Client ID', 'Client Secret', 'Refresh Token'],
  },
  {
    id: 'int_webhook',
    name: 'Custom Inbound & Outbound Webhooks',
    category: 'Webhooks & Automation',
    description: 'Post JSON payloads to initiate instant speed-to-lead calls or receive real-time call disposition events.',
    icon: 'plug',
    status: 'disconnected',
    docsUrl: '#',
    requiredFields: ['Webhook Secret Key', 'Dispatch Endpoint URL'],
  },
  {
    id: 'int_whatsapp',
    name: 'WhatsApp Business API',
    category: 'Messaging',
    description: 'Send instant WhatsApp confirmation, brochure PDF, or meeting invite right after an AI call finishes.',
    icon: 'mail',
    status: 'disconnected',
    docsUrl: '#',
    requiredFields: ['Meta Business Account ID', 'WhatsApp Phone Number ID', 'System User Access Token'],
  },
];

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Pure honest state: new accounts start with empty collections, populated only by real user creation or backend sync
  const [callers, setCallers] = useState<AICaller[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [callRecords, setCallRecords] = useState<CallRecord[]>([]);
  const [integrations, setIntegrations] = useState<IntegrationService[]>(INITIAL_INTEGRATIONS);

  const addCaller = (newCallerData: Omit<AICaller, 'id' | 'createdAt'>): AICaller => {
    const caller: AICaller = {
      ...newCallerData,
      id: 'clr_' + Math.random().toString(36).substring(2, 8),
      createdAt: new Date().toISOString(),
    };
    setCallers((prev) => [caller, ...prev]);
    return caller;
  };

  const deleteCaller = (id: string) => {
    setCallers((prev) => prev.filter((c) => c.id !== id));
  };

  const addCampaign = (
    newCampaignData: Omit<Campaign, 'id' | 'createdAt' | 'completedCalls' | 'connectedCalls' | 'qualifiedLeads'>
  ): Campaign => {
    const campaign: Campaign = {
      ...newCampaignData,
      id: 'cmp_' + Math.random().toString(36).substring(2, 8),
      completedCalls: 0,
      connectedCalls: 0,
      qualifiedLeads: 0,
      createdAt: new Date().toISOString(),
    };
    setCampaigns((prev) => [campaign, ...prev]);
    return campaign;
  };

  const addLead = (newLeadData: Omit<Lead, 'id' | 'createdAt'>): Lead => {
    const lead: Lead = {
      ...newLeadData,
      id: 'ld_' + Math.random().toString(36).substring(2, 8),
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [lead, ...prev]);
    return lead;
  };

  const addLeadsBatch = (batch: Omit<Lead, 'id' | 'createdAt'>[]) => {
    const created: Lead[] = batch.map((item) => ({
      ...item,
      id: 'ld_' + Math.random().toString(36).substring(2, 8),
      createdAt: new Date().toISOString(),
    }));
    setLeads((prev) => [...created, ...prev]);
  };

  const addCallRecord = (
    recordData: Omit<CallRecord, 'id' | 'durationFormatted'>
  ): CallRecord => {
    const mins = Math.floor(recordData.durationSeconds / 60);
    const secs = recordData.durationSeconds % 60;
    const durationFormatted = `${mins}m ${secs}s`;

    const record: CallRecord = {
      ...recordData,
      id: 'call_' + Math.random().toString(36).substring(2, 8),
      durationFormatted,
    };
    setCallRecords((prev) => [record, ...prev]);
    return record;
  };

  const updateIntegrationStatus = (id: string, status: 'connected' | 'disconnected' | 'configuring') => {
    setIntegrations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  return (
    <DashboardContext.Provider
      value={{
        callers,
        campaigns,
        leads,
        callRecords,
        integrations,
        addCaller,
        deleteCaller,
        addCampaign,
        addLead,
        addLeadsBatch,
        addCallRecord,
        updateIntegrationStatus,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
