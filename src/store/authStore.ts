import { create } from 'zustand';
import { supabase, isMock } from '@/src/lib/supabase';

type User = { id: string; email: string };
type Profile = {
  full_name: string;
  username?: string;
  preferred_position?: string;
  preferred_foot?: string;
  secondary_position?: string;
  phone?: string;
  email?: string;
  location?: string;
  bio?: string;
  preferred_formats?: string[];
  avatar_url?: string;
  xp?: number;
  level?: number;
  matches_played?: number;
  goals?: number;
  assists?: number;
  mvps?: number;
  fair_play_rating?: number;
};

interface AuthState {
  session: any;
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, fullName: string, phone: string, position: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  restoreSession: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => void;
  changePassword: (current: string, next: string) => Promise<{ error?: string }>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  profile: {
    full_name: 'Alex Morgan',
    username: 'alexmorgan10',
    preferred_position: 'Striker',
    preferred_foot: 'Right',
    secondary_position: 'Winger',
    phone: '+1 (555) 123-4567',
    email: 'alex.morgan@email.com',
    location: 'San Francisco, CA',
    bio: 'Passionate striker, team player, always hungry for goals.',
    preferred_formats: ['7v7', '11v11'],
    avatar_url: '',
    xp: 2450,
    level: 12,
    matches_played: 48,
    goals: 32,
    assists: 18,
    mvps: 7,
    fair_play_rating: 4.9,
  },
  isLoading: false,
  signIn: async (email, password) => {
    if (isMock) {
      set({ session: { user: { id: 'mock', email } }, user: { id: 'mock', email }, profile: { full_name: 'Mock User' }, isLoading: false });
      return {};
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    set({ session: data.session, user: data.session?.user ? { id: data.session.user.id, email: data.session.user.email } : null });
    return {};
  },
  signUp: async (email, password, fullName, phone, position) => {
    if (isMock) {
      set({ session: { user: { id: 'mock', email } }, user: { id: 'mock', email }, profile: { full_name: fullName, preferred_position: position }, isLoading: false });
      return {};
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (data.user) {
      await supabase.from('profiles').insert({ id: data.user.id, full_name: fullName, phone, preferred_position: position });
    }
    set({ session: data.session, user: data.session?.user ? { id: data.session.user.id, email: data.session.user.email } : null });
    return {};
  },
  signOut: async () => {
    if (!isMock) await supabase.auth.signOut();
    set({ session: null, user: null, profile: null });
  },
  restoreSession: async () => {
    if (isMock) { set({ isLoading: false }); return; }
    const { data } = await supabase.auth.getSession();
    set({ session: data.session, user: data.session?.user ? { id: data.session.user.id, email: data.session.user.email } : null, isLoading: false });
  },
  updateProfile: (updates: Partial<Profile>) => set((state) => ({
    profile: state.profile ? { ...state.profile, ...updates } : null,
  })),
  changePassword: async (current: string, next: string) => {
    if (isMock) {
      // Mock validation
      if (current !== 'password123') return { error: 'Current password is incorrect' };
      return {};
    }
    const { error } = await supabase.auth.updateUser({ password: next });
    if (error) return { error: error.message };
    return {};
  },
}));