import { useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BRAND, PRODUCTS, bookingLink } from '../content';
import { CountUp, Reveal, Tilt } from './Fx';

/*
 * Founder page (sohagops.com/founder). Content comes from Sohag Hosen's résumé:
 * roles, dates, education and awards are factual — keep them in sync with it.
 */

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent('Hi Sohag, I saw your founder page and would like to talk about a project.')}`;

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/its-engineer-sohag/' },
  { label: 'GitHub', href: 'https://github.com/engineersohag' },
  { label: 'Facebook', href: 'https://www.facebook.com/programmer.sohaghosen' },
];

const ORBIT = ['Laravel', 'React', 'MySQL', 'OpenAI', 'n8n', 'AWS', 'Docker', 'Make.com'];

const STATS = [
  { value: 2, suffix: '+', label: 'Years shipping production apps' },
  { value: PRODUCTS.length, suffix: '', label: 'Live products built' },
  { value: 6, suffix: '', label: 'Industries served' },
  { value: 50, suffix: '+', label: 'Students taught full-stack' },
];

const EXPERIENCE = [
  {
    role: 'Backend Web Developer (PHP & Laravel)',
    company: 'Dhaka Software',
    period: 'Feb 2026 – Present',
    mode: 'On-site',
    summary: 'Production client applications in Laravel, OpenAI Assistant API integrations and cron-based automation. Leads the backend workflow for the team.',
  },
  {
    role: 'Backend Web Developer & Team Lead',
    company: 'Ragory Ltd.',
    period: 'Aug 2025 – Jan 2026',
    mode: 'On-site',
    summary: 'Architecture, database design and delivery for 5+ live production websites, OpenAI and OCR automation, server operations and deployment.',
  },
  {
    role: 'Full-Stack Web Developer',
    company: 'Expart IT Solution',
    period: 'Jun 2025 – Jun 2026',
    mode: 'Remote',
    summary: 'Figma-to-code interfaces with Tailwind CSS and Bootstrap, Laravel backends and REST APIs for web and mobile clients.',
  },
  {
    role: 'Web Developer & Instructor',
    company: 'Hi-Tech IT Institute',
    period: 'Mar 2024 – May 2025',
    mode: 'On-site',
    summary: "Built the institute's internal software in Laravel and taught full-stack web development to 50+ students.",
  },
];

const TOOLKIT = [
  { title: 'Backend', icon: 'M4 6h16v5H4zM4 13h16v5H4zM8 8.5h.01M8 15.5h.01', items: ['PHP', 'Laravel', 'REST APIs', 'MySQL', 'PostgreSQL', 'Firebase'] },
  { title: 'Frontend', icon: 'M4 5h16v11H4zM8 20h8M12 16v4M9 9l-2 2 2 2M15 9l2 2-2 2', items: ['React', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Figma to code'] },
  { title: 'AI & automation', icon: 'M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15z', items: ['OpenAI APIs', 'OCR', 'n8n', 'Make.com', 'GoHighLevel', 'Cron jobs'] },
  { title: 'Cloud & delivery', icon: 'M7 18a4 4 0 01-.5-8 6 6 0 0111.5 1.5A3.5 3.5 0 0117.5 18H7z', items: ['AWS', 'Docker', 'GitHub Actions', 'Linux & cPanel', 'Amazon S3'] },
];

const AWARDS = [
  { title: 'NSDA Government Certified, Level 3', detail: 'Web Design & Development · National Skills Development Authority, Bangladesh' },
  { title: 'First Runner-Up, Best Project Showcase', detail: 'DUET Techfest (DUET Robotics Club), for the “Life Line” project' },
  { title: 'Best Speaker Award (2023)', detail: 'Inter-Department Debate Competition' },
];

/*
 * Sohag's own contribution, worded from the résumé and portfolio records.
 * Products without a confirmed record show no contribution line.
 */
const CONTRIBUTION = {
  'as-above-funding': 'Production development: trading-platform integrations, AI trade review, KYC and payment / payout workflows (Laravel, React, AWS).',
  srncon: 'Built the social network, multi-vendor marketplace and points-to-USD reward system.',
  'multi-skills-global': 'Built the multi-vendor visa marketplace, visa scoring, application tracking and dynamic admin controls.',
  'hi-tech-it-institute': "As Web Developer & Instructor, built the institute's internal Laravel software for student profiles and portal management.",
  athleterated: 'Backend developer in a four-person team: Django-to-Laravel migration, role-based access, live scoring, chat and Stripe / PayPal payments.',
};

const Icon = ({ d, className = 'h-5 w-5', strokeWidth = 1.9 }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Photo in a 3D frame with tech chips orbiting around it. */
const HeroVisual = () => (
  <div className="founder-stage" aria-hidden="true">
    <div className="founder-orbit">
      {ORBIT.map((name, i) => (
        <span key={name} className="founder-orbit-slot" style={{ '--a': `${(360 / ORBIT.length) * i}deg` }}>
          <span className="founder-chip">{name}</span>
        </span>
      ))}
    </div>
    <Tilt max={12} className="founder-card">
      <img src="/founder-hero.webp" alt="" className="h-full w-full object-cover" />
      <span className="founder-card-badge">
        <span className="product-live-dot" /> Available for projects
      </span>
    </Tilt>
    <span className="founder-float founder-float-a">
      <Icon d="M5 12l5 5L20 7" className="h-4 w-4" strokeWidth={2.6} /> 9 live products
    </span>
    <span className="founder-float founder-float-b">
      <Icon d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" className="h-4 w-4" /> Laravel · React · AI
    </span>
  </div>
);

const FounderPage = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const lineScale = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);

  useEffect(() => {
    document.title = `Sohag Hosen, Founder · ${BRAND.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="hero-dark hero-grid relative overflow-hidden pb-20 pt-32 text-white md:pb-28 md:pt-40">
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="kicker-slash kicker-slash-dark">
              Founder · SohagOps
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="mt-5 text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl"
            >
              Sohag <span className="font-serif-accent font-normal italic text-[#60a5fa]">Hosen</span>
            </motion.h1>
            <motion.a
              href="/"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.6 }}
              className="mt-5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white/85 transition hover:border-[#60a5fa]/60 hover:text-white"
            >
              <span className="rounded-full bg-action px-2.5 py-0.5 text-xs font-bold text-white">Founder</span>
              <span className="min-w-0">Founder of SohagOps — Business Systems &amp; Automation for Growing Agencies.</span>
            </motion.a>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.6 }}
              className="mt-5 text-lg font-semibold text-white/85 sm:text-xl"
            >
              Business Systems &amp; Automation Partner
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.19, duration: 0.6 }}
              className="mt-2 text-base font-medium text-[#93c5fd]"
            >
              Full-Stack Engineer specializing in integrations, automation, and custom business software.
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.6 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/65"
            >
              I build the integrations, automations and custom software behind SohagOps. Laravel and React for the product, OpenAI and n8n for the
              automation, AWS and Docker to keep it running. Based in Dhaka, working with teams in the UK and USA.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a {...bookingLink(true)} className="btn-white">
                Book a call
                <Icon d="M5 12h14M13 6l6 6-6 6" className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5">
                WhatsApp
              </a>
              <a href="/files/sohag-hosen-cv.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-navy">
                <Icon d="M12 4v11M7 10l5 5 5-5M5 20h14" className="h-4 w-4" /> Download CV
              </a>
            </motion.div>
            <ul className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-white/55">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>

        <div className="container-page relative mt-16">
          <div className="grid grid-cols-2 gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl px-4 py-4">
                <p className="text-4xl font-extrabold text-white">
                  <CountUp to={s.value} />
                  {s.suffix}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="founder-exp">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="kicker-slash">Experience</p>
            <h2 id="founder-exp" className="display-title mt-4">
              Where the <span className="text-action">work</span> happened
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              From teaching full-stack development to leading backend teams, every role has been about shipping software that real customers use.
            </p>
            <div className="mt-8 rounded-[24px] bg-navy p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Education</p>
              <p className="mt-2 text-lg font-extrabold">Diploma in Engineering, Computer Science &amp; Technology</p>
              <p className="mt-1 text-sm text-white/65">Lakshmipur Polytechnic Institute · 2022 – 2025 · CGPA 3.62 / 4.00</p>
            </div>
          </Reveal>
          <div className="relative pl-8">
            <span className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-line" aria-hidden="true" />
            <motion.span style={{ scaleY: reduce ? 1 : lineScale }} className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-action" aria-hidden="true" />
            <ol className="space-y-5">
              {EXPERIENCE.map((job, i) => (
                <Reveal as="li" key={job.company} delay={i * 0.06} className="relative">
                  <span className="absolute -left-8 top-6 grid h-6 w-6 place-items-center rounded-full bg-action ring-4 ring-paper">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </span>
                  <Tilt max={4} className="founder-job">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold text-navy">{job.role}</h3>
                        <p className="text-sm font-semibold text-action">{job.company}</p>
                      </div>
                      <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-navy ring-1 ring-line">{job.period}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{job.summary}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted/70">{job.mode}</p>
                  </Tilt>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28" aria-labelledby="founder-tools">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-page relative">
          <Reveal className="max-w-2xl">
            <p className="kicker-slash kicker-slash-dark">Toolkit</p>
            <h2 id="founder-tools" className="mt-4 text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl">
              The stack behind <span className="text-[#60a5fa]">the systems</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLKIT.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.07}>
                <Tilt max={10} className="founder-tool">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-action text-white shadow-lg shadow-action/30">
                    <Icon d={group.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{group.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-semibold text-white/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="founder-products">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="kicker-slash">Built and shipped</p>
              <h2 id="founder-products" className="display-title mt-4">
                Products I <span className="text-action">built</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                Live platforms I have built or worked on across my career. They are not all SohagOps client projects.
              </p>
            </div>
            <a href="/#products" className="inline-flex items-center gap-2 font-bold text-action">
              See all product details
              <Icon d="M5 12h14M13 6l6 6-6 6" className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, i) => (
              <Reveal as="li" key={product.slug} delay={Math.min(i, 5) * 0.05}>
                <a href={product.url} target="_blank" rel="noopener noreferrer" className="founder-product group">
                  <span className="relative block aspect-[16/9] overflow-hidden rounded-xl bg-paper">
                    <img src={product.image} alt={`${product.name} live website`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate font-extrabold text-navy">{product.name}</span>
                      <span className="block truncate text-xs font-semibold uppercase tracking-wider text-muted">{product.category}</span>
                    </span>
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-paper text-navy transition group-hover:rotate-45 group-hover:bg-action group-hover:text-white">
                      <Icon d="M7 17L17 7M9 7h8v8" className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted">{product.summary}</span>
                  {CONTRIBUTION[product.slug] && (
                    <span className="mt-3 block rounded-xl bg-paper px-3 py-2 text-xs leading-relaxed text-navy">
                      <span className="font-bold">My role: </span>
                      {CONTRIBUTION[product.slug]}
                    </span>
                  )}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Awards + CTA */}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="founder-awards">
        <div className="container-page">
          <Reveal>
            <p className="kicker-slash">Recognition</p>
            <h2 id="founder-awards" className="display-title mt-4">
              Awards &amp; <span className="text-action">certification</span>
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {AWARDS.map((award, i) => (
              <Reveal as="li" key={award.title} delay={i * 0.08}>
                <Tilt max={8} className="founder-award">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fef3c7] text-[#b45309]">
                    <Icon d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8M10 17h4" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-navy">{award.title}</h3>
                  <p className="mt-2 text-sm text-muted">{award.detail}</p>
                </Tilt>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-16">
            <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-12 text-center text-white sm:px-12">
              <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
              <h2 className="relative text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">Have a workflow that keeps breaking?</h2>
              <p className="relative mx-auto mt-4 max-w-xl text-white/65">Tell me what your team is retyping, chasing or rebuilding every week. I will tell you how to fix it.</p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <a {...bookingLink(true)} className="btn-white">
                  Book a discovery call
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold text-white">
                  Chat on WhatsApp
                </a>
              </div>
              <p className="relative mt-5 text-sm text-white/60">
                Or email{' '}
                <a href={`mailto:${BRAND.email}`} className="font-semibold text-white underline-offset-4 hover:underline">
                  {BRAND.email}
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default FounderPage;
