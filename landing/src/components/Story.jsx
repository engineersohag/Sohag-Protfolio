import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { BRAND, CLIENT_PROFILE, PROBLEMS, PROCESS, TOOL_GROUPS } from '../content';
import { Marquee, Reveal, ScrollText, Tilt } from './Fx';

const PROBLEM_ICONS = [
  'M4 12h5l2-3 2 6 2-3h5',
  'M4 19V9M10 19V5M16 19v-7M22 19H2',
  'M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  'M12 9v4M12 17h.01M10.3 3.9L2.4 17.5A2 2 0 004.1 20.5h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
];

export const Problems = () => (
  <section id="problems" className="scroll-mt-24 bg-white py-20 md:py-28" aria-labelledby="problems-title">
    <div className="container-page">
      <p className="kicker-slash">The problem</p>
      <ScrollText id="problems-title" className="display-title mt-4 max-w-5xl" text="Agency operations break in the gaps between tools." />
      <Reveal>
        <p className="lead mt-6 max-w-2xl">{BRAND.positioning}</p>
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((problem, index) => (
          <Reveal as="li" key={problem.title} delay={index * 0.08}>
            <Tilt className="h-full" max={7}>
              <div className={`h-full rounded-3xl p-6 ${index === 0 ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line'}`}>
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${index === 0 ? 'bg-action text-white' : 'bg-action/10 text-action'}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={PROBLEM_ICONS[index % PROBLEM_ICONS.length]} />
                  </svg>
                </span>
                <h3 className="mt-8 text-lg font-bold leading-snug">{problem.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${index === 0 ? 'text-white/70' : 'text-muted'}`}>{problem.text}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

/* Search, ads, social and performance icons for the agency types. */
const OFFER_ICONS = [
  'M10.5 4a6.5 6.5 0 104.1 11.5L20 21M8 10.5l2 2 3.5-3.5',
  'M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 11a1 1 0 101 1M13 11l7-7M17 4h3v3',
  'M4 5h11a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3v-3H4a1 1 0 01-1-1V6a1 1 0 011-1zM20 9h0a1 1 0 011 1v8l-3-2h-4M7 9h7M7 12h4',
  'M4 19h16M5 15l4-4 3 3 6-7M15 7h3v3',
];
const OFFER_STYLES = [
  { tile: 'bg-action text-white', icon: 'bg-white text-action', note: 'text-white/75' },
  { tile: 'bg-navy text-white', icon: 'bg-action text-white', note: 'text-white/65' },
  { tile: 'bg-white text-navy ring-1 ring-line', icon: 'bg-action/10 text-action', note: 'text-muted' },
  { tile: 'bg-ink text-white', icon: 'bg-white/10 text-white ring-1 ring-white/15', note: 'text-white/65' },
];

export const WhoWeHelp = () => (
  <section id="who" className="scroll-mt-24 bg-paper py-16 md:py-24" aria-labelledby="who-title">
    <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <Reveal>
        <p className="kicker-slash">Who we help</p>
        <h2 id="who-title" className="display-title mt-4">
          {CLIENT_PROFILE.title}
        </h2>
        <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
          {CLIENT_PROFILE.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-action text-white">
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
      <ul className="grid grid-cols-2 gap-4" aria-label="Typical services these agencies offer">
        {CLIENT_PROFILE.offers.map((offer, i) => {
          const style = OFFER_STYLES[i % OFFER_STYLES.length];
          return (
            <Reveal as="li" key={offer} delay={i * 0.08}>
              <div className={`offer-tile ${style.tile}`}>
                <svg viewBox="0 0 24 24" className="offer-ghost" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={OFFER_ICONS[i % OFFER_ICONS.length]} />
                </svg>
                <span className="flex items-start justify-between">
                  <span className={`offer-icon ${style.icon}`}>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={OFFER_ICONS[i % OFFER_ICONS.length]} />
                    </svg>
                  </span>
                  <span className="offer-num !mb-0">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="mt-auto block pt-6 text-lg leading-tight">{offer}</span>
                {CLIENT_PROFILE.offerNotes?.[i] && (
                  <span className={`mt-1.5 block text-[13px] font-medium leading-snug ${style.note}`}>{CLIENT_PROFILE.offerNotes[i]}</span>
                )}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);

export const Process = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="process" className="scroll-mt-24 bg-paper py-20 md:py-28" aria-labelledby="process-title">
      <div className="container-page">
        <p className="kicker-slash">How it works</p>
        <ScrollText id="process-title" className="display-title mt-4 max-w-4xl" text="Start with one workflow. Leave the rest of the stack alone." />
        <div ref={ref} className="relative mt-14">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-line lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left bg-action" style={{ scaleX: reduce ? 1 : progress }} />
          </div>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 0.12} className="relative">
                <span className="step-badge">{step.number}</span>
                <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-line">
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

const ALL_TOOLS = TOOL_GROUPS.flatMap((group) => group.tools.map((tool) => ({ tool, group: group.label })));

export const Tools = () => (
  <section id="tools" className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-white md:py-24" aria-labelledby="tools-title">
    <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="container-page relative">
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="kicker-slash kicker-slash-dark">Tools we integrate</p>
          <h2 id="tools-title" className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            The stack stays.
            <br />
            <span className="font-serif-accent font-normal normal-case italic text-white/90">The connections change.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/60">
          Named because these are the systems growing agencies already run. If yours is different, the work is the same.
        </p>
      </Reveal>
    </div>

    <div className="relative mt-12 space-y-4">
      <Marquee>
        {ALL_TOOLS.map(({ tool, group }) => (
          <span key={tool} className="tool-pill">
            <span className="tool-dot" aria-hidden="true" />
            {tool}
            <span className="text-white/40">{group}</span>
          </span>
        ))}
      </Marquee>
      <Marquee reverse>
        {[...ALL_TOOLS].reverse().map(({ tool, group }) => (
          <span key={tool} className="tool-pill">
            <span className="tool-dot tool-dot-white" aria-hidden="true" />
            {tool}
            <span className="text-white/40">{group}</span>
          </span>
        ))}
      </Marquee>
    </div>

    <ul className="sr-only">
      {ALL_TOOLS.map(({ tool }) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  </section>
);
