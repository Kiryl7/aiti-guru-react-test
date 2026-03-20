import { create } from 'zustand';
import { loginRequest } from '@/api/auth';
import { clearSession, getStoredSession, saveSession } from '@/utils/storage';
import type { AuthResponse, SessionMode } from '@/types/auth';

interface AuthState {
  user: AuthResponse | null;
  token: string | null;
  sessionMode: SessionMode | null;
  isAuthenticated: boolean;
  login: (username: string, password: string, remember: boolean) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
}

const stored = getStoredSession();

export const useAuthStore = create<AuthState>((set) => ({
  user: stored?.user ?? null,
  token: stored?.user.accessToken ?? null,
  sessionMode: stored?.mode ?? null,
  isAuthenticated: Boolean(stored?.user.accessToken),
  login: async (username, password, remember) => {
    const response = await loginRequest(username, password);
    const sessionMode: SessionMode = remember ? 'local' : 'session';
    saveSession(response, sessionMode);

    set({
      user: response,
      token: response.accessToken,
      sessionMode,
      isAuthenticated: true,
    });
  },
  logout: () => {
    clearSession();
    set({
      user: null,
      token: null,
      sessionMode: null,
      isAuthenticated: false,
    });
  },
  hydrate: () => {
    const session = getStoredSession();
    set({
      user: session?.user ?? null,
      token: session?.user.accessToken ?? null,
      sessionMode: session?.mode ?? null,
      isAuthenticated: Boolean(session?.user.accessToken),
    });
  },
}));
