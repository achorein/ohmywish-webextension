import { describe, expect, it } from 'vitest';
import { isValidEmail } from './validateEmail';

describe('isValidEmail', () => {
  it('accepts a simple email', () => {
    expect(isValidEmail('john@example.com')).toBe(true);
  });

  it('rejects missing domain or spaces', () => {
    expect(isValidEmail('john@example')).toBe(false);
    expect(isValidEmail('john example.com')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});
