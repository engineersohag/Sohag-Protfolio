import { useEffect, useState } from 'react';
import { BRAND, CALENDAR_BOOKING_URL } from '../content';

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent('Hi SohagOps, I would like to book a discovery call.')}`;

const FACTS = ['30 minutes', 'Google Meet', 'Free, no obligation', 'Shown in your time zone'];

/**
 * sohagops.com/book: the calendar is the page. One line of context, then the
 * Google Calendar booking widget, so a visitor can book in under a minute.
 */
const BookPage = () => {
  const [loaded, setLoaded] = useState(false);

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
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Book a discovery call</h1>
              <p className="mt-2 text-base text-white/75">Pick a time below, add your name and email, done.</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {FACTS.map((fact) => (
                <li key={fact} className="rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/10">
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-6 overflow-hidden rounded-[24px] bg-white shadow-2xl ring-1 ring-white/10">
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-muted" role="status">
                Loading available times…
              </div>
            )}
            <iframe
              title="Choose a time for your SohagOps discovery call"
              src={CALENDAR_BOOKING_URL}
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
