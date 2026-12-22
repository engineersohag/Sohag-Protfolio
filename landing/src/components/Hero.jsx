import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { BRAND, PROCESS, SERVICES, TOOL_GROUPS } from '../content';
import { CountUp, NodeField } from './Fx';

const INNER = ['HubSpot', 'ClickUp', 'Zapier', 'Google'];
const OUTER = ['GoHighLevel', 'Make', 'n8n', 'Asana', 'Zoom', 'Stripe'];

const TOOL_COUNT = TOOL_GROUPS.reduce((sum, group) => sum + group.tools.length, 0);

const Orbit = ({ tools, radius, duration, reverse = false, tone = 'blue' }) => (
  <div
    className={`orbit ${reverse ? 'orbit-reverse' : ''}`}
    style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius, '--dur': `${duration}s` }}
  >
    {tools.map((tool, i) => {
      const angle = (360 / tools.length) * i;
      return (
        <div key={tool} className="orbit-slot" style={{ transform: `rotateZ(${angle}deg) translateX(${radius}px)` }}>
          <div style={{ transform: `rotateZ(${-angle}deg)` }}>
            <div className="orbit-counter">
              <div className="orbit-face">
                <span className={`orbit-chip ${tone === 'green' ? 'orbit-chip-green' : ''}`}>{tool}</span>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

const SystemScene = () => {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 60, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 60, damping: 18 });

  const onMove = (event) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div
      className="scene relative mx-auto aspect-square w-full max-w-[520px]"
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-hidden="true"
    >
      <motion.div className="stage absolute inset-0" style={{ rotateX, rotateY }}>
        <div className="orbit-plane">
          <Orbit tools={INNER} radius={130} duration={28} />
          <Orbit tools={OUTER} radius={215} duration={44} reverse tone="green" />
        </div>

        <div className="core">
          <div className="core-glow" />
          <div className="core-cube">
            {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
              <div key={face} className={`cube-face cube-${face}`}>
                <svg viewBox="0 0 32 32" className="h-9 w-9">
                  <path
                    d="M21.2 11.1c-.5-2.1-2.7-3.3-5.6-3.3-3.5 0-5.8 1.7-5.8 4 0 2.2 1.8 3.3 5.6 4 4.2.8 6.8 2.1 6.8 4.8 0 2.8-2.8 4.6-6.6 4.6-3.5 0-6-1.5-6.4-3.8"
                    fill="none"
                    stroke="#F8FAFC"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="23.4" cy="23.6" r="2.3" fill="#34D399" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="float-card left-0 top-[4%]"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <span className="status-dot h-2 w-2 rounded-full bg-signal" />
        <span>
          <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">HubSpot</span>
          New lead captured
        </span>
      </motion.div>
      <motion.div
        className="float-card float-card-slow right-0 top-[74%]"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-action/30 text-[11px] text-white">✓</span>
        <span>
          <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">ClickUp</span>
          Delivery task opened
        </span>
      </motion.div>
      <motion.div
        className="float-card bottom-[2%] left-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7 }}
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-signal/30 text-[11px] text-white">↻</span>
        <span>
          <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">Report</span>
          Weekly update drafted
        </span>
      </motion.div>
    </div>
  );
};

const STATS = [
  { value: SERVICES.length, suffix: '', label: 'Core service lines' },
  { value: TOOL_COUNT, suffix: '+', label: 'Platforms we connect' },
  { value: PROCESS.length, suffix: '-step', label: 'Delivery process' },
  { value: 2, suffix: '', label: 'Markets: UK & USA' },
];

const words = BRAND.tagline.split(' ');

const Hero = () => {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="hero relative overflow-hidden text-white">
      <NodeField className="absolute inset-0 h-full w-full" />
      <div className="hero-aurora pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-10 pb-16 pt-28 md:pt-36 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24">
        <div>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            {BRAND.role}
          </motion.p>

          <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.04]">
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className={`mr-[0.25em] inline-block ${i >= 2 ? 'text-gradient' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 40, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            {BRAND.heroLead}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            <a href="#contact" className="btn-primary btn-glow">
              Book a discovery call
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="#services" className="btn-secondary">
              Explore services
            </a>
          </motion.div>

          <motion.p
            className="mt-6 text-sm text-white/55"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            Founded by {BRAND.founder} · Keep the tools you already use · One workflow at a time
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SystemScene />
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur-sm">
        <dl className="container-page grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col px-2 text-center md:border-l md:border-white/10 md:first:border-l-0">
              <dt className="order-2 mt-1 text-xs uppercase tracking-[0.14em] text-white/55">{stat.label}</dt>
              <dd className="order-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
