import { useEffect, useState } from 'react';
import { BRAND, BOOKING_OPTIONS } from '../content';

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent('Hi SohagOps, I would like to book a discovery call.')}`;

const FACTS = ['Google Meet', 'Free, no obligation', 'Shown in your time zone'];

const initialOption = () => {
  const type = new URLSearchParams(window.location.search).get('type');
  return BOOKING_OPTIONS.find((o) => o.id === type) || BOOKING_OPTIONS[0];
};

/**
 * sohagops.com/book: the calendar is the page. One line of context, then the
 * Google Calendar booking widget, so a visitor can book in under a minute.
 */
const BookPage = () => {
  const [option, setOption] = useState(initialOption);
  const [loaded, setLoaded] = useState(false);

  const choose = (next) => {
    if (next.id === option.id) return;
    setLoaded(false);
    setOption(next);
    const url = new URL(window.location.href);
    url.searchParams.set('type', next.id);
    window.history.replaceState(null, '', url);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="hero-dark relative overflow-hidden pb-16 pt-28 text-white md:pt-32">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Book a call</h1>
              <p className="mt-2 text-base text-white/75">Choose a call, pick a time, add your name and email. Done.</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {FACTS.map((fact) => (
                <li key={fact} className="rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/10">
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div role="radiogroup" aria-label="Call length" className="mt-6 grid gap-3 sm:grid-cols-2">
            {BOOKING_OPTIONS.map((o) => {
              const active = o.id === option.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => choose(o)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${active ? 'bg-white text-navy ring-2 ring-action' : 'bg-white/[0.06] text-white ring-1 ring-white/15 hover:bg-white/[0.1]'}`}
                >
                  <span className={`grid h-5 w-5 flex-none place-items-center rounded-full border-2 ${active ? 'border-action' : 'border-white/40'}`}>
                    {active && <span className="h-2.5 w-2.5 rounded-full bg-action" />}
                  </span>
                  <span>
                    <span className="block font-extrabold">{o.label}</span>
                    <span className={`block text-sm ${active ? 'text-muted' : 'text-white/65'}`}>{o.blurb}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative mt-4 overflow-hidden rounded-[24px] bg-white shadow-2xl ring-1 ring-white/10">
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-muted" role="status">
                Loading available times…
              </div>
            )}
            <iframe
              key={option.id}
              title={`Choose a time for your ${option.label}`}
              src={option.url}
              onLoad={() => setLoaded(true)}
              className="relative block h-[1080px] w-full border-0 sm:h-[900px] lg:h-[760px]"
              loading="eager"
            />
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[20px] bg-white/[0.05] p-4 ring-1 ring-white/10 sm:flex-row">
            <div className="flex items-center gap-3">
              <img src="/founder.webp" alt="" width="44" height="44" className="h-11 w-11 rounded-full object-cover object-top" />
              <p className="text-sm leading-snug">
                <span className="block font-bold">You’ll speak with {BRAND.founder}</span>
                <span className="text-white/65">Founder, {BRAND.name}. No sales team.</span>
              </p>
            </div>
            <p className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="text-white/65">No time that suits?</span>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#15803d] px-4 py-2 font-bold">
                WhatsApp us
              </a>
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-white/85 underline-offset-4 hover:underline">
                Email
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookPage;
