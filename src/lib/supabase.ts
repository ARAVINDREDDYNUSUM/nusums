import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured: boolean = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.trim() !== '' &&
  supabaseAnonKey.trim() !== '' &&
  !supabaseUrl.includes('your-project.supabase.co') &&
  !supabaseUrl.includes('placeholder')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        storageKey: 'quantum_labs_supabase_auth',
      },
    })
  : null;

export interface SupabaseConfigStatus {
  isConfigured: boolean;
  hasUrl: boolean;
  hasAnonKey: boolean;
  supabaseUrl?: string;
}

export const getSupabaseConfigStatus = (): SupabaseConfigStatus => ({
  isConfigured: isSupabaseConfigured,
  hasUrl: Boolean(supabaseUrl && supabaseUrl.trim() !== ''),
  hasAnonKey: Boolean(supabaseAnonKey && supabaseAnonKey.trim() !== ''),
  supabaseUrl: supabaseUrl || undefined,
});
