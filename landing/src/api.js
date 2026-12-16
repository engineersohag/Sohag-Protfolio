import { useEffect, useState } from 'react';
import {
  collectionFromBody,
  normalizeCollection,
  resolveApiBase,
} from './contract';

/**
 * API origin from VITE_API_URL, for example https://api.sohagops.com.
 * Empty means "not configured": callers use bundled content and mailto.
 * See docs/API_CONTRACT.md.
 */
export const apiBase = () => resolveApiBase(import.meta.env.VITE_API_URL);

const timeoutSignal = (ms) => {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return AbortSignal.timeout(ms);
  }
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
};

const withSite = (path, site = 'main') => (
  path.includes('site=') ? path : `${path}${path.includes('?') ? '&' : '?'}site=${site}`
);

export async function loadCollection(path, fallback, normalize) {
  const base = apiBase();
  if (!base) return fallback;
  try {
    const response = await fetch(`${base}${withSite(path, 'main')}`, {
      headers: { Accept: 'application/json' },
      signal: timeoutSignal(8000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const records = collectionFromBody(await response.json());
    if (!records) throw new Error('Unexpected payload');
    const items = normalizeCollection(records, normalize);
    return items.length ? items : fallback;
  } catch {
    return fallback;
  }
}

/**
 * POST /api/contact. `fallback: true` means the API is not configured or
 * could not be reached, and the form should open mailto instead.
 * A 422 validation payload is returned to the form and is not a fallback.
 */
export async function submitContact(payload) {
  const base = apiBase();
  if (!base) return { ok: false, fallback: true };
  try {
    const response = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ site: 'main', ...payload }),
      signal: timeoutSignal(12000),
    });
    let body = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }
    if (response.ok && body?.ok !== false) {
      return { ok: true, message: body?.message || 'Thanks. Your message is on its way.' };
    }
    return {
      ok: false,
      fallback: response.status === 404 || response.status >= 500,
      message: typeof body?.message === 'string' ? body.message : '',
      errors: body?.errors && typeof body.errors === 'object' ? body.errors : null,
    };
  } catch {
    return { ok: false, fallback: true };
  }
}

export function useCollection(path, fallback, normalize) {
  const [items, setItems] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    loadCollection(path, fallback, normalize).then((next) => {
      if (!cancelled) setItems(next);
    });
    return () => {
      cancelled = true;
    };
  }, [path, fallback, normalize]);
  return items;
}
