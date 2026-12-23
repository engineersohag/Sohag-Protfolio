import { useEffect, useState } from 'react';
import { GA_MEASUREMENT_ID, clearAnalyticsCookies, loadAnalytics, readConsent, saveConsent } from '../analytics';

export const OPEN_COOKIE_SETTINGS = 'sohagops:cookie-settings';

/** Asks before loading Google Analytics. Shown again from the footer's "Cookie settings". */
const CookieConsent = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return undefined;
    const choice = readConsent();
    if (choice === 'granted') loadAnalytics();
    else if (choice === 'denied') clearAnalyticsCookies();
    else setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!GA_MEASUREMENT_ID || !open) return null;

  const choose = (value) => {
    saveConsent(value);
    setOpen(false);
    if (value === 'granted') loadAnalytics();
    else {
      const wasRunning = typeof window.gtag === 'function';
      clearAnalyticsCookies();
      if (wasRunning) window.location.reload();
    }
  };

  return (
    <div role="dialog" aria-live="polite" aria-label="Cookie choice" className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-white px-4 py-3 text-navy shadow-2xl ring-1 ring-line sm:bottom-5">
      <p className="min-w-0 flex-1 basis-56 text-[13px] leading-snug">
        Analytics cookies to count visits, only if you accept.{' '}
        <a href="/privacy" className="font-semibold text-action underline-offset-4 hover:underline">
          Privacy
        </a>
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose('granted')} className="min-h-10 rounded-full bg-action px-4 text-sm font-bold text-white">
          Accept
        </button>
        <button type="button" onClick={() => choose('denied')} className="min-h-10 rounded-full border-2 border-navy px-4 text-sm font-bold text-navy">
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
