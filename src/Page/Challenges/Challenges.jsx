import React from 'react';
import { HiArrowLongRight } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

// Common problems businesses face. These are general patterns, not client case claims.
const CHALLENGES = [
  {
    problem: 'Visitors leave because the website feels outdated, slow or confusing.',
    solution: 'A fast, mobile-first website with clear messaging and obvious next steps.',
  },
  {
    problem: 'Enquiries are missed because contact forms and inboxes are not monitored well.',
    solution: 'Reliable lead capture with instant notifications and an organised enquiry inbox.',
  },
  {
    problem: 'The team spends hours on repetitive manual tasks and data entry.',
    solution: 'Workflow automation that moves data between tools and triggers the next step.',
  },
  {
    problem: 'Customers wait too long for answers to simple questions.',
    solution: 'AI chatbots and WhatsApp automation that respond instantly and escalate when needed.',
  },
  {
    problem: 'Business tools do not talk to each other, so information is duplicated.',
    solution: 'API integrations that connect payments, CRM, calendars and operations.',
  },
  {
    problem: 'Leads are tracked in spreadsheets and follow-ups slip through the cracks.',
    solution: 'A CRM pipeline with lead scoring, assignment and automated reminders.',
  },
];

const Challenges = () => (
  <section id="challenges" aria-labelledby="challenges-title" className="section bg-base-200/60">
    <div className="container-x">
      <SectionHeader
        id="challenges-title"
        eyebrow="Challenges & solutions"
        title="Common digital problems I help businesses solve"
        subtitle="Most growth problems are not about technology for its own sake. They are about lost enquiries, wasted time and slow responses. Here is how the right solution addresses each one."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {CHALLENGES.map((c, i) => (
          <Reveal key={c.problem} delay={(i % 2) * 0.05}>
            <article className="card-surface flex h-full flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-error/80">Challenge</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-base-content/80">{c.problem}</p>
              </div>
              <HiArrowLongRight className="hidden h-6 w-6 flex-none text-base-content/30 sm:block" aria-hidden="true" />
              <div className="flex-1 rounded-xl bg-primary/[0.06] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Solution</p>
                <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-base-content">{c.solution}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Challenges;
