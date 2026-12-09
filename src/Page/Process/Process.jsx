import React from 'react';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const STEPS = [
  {
    title: 'Understand the Business',
    text: 'We talk through your goals, customers, current tools and what success looks like for you.',
  },
  {
    title: 'Identify the Problem',
    text: 'I look at where time, enquiries or revenue are being lost and separate symptoms from root causes.',
  },
  {
    title: 'Plan the Right Solution',
    text: 'You receive a clear scope, timeline and recommended approach, choosing the simplest option that works.',
  },
  {
    title: 'Design & Develop',
    text: 'Work happens in small, reviewable milestones so you can see progress and give feedback early.',
  },
  {
    title: 'Test & Optimize',
    text: 'Features are tested across devices and real scenarios, then refined for speed, security and usability.',
  },
  {
    title: 'Launch & Support',
    text: 'A careful launch, a handover of everything you need, and ongoing support as your business grows.',
  },
];

const Process = () => (
  <section id="process" aria-labelledby="process-title" className="section bg-base-200/60">
    <div className="container-x">
      <SectionHeader
        id="process-title"
        eyebrow="How I work"
        title="A clear, collaborative process from idea to launch"
        subtitle="No jargon and no surprises. You always know what is being built, why, and what comes next."
      />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal as="li" key={step.title} delay={(i % 3) * 0.06} className="card-surface relative p-6 md:p-7">
            <span className="text-sm font-bold text-primary" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-lg font-bold text-base-content">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
