import { describe, expect, it } from 'vitest';
import { sanitizeStoredUser, toSessionUser } from './emptyUser';

describe('sanitizeStoredUser', () => {
  it('strips password and returns null without email', () => {
    expect(sanitizeStoredUser(undefined)).toBeNull();
    expect(sanitizeStoredUser({ email: '', token: 't', password: 'secret' } as never)).toBeNull();
    const session = sanitizeStoredUser({
      id: 1,
      hashcode: 'abc=',
      email: 'a@b.c',
      token: 'tok',
      firstname: 'A',
      lastname: 'B',
      name: 'A B',
      avatarUrl: null,
      password: 'secret',
    });
    expect(session).toEqual({
      id: 1,
      hashcode: 'abc=',
      email: 'a@b.c',
      token: 'tok',
      firstname: 'A',
      lastname: 'B',
      name: 'A B',
      avatarUrl: null,
    });
    expect(session && 'password' in session).toBe(false);
  });
});

describe('toSessionUser', () => {
  it('keeps the previous token when /me omits it', () => {
    const next = toSessionUser({ id: 2, hashcode: 'x=', token: '', name: 'Ada' }, 'ada@example.com');
    expect(next.token).toBe('');
    const withToken = toSessionUser({ id: 2, hashcode: 'x=', name: 'Ada', token: 'keep-me' }, 'ada@example.com');
    expect(withToken.token).toBe('keep-me');
  });
});
