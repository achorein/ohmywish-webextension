const HTTP_PREFIXES = ['https://', 'http://'];

export function isHttpUrl(value: string): boolean {
  return HTTP_PREFIXES.some(prefix => value.startsWith(prefix));
}
