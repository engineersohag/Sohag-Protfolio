import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SiClickup, SiGooglesheets, SiHubspot, SiMake, SiN8N, SiZapier } from 'react-icons/si';
import { BRAND, LEAD_OFFER, bookingLink } from '../content';

/** The tools an agency already runs, with their own marks. */
const STACK = [
  { name: 'HubSpot', logo: SiHubspot, color: '#ff7a59' },
  { name: 'ClickUp', logo: SiClickup, color: '#7b68ee' },
  { name: 'Zapier', logo: SiZapier, color: '#ff4f00' },
  { name: 'Make', logo: SiMake, color: '#a78bfa' },
  { name: 'n8n', logo: SiN8N, color: '#ea4b71' },
  { name: 'Sheets', logo: SiGooglesheets, color: '#34a853' },
];
const OUTCOMES = [
  { label: 'Lead handoff', icon: 'M5 12h14M13 6l6 6-6 6' },
  { label: 'Reporting', icon: 'M4 19h16M7 16V9M12 16V5M17 16v-4' },
  { label: 'Onboarding', icon: 'M12 4v16M4 12h16' },
  { label: 'Monitoring', icon: 'M3 12h4l2-5 4 10 2-5h6' },
];

/** Paths drawn in a 1000 x 280 box that stretches with the stage. */
const PATHS = [
  'M262 140 C300 140 305 60 352 60',
  'M262 140 L352 140',
  'M262 140 C300 140 305 220 352 220',
  'M388 60 C440 60 430 140 468 140',
  'M388 140 L468 140',
  'M388 220 C440 220 430 140 468 140',
  'M592 140 L700 140',
];

const NODES = [
  { y: 60, icon: 'M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12' },
  { y: 140, icon: 'M4 6h16v12H4zM4 10h16M9 14h6' },
  { y: 220, icon: 'M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z' },
];

