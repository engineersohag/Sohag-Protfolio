/**
 * Public content for the founder portfolio (/bd).
 * Every request sends site=bd. Empty VITE_API_URL, or any failed request,
 * leaves the caller on the bundled Bangla content. See docs/API_CONTRACT.md.
 */

const timeoutSignal = (ms) => {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return AbortSignal.timeout(ms);
  }
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
};

export const bdApiBase = () => String(import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');

export const bdApiUrl = (path) => {
  const base = bdApiBase();
  if (!base) return '';
  const url = new URL(path, base);
  url.searchParams.set('site', 'bd');
  return url.toString();
};

const unwrap = (body) => {
  if (Array.isArray(body)) return body;
  if (body && typeof body === 'object' && Array.isArray(body.data)) return body.data;
  if (body && typeof body === 'object' && body.data && typeof body.data === 'object') return body.data;
  if (body && typeof body === 'object' && (body.slug || body.title || body.id)) return body;
  return null;
};

export async function loadBd(path) {
  const url = bdApiUrl(path);
  if (!url) return null;
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: timeoutSignal(8000),
    });
    if (!response.ok) return null;
    return unwrap(await response.json());
  } catch {
    return null;
  }
}

/** POST /api/contact with site=bd. Returns null when the API is not configured. */
export async function postBdContact(payload) {
  const url = bdApiUrl('/api/contact');
  if (!url) return null;
  const response = await fetch(url, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, site: 'bd' }),
    signal: timeoutSignal(12000),
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  return { response, body };
}
