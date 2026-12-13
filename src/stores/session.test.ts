import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '../api/errors';
import type { SessionUser } from '../types';
import { useSessionStore } from './session';

const loginWithPassword = vi.fn();
const fetchCurrentUser = vi.fn();
const saveSession = vi.fn();
const loadSession = vi.fn();
const clearSession = vi.fn();

vi.mock('../api/auth', () => ({
  loginWithPassword: (...args: unknown[]) => loginWithPassword(...args),
  fetchCurrentUser: (...args: unknown[]) => fetchCurrentUser(...args),
}));

vi.mock('../chrome/storage', () => ({
  saveSession: (...args: unknown[]) => saveSession(...args),
  loadSession: (...args: unknown[]) => loadSession(...args),
  clearSession: (...args: unknown[]) => clearSession(...args),
}));

const storedUser: SessionUser = {
  id: 1,
  hashcode: 'abc=',
  email: 'a@b.c',
  token: 'keep-me',
  firstname: '',
  lastname: '',
  name: '',
  avatarUrl: null,
};

describe('session store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    loadSession.mockResolvedValue(storedUser);
  });

  it('surfaces a 401 on login', async () => {
    loginWithPassword.mockRejectedValue(new ApiError('Identifiants invalides', 401));
    const session = useSessionStore();
    await expect(session.login('a@b.c', 'wrong')).rejects.toMatchObject({ status: 401 });
    expect(session.connected).toBe(false);
  });

  it('drops the token on hydrate 401', async () => {
    fetchCurrentUser.mockRejectedValue(new ApiError('Unauthorized', 401));
    const session = useSessionStore();
    await session.restore();
    const next = await session.hydrateFromToken();
    expect(next).toBeNull();
    expect(session.connected).toBe(false);
    expect(saveSession).toHaveBeenCalled();
  });

  it('keeps the existing token when /me omits it', async () => {
    fetchCurrentUser.mockResolvedValue({
      id: 1,
      hashcode: 'abc=',
      email: 'a@b.c',
      firstname: 'Ada',
      lastname: 'Lovelace',
      name: 'Ada Lovelace',
      avatarUrl: null,
    });
    const session = useSessionStore();
    await session.restore();
    const next = await session.hydrateFromToken();
    expect(next?.token).toBe('keep-me');
    expect(session.connected).toBe(true);
  });
});
