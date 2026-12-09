import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiCheck } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import ServiceIcon from '../../Components/Icons/ServiceIcon';
import Reveal from '../../Components/Reveal/Reveal';
import { SERVICES } from '../../data/services';
import { requestContactPrefill } from '../../lib/contactPrefill';

const ServiceCard = ({ service }) => (
  <article className="card-surface card-surface-hover group flex h-full flex-col p-6 md:p-7">
    <div className="flex items-start justify-between gap-4">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
        <ServiceIcon name={service.icon} className="h-5 w-5" />
      </span>
    </div>
    <h3 className="mt-5 text-lg font-bold leading-snug text-base-content">{service.title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-base-content/70">{service.summary}</p>

    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50">Problems it solves</p>
      <ul className="mt-2 space-y-1.5">
        {service.solves.map((s) => (
          <li key={s} className="text-sm leading-relaxed text-base-content/75">
            {s}
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50">What you get</p>
      <ul className="mt-2 space-y-1.5">
        {service.benefits.map((b) => (
          <li key={b} className="flex gap-2 text-sm leading-relaxed text-base-content/85">
            <HiCheck className="mt-0.5 h-4 w-4 flex-none text-primary" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
    </div>

    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Typical technologies">
      {service.tech.map((t) => (
        <li key={t} className="chip !text-[11px]">
          {t}
        </li>
      ))}
    </ul>

    <div className="mt-auto pt-6">
      <Link
        to={{ pathname: '/', hash: '#contact' }}
        onClick={() => requestContactPrefill(service.projectType)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-[gap]"
        aria-label={`Discuss ${service.title}`}
      >
        Discuss this service <HiArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </article>
);

const Services = () => (
  <section id="services" aria-labelledby="services-title" className="section">
    <div className="container-x">
      <SectionHeader
        id="services-title"
        eyebrow="Services"
        title="Digital solutions built around your business goals"
        subtitle="From a credible website to AI assistants and end-to-end automation, every engagement starts with the business outcome you need, then the right technology to get there."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <Reveal key={service.id} delay={(i % 3) * 0.05} className="h-full">
            <ServiceCard service={service} />
          </Reveal>
        ))}
        <Reveal delay={0.1} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-2xl bg-secondary p-7 text-secondary-content">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">Not sure where to start?</p>
              <h3 className="mt-3 text-xl font-bold leading-snug">Tell me about the problem. I will suggest the right solution.</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-75">
                Many projects combine several services. Share what is slowing your business down and we will plan the
                simplest effective approach together.
              </p>
            </div>
            <Link
              to={{ pathname: '/', hash: '#contact' }}
              onClick={() => requestContactPrefill('Other / Not sure yet')}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-content transition hover:brightness-105"
            >
              Start a conversation <HiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Services;
