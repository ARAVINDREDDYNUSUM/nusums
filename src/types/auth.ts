export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  primaryLanguage: string;
  useCase?: string;
  phonePrefix?: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  workspace: Workspace | null;
  isSetupComplete: boolean;
}
