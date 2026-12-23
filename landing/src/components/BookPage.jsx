import { useEffect, useState } from 'react';
import { BRAND, CALENDAR_BOOKING_URL, LEAD_OFFER } from '../content';

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent('Hi SohagOps, I would like to book a discovery call.')}`;

const STEPS = [
  { title: 'Pick a time', body: 'Any day, shown in your own time zone. Slots open from four hours ahead.' },
  { title: 'Tell us the workflow', body: 'Two quick questions so the call starts with your tools, not small talk.' },
  { title: 'Meet on Google Meet', body: 'The invite and Meet link arrive by email the moment you book.' },
];

const AGENDA = [
  'Your current stack and where work gets retyped',
  'The one workflow worth fixing first',
  'What a fix would involve, and a rough timeline',
];

const Check = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

/** sohagops.com/book: branded page around the Google Calendar booking widget. */
const BookPage = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="hero-dark hero-grid relative overflow-hidden pb-14 pt-36 text-white md:pb-16 md:pt-44">
        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <a href="/" className="hover:text-white">
              Home
            </a>
            <span className="mx-2">/</span>
            <span className="text-white/85">Book a call</span>
          </nav>
          <p className="kicker-slash kicker-slash-dark mt-8">Discovery call · 30 minutes</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl">
            Book your <span className="font-serif-accent font-normal normal-case italic text-[#93c5fd]">discovery call</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            A free, no-obligation call about {LEAD_OFFER.title.toLowerCase()}. Bring the workflow that keeps breaking; leave with a clear next step.
          </p>
          <ol className="mt-10 grid gap-3 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-action text-sm font-extrabold">{i + 1}</span>
                <p className="mt-3 font-bold">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] bg-white p-6 ring-1 ring-line">
              <div className="flex items-center gap-3">
                <img src="/founder.webp" alt="" width="56" height="56" className="h-14 w-14 rounded-full object-cover object-top" />
                <div>
                  <p className="font-extrabold text-navy">{BRAND.founder}</p>
                  <p className="text-sm text-muted">Founder, {BRAND.name}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">You speak with the person who will build it. No sales team, no hand-off.</p>
            </div>

            <div className="rounded-[24px] bg-white p-6 ring-1 ring-line">
              <p className="text-sm font-extrabold uppercase tracking-wider text-navy">On the call</p>
              <ul className="mt-4 space-y-3">
                {AGENDA.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-snug text-navy">
                    <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-action text-white">
                      <Check />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-navy p-6 text-white">
              <p className="font-bold">Can’t find a time that suits?</p>
              <p className="mt-1 text-sm text-white/70">Message us and we will arrange one around you.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold">
                WhatsApp us
              </a>
              <a href={`mailto:${BRAND.email}`} className="mt-3 block text-center text-sm font-semibold text-white/80 underline-offset-4 hover:underline">
                {BRAND.email}
              </a>
            </div>
          </aside>

          <div className="relative overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-muted" role="status">
                Loading available times…
              </div>
            )}
            <iframe
              title="Choose a time for your SohagOps discovery call"
              src={CALENDAR_BOOKING_URL}
              onLoad={() => setLoaded(true)}
              className="relative block h-[1150px] w-full border-0 md:h-[820px]"
              loading="eager"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default BookPage;
