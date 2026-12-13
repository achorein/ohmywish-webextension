import { isExtensionRuntime } from '../lib/isExtension';
import type { SessionUser } from '../types';
import { apiRequest } from './client';

const MOCK_ME: SessionUser = {
  id: 1,
  hashcode: 'johndoe=',
  email: 'john@example.com',
  token: '1234567890',
  firstname: 'John',
  lastname: 'Doe',
  name: 'John Doe',
  avatarUrl: null,
};

export function fetchCurrentUser(): Promise<SessionUser> {
  if (!isExtensionRuntime()) {
    return Promise.resolve(MOCK_ME);
  }
  return apiRequest<SessionUser>('/v2/users/me');
}

export function loginWithPassword(email: string, password: string): Promise<SessionUser> {
  if (!isExtensionRuntime()) {
    return Promise.resolve({ ...MOCK_ME, email });
  }
  return apiRequest<SessionUser>('/v2/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username: email, password }),
  });
}
