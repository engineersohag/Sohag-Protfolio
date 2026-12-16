import React from 'react';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/site';
import { publicUrl } from '../../lib/publicUrl';
import { EXPERIENCE, EDUCATION } from '../../data/experience';

// Facts below are taken from the existing portfolio content and résumé.
const FACTS = [
  { label: 'Based in', value: 'Dhaka, Bangladesh, working with clients remotely' },
  { label: 'Experience', value: '2+ years building production web applications' },
  { label: 'Core stack', value: 'PHP, Laravel, CodeIgniter, React.js, JavaScript, TypeScript, MySQL, PostgreSQL' },
  { label: 'AI & automation', value: 'OpenAI API, OCR, n8n, Make.com, GoHighLevel, webhooks' },
  { label: 'Deployment', value: 'Docker, AWS, cPanel, Git & GitHub, CI/CD pipelines' },
  { label: 'Education', value: `${EDUCATION.title}, ${EDUCATION.school} (${EDUCATION.period})` },
  { label: 'Certification', value: 'NSDA Level-3, Web Design & Development (Government of Bangladesh)' },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="section">
    <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <SectionHeader
          id="about-title"
          align="left"
          eyebrow="About me"
          title="An engineer who thinks in business outcomes"
          className="!mb-8"
        />
        <div className="space-y-5 text-base leading-relaxed text-base-content/80 sm:text-[17px]">
          <p>
            I&apos;m Sohag Hosen, a full-stack software engineer with over two years of hands-on experience building
            scalable web applications and digital products. My core expertise is the PHP and Laravel ecosystem, paired
            with modern frontend development in React.js, secure REST APIs and relational databases.
          </p>
          <p>
            I manage the complete lifecycle of a product, from requirements and UI implementation to backend
            development, database design, AI integration, testing, deployment and ongoing maintenance. Whether I&apos;m
            starting from an idea or an existing codebase, I take responsibility for getting it live and keeping it
            healthy.
          </p>
          <p>
            Beyond core development, I build business process automation with n8n, Make.com and GoHighLevel, combined
            with OpenAI APIs and OCR, to remove repetitive work and streamline operations. I use modern AI coding tools
            to work efficiently, while relying on solid engineering fundamentals, clean code and SOLID principles for
            quality.
          </p>
          <p>
            I&apos;ve contributed to production platforms in trading and FinTech, education, sports networking,
            immigration services, media and e-commerce, both independently and as part of engineering teams. If you
            have a business challenge that technology could solve, I&apos;d like to hear about it.
          </p>
        </div>
        <a
          href={publicUrl(PROFILE.resume)}
          download="Resume_of_Sohag_Hosen.pdf"
          className="btn-ghost-brand mt-8"
        >
          <HiOutlineArrowDownTray className="h-4 w-4" /> Download résumé
        </a>
      </div>

      <aside aria-label="At a glance" className="card-surface h-fit p-6 md:p-7 lg:sticky lg:top-28">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">At a glance</h3>
        <dl className="mt-5 divide-y divide-base-content/10">
          {FACTS.map((f) => (
            <div key={f.label} className="grid gap-1 py-3.5 first:pt-0 last:pb-0">
              <dt className="text-xs font-semibold text-primary">{f.label}</dt>
              <dd className="text-sm leading-relaxed text-base-content/85">{f.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>

    <div className="container-x mt-16">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">Experience</h3>
      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="card-surface relative p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-bold text-base-content">{job.role}</p>
              <p className="text-xs font-semibold text-base-content/55">{job.period}</p>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-primary">
              {job.company} <span className="font-medium text-base-content/50">· {job.mode}</span>
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-base-content/75">{job.summary}</p>
            {job.link && (
              <Link to={job.link} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                Read the case study
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default About;
