import { describe, expect, it } from 'vitest';
import { draftFromCache, emptyDraft, toCreatePayload } from './wishDraft';

describe('toCreatePayload', () => {
  it('omits cover and link that are not http(s) urls', () => {
    const payload = toCreatePayload({
      ...emptyDraft(),
      name: '  Livre  ',
      cover: '/relative.jpg',
      link: 'ftp://example.com',
    });
    expect(payload).toEqual({ name: 'Livre' });
  });

  it('keeps https cover and link', () => {
    const payload = toCreatePayload({
      ...emptyDraft(),
      name: 'Livre',
      cover: 'https://cdn.example.com/a.jpg',
      link: 'http://shop.example.com/p/1',
    });
    expect(payload.cover).toBe('https://cdn.example.com/a.jpg');
    expect(payload.link).toBe('http://shop.example.com/p/1');
  });

  it('floors price and clamps happiness', () => {
    const payload = toCreatePayload({
      ...emptyDraft(),
      name: 'Livre',
      price: '12.9',
      happiness: '9',
    });
    expect(payload.price).toBe(12);
    expect(payload.happiness).toBe(5);
  });
});

describe('draftFromCache', () => {
  it('prefers cached fields over page fallback', () => {
    const draft = draftFromCache(
      { name: 'Cache', cover: 'https://img', link: 'https://wish' },
      { title: 'Page', url: 'https://page', image: 'https://og', description: 'desc' },
    );
    expect(draft.name).toBe('Cache');
    expect(draft.cover).toBe('https://img');
    expect(draft.link).toBe('https://wish');
  });

  it('falls back to page meta', () => {
    const draft = draftFromCache(undefined, {
      title: 'Page',
      url: 'https://page',
      image: 'https://og',
      description: 'desc',
    });
    expect(draft.name).toBe('Page');
    expect(draft.link).toBe('https://page');
    expect(draft.cover).toBe('https://og');
    expect(draft.description).toBe('desc');
  });
});
