import { http } from './http';
import type { AuthResponse } from '@/types/auth';

export async function loginRequest(username: string, password: string) {
  return http<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
}

export async function getCurrentUser(token: string) {
  return http<AuthResponse>('/auth/me', {
    method: 'GET',
    token,
  });
}
