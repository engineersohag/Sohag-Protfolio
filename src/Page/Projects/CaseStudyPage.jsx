import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiArrowRight, HiArrowUpRight, HiCheck, HiOutlineClock, HiOutlineLockClosed } from 'react-icons/hi2';
import ProjectImage from '../../Components/ProjectImage/ProjectImage';
import { getRealProjectBySlug } from '../../data/realProjects';
import { requestContactPrefill } from '../../lib/contactPrefill';
import usePageMeta from '../../hooks/usePageMeta';
import Error from '../Error/Error';

const FeatureList = ({ title, intro, items, icon: Icon, tone }) => (
  <section className="card-surface p-6 md:p-7">
    <div className="flex items-center gap-2.5">
      <span className={`grid h-8 w-8 place-items-center rounded-lg ${tone}`}>
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <h2 className="text-lg font-bold text-base-content">{title}</h2>
    </div>
    <p className="mt-2 text-sm text-base-content/60">{intro}</p>
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-base-content/85">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-current opacity-50" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  </section>
);

/** Case-study page for real projects (e.g. Hi-Tech IT Institute). */
const CaseStudyPage = () => {
  const { slug } = useParams();
  const project = getRealProjectBySlug(slug);
  const [active, setActive] = useState(0);

  usePageMeta(
    project
      ? {
          title: `${project.name}: ${project.title} (Case Study)`,
          description: `${project.tagline} Case study by Sohag Hosen covering live features, platform portals and roadmap.`,
          path: `/projects/${project.slug}`,
        }
      : { title: 'Project not found', path: `/projects/${slug}`, noindex: true },
  );

  if (!project) return <Error />;
  const current = project.gallery[active] || project.gallery[0];

  return (
    <article className="container-x pt-28 pb-24 md:pt-32">
      <nav aria-label="Breadcrumb" className="text-sm text-base-content/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-base-content">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/projects" className="hover:text-base-content">Projects</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-base-content">{project.name}</li>
        </ol>
      </nav>

      <header className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" /> Real project · Live website
            </span>
            <span className="chip">{project.category}</span>
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl">{project.name}</h1>
          <p className="mt-3 text-lg font-semibold text-base-content/80">{project.title}</p>
          <p className="lead mt-4">{project.overview}</p>
          {project.role && (
            <p className="mt-4 rounded-xl border border-base-content/10 bg-base-200/70 p-4 text-sm leading-relaxed text-base-content/80">
              <span className="font-semibold text-base-content">My role: </span>
              {project.role}
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-brand">
              Visit live website <HiArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to={{ pathname: '/', hash: '#contact' }}
              onClick={() => requestContactPrefill(project.relatedService)}
              className="btn-ghost-brand"
            >
              Discuss a similar platform
            </Link>
          </div>
        </div>
        <figure>
          <div className="card-surface overflow-hidden p-2 shadow-[0_30px_60px_-30px_rgba(11,18,32,0.35)]">
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-base-200">
              <ProjectImage
                key={current.src}
                src={current.src}
                alt={current.alt}
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Screenshots">
            {project.gallery.map((g, i) => (
              <button
                key={g.src}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-label={`Show screenshot: ${g.alt}`}
                className={`overflow-hidden rounded-lg border-2 transition ${active === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <ProjectImage src={g.src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            ))}
          </div>
          <figcaption className="mt-2 text-xs text-base-content/55">Screenshots of the public website at hi-techit.institute.</figcaption>
        </figure>
      </header>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <section className="card-surface p-6 md:p-7">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">The business problem</h2>
          <p className="mt-3 leading-relaxed text-base-content/80">{project.problem}</p>
        </section>
        <section className="card-surface p-6 md:p-7">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">The solution</h2>
          <p className="mt-3 leading-relaxed text-base-content/80">{project.solution}</p>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <FeatureList
          title="Live website functionality"
          intro="Publicly visible on the live website."
          items={project.live}
          icon={HiCheck}
          tone="bg-primary/10 text-primary"
        />
        <FeatureList
          title="Platform portals"
          intro="Sign-in areas for students and staff, as described by the platform. These sit behind a login."
          items={project.platform}
          icon={HiOutlineLockClosed}
          tone="bg-info/10 text-info"
        />
        <FeatureList
          title="Planned capabilities"
          intro="Roadmap direction, not presented as live functionality."
          items={project.planned}
          icon={HiOutlineClock}
          tone="bg-warning/10 text-warning"
        />
      </div>

      <section className="card-surface mt-5 p-6 md:p-7">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">Technology & platform</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </section>

      <section className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-secondary p-8 text-secondary-content md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-2xl font-bold">Running a school, institute or training business?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-75">
            Online admissions, student portals, certificate verification and branch management can all be shaped
            around how your institution works.
          </p>
        </div>
        <Link
          to={{ pathname: '/', hash: '#contact' }}
          onClick={() => requestContactPrefill(project.relatedService)}
          className="btn-accent-solid flex-none"
        >
          Discuss Your Project <HiArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
};

export default CaseStudyPage;
