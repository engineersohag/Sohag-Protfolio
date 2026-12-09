import React from 'react';
import {
  HiOutlineCodeBracketSquare,
  HiOutlineLightBulb,
  HiOutlineBolt,
  HiOutlineShieldCheck,
  HiOutlineChatBubbleOvalLeftEllipsis,
  HiOutlineCalendarDays,
  HiOutlineLifebuoy,
} from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const STRENGTHS = [
  {
    icon: HiOutlineCodeBracketSquare,
    title: 'Full-stack development experience',
    text: 'Frontend, backend, databases, integrations and deployment, so one person can own the whole solution.',
  },
  {
    icon: HiOutlineLightBulb,
    title: 'Business-focused problem solving',
    text: 'I start with the outcome you need, then recommend the simplest technology that achieves it.',
  },
  {
    icon: HiOutlineBolt,
    title: 'Modern web technologies',
    text: 'Laravel, React, AI APIs and automation platforms, chosen for reliability rather than hype.',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Clean, maintainable code',
    text: 'Readable, documented and structured to be easy to extend, whether by me or your future team.',
  },
  {
    icon: HiOutlineChatBubbleOvalLeftEllipsis,
    title: 'Direct communication',
    text: 'You work with me directly, with no account managers in between, plus regular, plain-English updates.',
  },
  {
    icon: HiOutlineCalendarDays,
    title: 'Reliable delivery',
    text: 'Agreed milestones, transparent progress and honest conversations if priorities need to change.',
  },
  {
    icon: HiOutlineLifebuoy,
    title: 'Long-term technical support',
    text: 'Help after launch with maintenance, improvements and new features as your business evolves.',
  },
];

const WhyMe = () => (
  <section id="why" aria-labelledby="why-title" className="section">
    <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeader
          id="why-title"
          align="left"
          className="!mb-0"
          eyebrow="Why work with me"
          title="A technical partner who cares about the business result"
          subtitle="You get end-to-end ownership of your project from someone who understands the code and the commercial reasons behind it."
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {STRENGTHS.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.05} className={i === STRENGTHS.length - 1 ? 'sm:col-span-2' : ''}>
              <div className="card-surface flex h-full gap-4 p-5 md:p-6">
                <Icon className="h-6 w-6 flex-none text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-base-content">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-base-content/70">{s.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyMe;
