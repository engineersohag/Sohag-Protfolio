import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiOutlineArrowDownTray } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa';
import { PROFILE, SOCIALS } from '../../data/site';
import { publicUrl } from '../../lib/publicUrl';
import { INDUSTRIES, STATS } from '../../data/stats';
import CountUp from '../../Components/CountUp/CountUp';

const SOCIAL_ICONS = { linkedin: FaLinkedinIn, github: FaGithub, facebook: FaFacebookF };


const FOCUS = [
  { title: 'Business websites', text: 'Fast, credible and built to generate enquiries.' },
  { title: 'AI-powered solutions', text: 'Assistants and smart features for real workflows.' },
  { title: 'Workflow automation', text: 'Less manual work across your existing tools.' },
];

const Introduction = () => (
  <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
    <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
    <div className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-accent/15 blur-3xl glow-drift" aria-hidden="true" />
    <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="min-w-0">
        <p className="eyebrow hero-rise mb-6">{PROFILE.title}</p>
        <h1 id="hero-title" className="heading-xl hero-rise text-base-content" style={{ '--d': '80ms' }}>
          Helping businesses turn digital challenges into{' '}
          <span className="relative text-primary sm:whitespace-nowrap">
            growth opportunities
            <svg
              className="absolute -bottom-2 left-0 hidden h-3 w-full text-accent sm:block"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M2 9 C 80 2, 220 2, 298 8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </span>
          .
        </h1>
        <p className="lead hero-rise mt-7 max-w-2xl" style={{ '--d': '180ms' }}>
          I help businesses build better digital experiences, automate operations, and develop intelligent technology
          solutions that improve efficiency and customer engagement.
        </p>

        <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ '--d': '280ms' }}>
          <Link to={{ pathname: '/', hash: '#contact' }} className="btn-brand !px-7 !py-3.5 text-base">
            Discuss Your Project <HiArrowRight className="h-4 w-4" />
          </Link>
          <Link to={{ pathname: '/', hash: '#work' }} className="btn-ghost-brand !px-7 !py-3.5 text-base">
            Explore My Work
          </Link>
        </div>

        <dl className="hero-rise mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-base-content/10 pt-7 sm:grid-cols-4" style={{ '--d': '380ms' }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-base-content">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-1 text-xs leading-snug text-base-content/60">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-rise mt-7" style={{ '--d': '460ms' }}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/50">
            Production platforms delivered across
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {INDUSTRIES.map((i) => (
              <li key={i} className="chip">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero-rise relative mx-auto w-full max-w-md lg:max-w-none" style={{ '--d': '200ms' }}>
        {/* Floating capability labels (decorative) */}
        <div className="float-slow absolute -left-6 top-16 z-10 hidden rounded-xl border border-base-content/10 bg-base-100/90 px-3.5 py-2.5 shadow-lg backdrop-blur md:block" aria-hidden="true">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-base-content/50">Build</p>
          <p className="text-sm font-bold text-base-content">Laravel · React</p>
        </div>
        <div className="float-slow absolute -right-4 top-[42%] z-10 hidden rounded-xl border border-base-content/10 bg-base-100/90 px-3.5 py-2.5 shadow-lg backdrop-blur md:block" style={{ '--d': '1.6s' }} aria-hidden="true">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-base-content/50">Integrate</p>
          <p className="text-sm font-bold text-base-content">AI &amp; automation</p>
        </div>
        <div className="card-surface relative overflow-hidden p-3 shadow-[0_30px_60px_-30px_rgba(11,18,32,0.35)]">
          <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-base-200">
            <picture>
              <source srcSet={publicUrl(PROFILE.photo)} type="image/webp" />
              <img
                src={publicUrl(PROFILE.photoFallback)}
                alt="Portrait of Sohag Hosen, Business Growth & Technology Consultant"
                width="720"
                height="720"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </picture>
            <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#0b1220]/80 p-4 text-white backdrop-blur-md">
              <p className="text-base font-bold">{PROFILE.name}</p>
              <p className="text-xs text-white/70">Full-stack engineer · AI &amp; automation · Dhaka, working remotely</p>
            </div>
          </div>
          <ul className="grid gap-2 p-2 pt-4">
            {FOCUS.map((f) => (
              <li key={f.title} className="flex items-start gap-3 rounded-lg p-2">
                <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-accent" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-base-content">{f.title}</span>
                  <span className="block text-sm text-base-content/65">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
          {SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.id];
            return (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${PROFILE.name} on ${s.label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-base-content/10 text-base-content/70 transition hover:border-base-content/30 hover:text-base-content"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <a
            href={publicUrl(PROFILE.resume)}
            download="Resume_of_Sohag_Hosen.pdf"
            className="ml-1 inline-flex h-10 items-center gap-2 rounded-full border border-base-content/10 px-4 text-sm font-medium text-base-content/75 transition hover:border-base-content/30 hover:text-base-content"
          >
            <HiOutlineArrowDownTray className="h-4 w-4" /> Résumé
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Introduction;
