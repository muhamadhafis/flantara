import { apiClient } from './client';
import type { AuthResponse, LoginPayload, RegisterPayload, User } from '@/types';
import type { ApiResponse } from '@/types';

const TOKEN_KEY = 'flantara_token';
const USER_KEY = 'flantara_user';

// ── Auth API ──────────────────────────────────────────────────
export const authApi = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthResponse>> {
    const res = await apiClient.post<AuthResponse>('/auth/login', payload);
    if (res.success && res.data) {
      localStorage.setItem(TOKEN_KEY, res.data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
    }
    return res;
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<AuthResponse>> {
    const res = await apiClient.post<AuthResponse>('/auth/register', payload);
    if (res.success && res.data) {
      localStorage.setItem(TOKEN_KEY, res.data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
    }
    return res;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser(): User | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
