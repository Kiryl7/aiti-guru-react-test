import type { AuthResponse, SessionMode } from '@/types/auth';

const LOCAL_KEY = 'aiti-guru-auth-local';
const SESSION_KEY = 'aiti-guru-auth-session';

interface StoredSession {
  user: AuthResponse;
  mode: SessionMode;
}

const isBrowser = typeof window !== 'undefined';

function read(key: string): StoredSession | null {
  if (!isBrowser) return null;

  const raw = window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function getStoredSession(): StoredSession | null {
  return read(LOCAL_KEY) ?? read(SESSION_KEY);
}

export function saveSession(user: AuthResponse, mode: SessionMode) {
  if (!isBrowser) return;

  clearSession();
  const payload: StoredSession = { user, mode };

  if (mode === 'local') {
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(payload));
    return;
  }

  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
}

export function clearSession() {
  if (!isBrowser) return;
  window.localStorage.removeItem(LOCAL_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}
