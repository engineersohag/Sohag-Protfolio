import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from './Fx';
import ServiceScene from './ServiceScene';
import { LEAD_OFFER, bookingLink } from '../content';

const SCENE_INDEX = {
  'workflow-integration': 0,
  'business-process-automation': 1,
  'systems-optimization': 2,
  'custom-business-solutions': 3,
};

const ICONS = [
  'M4 7h6v6H4zM14 11h6v6h-6zM10 10h4M7 13v4h7',
  'M12 3v3M12 18v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M3 12h3M18 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1M12 8a4 4 0 100 8 4 4 0 000-8z',
  'M4 19h16M6 16l4-5 3 3 5-7M18 7h-3M18 7v3',
  'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
];

/** Solid card themes, no gradients. */
const THEMES = [
  { card: 'bg-action text-white', chip: 'bg-navy/30 text-white', mock: 'bg-white/15', mockLine: 'bg-white/40' },
  { card: 'bg-navy text-white', chip: 'bg-white/10 text-white', mock: 'bg-white/10', mockLine: 'bg-action' },
  { card: 'bg-white text-navy ring-1 ring-line', chip: 'bg-paper text-navy', mock: 'bg-paper', mockLine: 'bg-action' },
  { card: 'bg-ink text-white', chip: 'bg-white/10 text-white', mock: 'bg-white/[0.07]', mockLine: 'bg-white/60' },
];

const Arrow = ({ d = 'M7 17L17 7M9 7h8v8', className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const position = (offset) => {
  const abs = Math.abs(offset);
  if (abs === 0) return { x: '0%', rotateY: 0, z: 0, scale: 1, opacity: 1 };
  if (abs === 1) return { x: `${offset * 62}%`, rotateY: offset * -28, z: -140, scale: 0.86, opacity: 1 };
  return { x: `${Math.sign(offset) * 108}%`, rotateY: offset * -18, z: -280, scale: 0.72, opacity: 0.85 };
};

/** 3D fanned card carousel with an oversized word behind it. */
const Services = ({ services }) => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = services.length;
  const startX = useRef(null);

  const go = (i) => setActive(((i % count) + count) % count);

  useEffect(() => {
    if (reduce || paused || count < 2) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % count), 4500);
    return () => clearInterval(id);
  }, [reduce, paused, count]);

  const current = services[active] || services[0];

  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-white py-20 md:py-28" aria-labelledby="services-title">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="kicker-slash">Services</p>
          <h2 id="services-title" className="display-title mx-auto mt-4 max-w-5xl">
            We build the <span className="text-action">systems</span> your agency <span className="text-action">runs on</span>
          </h2>
        </Reveal>

        <Reveal>
          <div id="first-offer" className="mx-auto mt-12 grid max-w-5xl scroll-mt-28 gap-8 rounded-[28px] bg-navy p-6 text-white sm:p-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-action px-3 py-1 text-xs font-bold uppercase tracking-wider">Our first offer</p>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {LEAD_OFFER.title}
                <span className="mt-1 block text-lg font-semibold text-[#93c5fd] sm:text-xl">{LEAD_OFFER.audience}</span>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75">{LEAD_OFFER.summary}</p>
              <a {...bookingLink()} className="btn-white mt-7">
                Book a discovery call
                <Arrow />
              </a>
            </div>
            <ul className="grid content-center gap-3">
              {LEAD_OFFER.points.map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-2xl bg-white/[0.07] px-4 py-3.5 text-sm leading-snug ring-1 ring-white/10">
                  <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-action text-white">
                    <Arrow d="M5 12l5 5L20 7" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mt-16 text-center text-sm font-semibold uppercase tracking-[0.14em] text-muted">Everything else we can take on as you grow</p>
      </div>

      <div className="relative mt-10">
        <p className="fan-word" aria-hidden="true">
          SOHAGOPS
        </p>
      <div
        className="fan-stage relative z-[1]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => {
          startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
          startX.current = null;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Services"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(active + 1);
          if (e.key === 'ArrowLeft') go(active - 1);
        }}
      >
        {services.map((service, i) => {
          let offset = i - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const theme = THEMES[i % THEMES.length];
          return (
            <motion.button
              type="button"
              key={service.slug}
              className={`fan-card ${theme.card}`}
              onClick={() => go(i)}
              aria-current={offset === 0}
              animate={position(offset)}
              transition={{ type: 'spring', stiffness: 110, damping: 20 }}
              style={{ zIndex: 10 - Math.abs(offset) }}
            >
              <span className="flex items-start justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${theme.chip}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={ICONS[i % ICONS.length]} />
                  </svg>
                </span>
                <span className="fan-number">{service.number}</span>
              </span>

              <span aria-hidden="true" className="contents">
                <ServiceScene index={SCENE_INDEX[service.slug] ?? i} light={i % THEMES.length === 2} />
              </span>

              <span className="mt-auto block pt-4">
                <span className="block text-[22px] font-bold leading-tight tracking-tight">{service.title}</span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {service.items.slice(0, 2).map((item) => (
                    <span key={item.label} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${theme.chip}`}>
                      {item.label}
                    </span>
                  ))}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
      </div>

      <div className="container-page">
        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(active - 1)} className="circle-btn" aria-label="Previous service">
            <Arrow d="M15 6l-6 6 6 6" />
          </button>
          <div className="flex gap-1">
            {services.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.title}`}
                className="group grid h-6 min-w-6 place-items-center"
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-action' : 'w-2 bg-navy/20 group-hover:bg-navy/40'}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(active + 1)} className="circle-btn" aria-label="Next service">
            <Arrow d="M9 6l6 6-6 6" />
          </button>
        </div>

        <div className="mx-auto mt-12 max-w-4xl" aria-live="polite">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.slug}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid gap-8 rounded-3xl bg-paper p-6 ring-1 ring-line md:grid-cols-[0.9fr_1.1fr] md:p-8"
              >
                <div>
                  <p className="text-sm font-semibold text-action">{current.number}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-navy">{current.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{current.summary}</p>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-1.5">
                    <span className="rounded-full border border-action px-4 py-2 text-sm font-semibold text-action">Start with this</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-action text-white">
                      <Arrow />
                    </span>
                  </a>
                </div>
                <ul className="grid content-start gap-2.5">
                  {current.items.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-navy ring-1 ring-line">
                      <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-action text-white">
                        <Arrow d="M5 12l5 5L20 7" className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {item.future && <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">Future</span>}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;
