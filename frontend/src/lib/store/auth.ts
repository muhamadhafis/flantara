import { create } from 'zustand';
import type { User } from '@/types';
import { authApi } from '@/lib/api/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;

  hydrate: () => void;
  setUser: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isHydrated: false,

  hydrate: () => {
    const user = authApi.getUser();
    const token = authApi.getToken();
    set({ user, token, isAuthenticated: !!token, isHydrated: true });
  },

  setUser: (user, token) => {
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    authApi.logout();
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