const Icon = ({ d, className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** A short vertical rail with a beam running down it. Mobile stand-in for the wires. */
const Wire = ({ delay = 0, className = '' }) => (
  <span className={`flow-wire-v ${className}`} aria-hidden="true">
    <i className="flow-beam-v" style={{ animationDelay: `${delay}s` }} />
  </span>
);

const FlowStage = () => (
  <div className="flow-stage relative mx-auto w-full max-w-5xl" aria-label="How SohagOps connects an agency's tools" role="img">
    <svg viewBox="0 0 1000 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden="true">
      {PATHS.map((d, i) => (
        <g key={d}>
          <path d={d} className="wire" vectorEffect="non-scaling-stroke" />
          <path d={d} className="wire-beam" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${i * 0.35}s` }} />
        </g>
      ))}
    </svg>

    <div className="relative flex flex-col items-center gap-6 md:block md:h-[280px]">
      <div className="glass-card w-full max-w-[300px] p-4 md:absolute md:left-0 md:top-1/2 md:w-[26%] md:-translate-y-1/2">
        <p className="text-sm font-semibold text-white">Your current stack</p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {STACK.map(({ name, logo: Mark, color }) => (
            <li
              key={name}
              className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl bg-white/[0.06] px-1 text-center text-[11px] font-medium text-white/80 ring-1 ring-white/10"
            >
              <Mark className="h-4 w-4 flex-none" style={{ color }} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </div>

      {NODES.map((node) => (
        <span key={node.y} className="flow-node hidden md:grid" style={{ left: '37%', top: `${(node.y / 280) * 100}%` }}>
          <Icon d={node.icon} />
        </span>
      ))}

      <div className="flex flex-col items-center gap-3 md:hidden" aria-hidden="true">
        <Wire delay={0} />
        <div className="flex items-center gap-3">
          {NODES.map((node) => (
            <span key={node.y} className="flow-chip">
              <Icon d={node.icon} />
            </span>
          ))}
        </div>
        <Wire delay={0.5} />
      </div>

      <div className="flow-core md:absolute md:left-[53%] md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
        <img src="/logo-badge.png" alt="" width="28" height="28" className="h-7 w-7 flex-none rounded-full" />
        SohagOps
      </div>

      {[64.5, 68].map((left) => (
        <span key={left} className="flow-dot hidden md:block" style={{ left: `${left}%`, top: '50%' }} />
      ))}

      <Wire delay={0.9} className="md:hidden" />

      <div className="glass-card w-full max-w-[320px] p-4 md:absolute md:right-0 md:top-1/2 md:w-[30%] md:-translate-y-1/2">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <ul className="space-y-4">
            {OUTCOMES.slice(0, 2).map((o) => (
              <li key={o.label} className="flex flex-col items-center gap-1.5 text-center text-[11px] text-white/75">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10">
                  <Icon d={o.icon} />
                </span>
                {o.label}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-2 text-center">
            <img
              src="/logo-badge.png"
              alt=""
              width="56"
              height="56"
              className="h-14 w-14 flex-none rounded-full ring-4 ring-action/25"
            />
            <span className="text-xs font-semibold leading-tight text-white">
              Ops
              <br />
              ready
            </span>
          </div>
          <ul className="space-y-4">
            {OUTCOMES.slice(2).map((o) => (
              <li key={o.label} className="flex flex-col items-center gap-1.5 text-center text-[11px] text-white/75">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10">
                  <Icon d={o.icon} />
                </span>
                {o.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const BEFORE = ['Leads in spreadsheets', 'Manual client handoff', 'Reports rebuilt monthly'];
const AFTER = ['Better Systems', 'Smarter Operations', 'CRM and tasks in sync'];

/** A 3D stack of cards: messy "before" on the left, aligned "after" on the right. */
const BusinessStack = ({ items, title, tone }) => {
  const after = tone === 'after';
  return (
    <div className={`stack3d ${after ? 'stack3d-after' : 'stack3d-before'}`}>
      <p className="stack3d-label">
        <span className={`h-1.5 w-1.5 rounded-full ${after ? 'bg-action' : 'bg-white/40'}`} />
        {title}
      </p>
      <div className="stack3d-body">
        {items.map((item, i) => (
          <div key={item} className={`stack3d-card ${after ? 'stack3d-card-after' : ''}`} style={{ '--i': i }}>
            <span className={`grid h-7 w-7 flex-none place-items-center rounded-lg ${after ? 'bg-action text-white' : 'bg-white/10 text-white/50'}`}>
              <Icon d={after ? 'M5 12l5 5L20 7' : 'M6 6l12 12M18 6L6 18'} className="h-3.5 w-3.5" />
            </span>
            <span className={after ? 'font-semibold text-white' : 'text-white/60'}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const fade = (reduce, delay, y = 18) => ({
  initial: reduce ? false : { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
});

/** Slide only. The headline and lead stay visible from the first paint so they count as LCP. */
const rise = (reduce, delay, y = 18) => ({
  initial: reduce ? false : { y },
  animate: { y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const tilt = useTransform(scrollYProgress, [0, 0.6], [22, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.6], [40, -10]);

  return (
    <section ref={ref} id="top" className="hero-dark relative overflow-hidden text-white">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <motion.div className="side-stage absolute left-4 top-40 hidden xl:block 2xl:left-10" {...fade(reduce, 0.9)} aria-hidden="true">
        <BusinessStack items={BEFORE} title="Your business today" tone="before" />
      </motion.div>
      <motion.div className="side-stage absolute right-4 top-40 hidden xl:block 2xl:right-10" {...fade(reduce, 1.1)} aria-hidden="true">
        <BusinessStack items={AFTER} title="With SohagOps" tone="after" />
      </motion.div>

      <div className="container-page relative pb-10 pt-36 text-center md:pt-44">
        <motion.a
          href="#first-offer"
          className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/[0.06] py-1 pl-3 pr-3 text-left sm:pl-1 text-xs text-white/85 ring-1 ring-white/10 transition hover:bg-white/10"
          {...rise(reduce, 0)}
        >
          <span className="hidden flex-none sm:inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-navy">Start here</span>
          <span>{LEAD_OFFER.title}</span>
          <Icon d="M9 6l6 6-6 6" className="h-3.5 w-3.5 flex-none" />
        </motion.a>

        <motion.h1 className="mx-auto mt-7 max-w-4xl text-[clamp(1.75rem,calc(11.1vw_-_4.4px),2.4rem)] font-bold leading-[1.07] tracking-tight sm:text-7xl sm:leading-[1.02]" {...rise(reduce, 0.12, 28)}>
          Better Systems for
          <br />
          <span className="font-serif-accent font-normal italic">Smarter Operations</span>
          <span className="text-action">.</span>
        </motion.h1>

        <motion.p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg" {...rise(reduce, 0.25)}>
          {BRAND.heroLead}
        </motion.p>

        <motion.div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row" {...fade(reduce, 0.38)}>
          <a {...bookingLink()} className="btn-white">
            Book a discovery call
            <Icon d="M5 12h14M13 6l6 6-6 6" />
          </a>
          <span className="inline-flex items-center gap-3 rounded-2xl bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-left ring-1 ring-white/10">
            <img
              src="/founder.webp"
              alt=""
              width="36"
              height="36"
              className="h-9 w-9 rounded-full object-cover object-top"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-xs leading-tight">
              <span className="block font-semibold text-white">Founded by {BRAND.founder}</span>
              <span className="text-white/55">For UK &amp; USA agencies</span>
            </span>
          </span>
        </motion.div>
      </div>

      <div className="container-page relative pb-24" style={{ perspective: 1400 }}>
        <motion.div
          style={reduce ? undefined : { rotateX: tilt, y: lift, transformOrigin: 'center top' }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <FlowStage />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
