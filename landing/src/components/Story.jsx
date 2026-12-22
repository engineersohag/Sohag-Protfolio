import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { BRAND, CLIENT_PROFILE, PROBLEMS, PROCESS, TOOL_GROUPS } from '../content';
import { Marquee, Reveal, Tilt } from './Fx';

const PROBLEM_ICONS = [
  <path key="1" d="M4 12h5l2-3 2 6 2-3h5" />,
  <path key="2" d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
  <path key="3" d="M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />,
  <path key="4" d="M12 9v4M12 17h.01M10.3 3.9L2.4 17.5A2 2 0 004.1 20.5h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />,
];

export const Problems = () => (
  <section id="problems" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="problems-title">
    <div className="container-page">
      <Reveal>
        <p className="kicker">The problem</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <h2 id="problems-title" className="section-title">
            Agency operations break in the gaps between tools.
          </h2>
          <p className="lead">{BRAND.positioning}</p>
        </div>
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {PROBLEMS.map((problem, index) => (
          <Reveal as="li" key={problem.title} delay={index * 0.08}>
            <Tilt className="h-full" max={6}>
              <div className="card card-glow h-full p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-action/10 text-action">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {PROBLEM_ICONS[index % PROBLEM_ICONS.length]}
                    </svg>
                  </span>
                  <span className="text-sm font-semibold text-navy/25">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{problem.text}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export const WhoWeHelp = () => (
  <section id="who" className="scroll-mt-20 border-y border-line bg-white py-16 md:py-20" aria-labelledby="who-title">
    <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <Reveal>
        <p className="kicker">Who we help</p>
        <h2 id="who-title" className="section-title mt-4">
          {CLIENT_PROFILE.title}
        </h2>
        <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
          {CLIENT_PROFILE.points.map((point) => (
            <li key={point} className="flex gap-3">
              <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 flex-none text-signal" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12l5 5L20 7" />
              </svg>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
      <ul className="grid grid-cols-2 gap-4" aria-label="Typical services these agencies offer">
        {CLIENT_PROFILE.offers.map((offer, i) => (
          <Reveal as="li" key={offer} delay={i * 0.08}>
            <div className="offer-tile">
              <span className="offer-num">{String(i + 1).padStart(2, '0')}</span>
              {offer}
            </div>
          </Reveal>
        ))}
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
    <section id="process" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="process-title">
      <div className="container-page">
        <Reveal>
          <p className="kicker">How it works</p>
          <h2 id="process-title" className="section-title mt-4 max-w-2xl">
            Start with one workflow. Leave the rest of the stack alone.
          </h2>
        </Reveal>
        <div ref={ref} className="relative mt-14">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-line lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left bg-gradient-to-r from-action to-signal" style={{ scaleX: reduce ? 1 : progress }} />
          </div>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 0.12} className="relative">
                <span className="step-badge">{step.number}</span>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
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
  <section id="tools" className="relative scroll-mt-20 overflow-hidden bg-[#0b1a30] py-16 text-white md:py-24" aria-labelledby="tools-title">
    <div className="container-page">
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Tools we integrate</p>
          <h2 id="tools-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            The stack stays. The connections change.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/70">
          Named because these are the systems growing agencies already run. If yours is different, the work is the same.
        </p>
      </Reveal>
    </div>

    <div className="mt-12 space-y-4">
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
            <span className="tool-dot tool-dot-green" aria-hidden="true" />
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
