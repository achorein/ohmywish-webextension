import type { PageMeta } from '../types';

export function scrapePageMeta(): PageMeta {
  function attr(selector: string, name: string): string {
    return document.querySelector(selector)?.getAttribute(name)?.trim() || '';
  }
  const image =
    attr('meta[property="og:image"]', 'content') ||
    attr('meta[name="twitter:image"]', 'content') ||
    attr('img[data-old-hires]', 'data-old-hires') ||
    attr('link[rel="image_src"]', 'href');
  return {
    image,
    url: attr('meta[property="og:url"]', 'content'),
    title: attr('meta[property="og:title"]', 'content'),
    description: attr('meta[property="og:description"]', 'content'),
  };
}

export function isRestrictedTabUrl(url: string | undefined): boolean {
  if (!url) {
    return true;
  }
  return /^(chrome|edge|about|chrome-extension|moz-extension):/i.test(url);
}
