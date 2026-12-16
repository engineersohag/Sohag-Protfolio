/**
 * Prefix a root-relative public asset path with the Vite base.
 * Absolute URLs (http, mailto, data, protocol-relative) are returned unchanged.
 * `base` is "/" in local dev and "/bd/" in the deployed founder portfolio.
 */
export const withBase = (base = '/', path = '') => {
  if (path == null || path === '') return '';
  const value = String(path);
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return value;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${value.replace(/^\//, '')}`;
};
