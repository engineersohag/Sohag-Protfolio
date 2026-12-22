import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from './Fx';

const ICONS = [
  <path key="a" d="M4 7h6v6H4zM14 11h6v6h-6zM10 10h4M7 13v4h7" />,
  <path key="b" d="M12 3v3M12 18v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M3 12h3M18 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1M12 8a4 4 0 100 8 4 4 0 000-8z" />,
  <path key="c" d="M4 19h16M6 16l4-5 3 3 5-7M18 7h-3M18 7v3" />,
  <path key="d" d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
];

/** 3D coverflow: the active service faces forward, neighbours turn away. */
const Services = ({ services }) => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = services.length;
  const startX = useRef(null);

  const go = (i) => setActive(((i % count) + count) % count);

  useEffect(() => {
    if (reduce || paused || count < 2) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % count), 5500);
    return () => clearInterval(id);
  }, [reduce, paused, count]);

  const current = services[active] || services[0];

  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-white py-20 md:py-28" aria-labelledby="services-title">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-action/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker">Services</p>
            <h2 id="services-title" className="section-title mt-4 max-w-2xl">
              Four ways to make your business systems work together.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Pick the problem that hurts most. Every engagement starts small, keeps your existing tools, and is built to be handed over.
          </p>
        </Reveal>

        <div
          className="coverflow mt-14"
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
            const abs = Math.abs(offset);
            return (
              <motion.button
                type="button"
                key={service.slug}
                className={`cover-card ${offset === 0 ? 'cover-card-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`${service.title}${offset === 0 ? ' (selected)' : ''}`}
                aria-current={offset === 0}
                animate={{
                  x: `${offset * 62}%`,
                  rotateY: offset * -38,
                  z: -abs * 160,
                  scale: offset === 0 ? 1 : 0.86,
                  opacity: abs > 1.5 ? 0 : 1 - abs * 0.35,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                style={{ zIndex: 10 - abs }}
              >
                <span className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {ICONS[i % ICONS.length]}
                    </svg>
                  </span>
                  <span className="text-5xl font-semibold text-white/15">{service.number}</span>
                </span>
                <span className="mt-8 block text-2xl font-semibold tracking-tight">{service.title}</span>
                <span className="mt-3 block text-sm leading-relaxed text-white/75">{service.summary}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(active - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-navy/40" aria-label="Previous service">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <div className="flex gap-2">
            {services.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-action' : 'w-2 bg-navy/20 hover:bg-navy/40'}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(active + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-navy/40" aria-label="Next service">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-3xl" aria-live="polite">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.slug}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="card p-6 md:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">What {current.title} covers</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {current.items.map((item) => (
                    <li key={item.label} className="flex items-start gap-3 rounded-xl bg-paper px-4 py-3 text-sm text-navy ring-1 ring-line">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-none text-signal" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      <span className="flex-1">{item.label}</span>
                      {item.future && (
                        <span className="flex-none rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">Future</span>
                      )}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-action hover:gap-3 transition-all">
                  Talk about {current.title.toLowerCase()}
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;
