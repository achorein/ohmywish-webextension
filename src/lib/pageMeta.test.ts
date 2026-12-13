import { afterEach, describe, expect, it } from 'vitest';
import { isRestrictedTabUrl, scrapePageMeta } from './pageMeta';

describe('isRestrictedTabUrl', () => {
  it('rejects chrome and extension pages', () => {
    expect(isRestrictedTabUrl(undefined)).toBe(true);
    expect(isRestrictedTabUrl('chrome://newtab')).toBe(true);
    expect(isRestrictedTabUrl('edge://settings')).toBe(true);
    expect(isRestrictedTabUrl('https://shop.example.com/p/1')).toBe(false);
  });
});

describe('scrapePageMeta', () => {
  afterEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
  });

  it('reads open graph tags', () => {
    document.head.innerHTML = `
      <meta property="og:image" content=" https://cdn.example.com/cover.jpg " />
      <meta property="og:url" content="https://shop.example.com/p/1" />
      <meta property="og:title" content="Produit" />
      <meta property="og:description" content="Un cadeau" />
    `;
    expect(scrapePageMeta()).toEqual({
      image: 'https://cdn.example.com/cover.jpg',
      url: 'https://shop.example.com/p/1',
      title: 'Produit',
      description: 'Un cadeau',
    });
  });

  it('falls back to amazon high-res image', () => {
    document.body.innerHTML = '<img data-old-hires="https://m.media-amazon.com/images/I/abc.jpg" />';
    expect(scrapePageMeta().image).toBe('https://m.media-amazon.com/images/I/abc.jpg');
  });
});
