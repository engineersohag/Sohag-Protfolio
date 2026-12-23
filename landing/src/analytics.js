/**
 * Google Analytics 4, loaded only after the visitor accepts analytics cookies.
 * Empty GA_MEASUREMENT_ID: no banner, no Google script, nothing stored.
 */
export const GA_MEASUREMENT_ID = 'G-PCQMFRSKKJ';

const KEY = 'sohagops-analytics-consent';

export const readConsent = () => {
  try {
    return localStorage.getItem(KEY); // 'granted' | 'denied' | null
  } catch {
    return null;
  }
};

export const saveConsent = (value) => {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked: the choice lasts for this page view */
  }
};

let loaded = false;

export function loadAnalytics() {
  if (loaded || !GA_MEASUREMENT_ID || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** Removes GA cookies on this domain after the visitor withdraws consent. */
export function clearAnalyticsCookies() {
  document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      const host = window.location.hostname.replace(/^www\./, '');
      ['', `; domain=.${host}`, `; domain=${host}`].forEach((domain) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      });
    });
}

/** Sends a named event when analytics is running, otherwise does nothing. */
export function track(event, params = {}) {
  if (loaded && typeof window.gtag === 'function') window.gtag('event', event, params);
}
