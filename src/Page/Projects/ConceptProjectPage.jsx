import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiArrowLeft, HiArrowRight, HiCheck, HiOutlineInformationCircle } from 'react-icons/hi2';
import ConceptVisual from '../../Components/ConceptVisual/ConceptVisual';
import ConceptBadge from './ConceptBadge';
import ConceptProjectCard from './ConceptProjectCard';
import { CONCEPT_PROJECTS, CONCEPT_DISCLAIMER, getConceptBySlug } from '../../data/conceptProjects';
import { useBdProject } from '../../hooks/useBdProject';
import { requestContactPrefill } from '../../lib/contactPrefill';
import usePageMeta from '../../hooks/usePageMeta';
import Error from '../Error/Error';

const Block = ({ title, children }) => (
  <section className="card-surface p-6 md:p-7">
    <h2 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">{title}</h2>
    <div className="mt-3">{children}</div>
  </section>
);

const ConceptProjectPage = () => {
  const { slug } = useParams();
  const project = useBdProject(slug, getConceptBySlug);

  usePageMeta(
    project
      ? {
          title: `${project.name}: ${project.title} (কনসেপ্ট)`,
          description: `${project.tagline} সোহাগ হোসেনের কনসেপ্ট সমাধান: ব্যবসায়িক সমস্যা, প্রস্তাবিত সমাধান, মূল ফিচার ও প্রযুক্তি।`,
          path: `/concepts/${project.slug}`,
        }
      : { title: 'প্রজেক্ট পাওয়া যায়নি', path: `/concepts/${slug}`, noindex: true },
  );

  if (!project) return <Error />;

  const index = Math.max(0, CONCEPT_PROJECTS.findIndex((item) => item.slug === project.slug));
  const prev = CONCEPT_PROJECTS[(index - 1 + CONCEPT_PROJECTS.length) % CONCEPT_PROJECTS.length];
  const next = CONCEPT_PROJECTS[(index + 1) % CONCEPT_PROJECTS.length];
  const related = CONCEPT_PROJECTS.filter(
    (c) => c.slug !== project.slug && c.groups[0] === project.groups[0],
  ).slice(0, 3);

  return (
    <article className="container-x pt-28 pb-24 md:pt-32">
      <nav aria-label="Breadcrumb" className="text-sm text-base-content/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="hover:text-base-content">হোম</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/projects" className="hover:text-base-content">প্রজেক্ট</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-base-content">{project.name}</li>
        </ol>
      </nav>

      <header className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <ConceptBadge />
            <span className="chip">{project.category}</span>
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl">{project.name}</h1>
          <p className="mt-3 text-lg font-semibold text-base-content/80">{project.title}</p>
          <p className="lead mt-4">{project.tagline}</p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-warning/25 bg-warning/[0.06] p-4 text-sm leading-relaxed text-base-content/75">
            <HiOutlineInformationCircle className="mt-0.5 h-5 w-5 flex-none text-warning" aria-hidden="true" />
            <p>{CONCEPT_DISCLAIMER}</p>
          </div>
        </div>
        <div className="card-surface overflow-hidden p-2 shadow-[0_30px_60px_-30px_rgba(11,18,32,0.35)]">
          <ConceptVisual project={project} className="h-auto w-full rounded-xl" />
        </div>
      </header>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <Block title="ব্যবসায়িক সমস্যা">
          <p className="leading-relaxed text-base-content/80">{project.problem}</p>
        </Block>
        <Block title="প্রস্তাবিত সমাধান">
          <p className="leading-relaxed text-base-content/80">{project.solution}</p>
        </Block>
        <Block title="মূল ফিচার">
          <ul className="space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[15px] leading-relaxed text-base-content/85">
                <HiCheck className="mt-1 h-4 w-4 flex-none text-primary" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Block>
        <div className="grid gap-5">
          <Block title="প্রত্যাশিত ব্যবসায়িক মূল্য">
            <ul className="space-y-2.5">
              {project.value.map((v) => (
                <li key={v} className="flex gap-2.5 text-[15px] leading-relaxed text-base-content/85">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-base-content/55">
              এই ডিজাইন যে গুণগত সুবিধা চায়। কনসেপ্ট কাজে কোনো পারফরম্যান্স সংখ্যা দাবি করা হয় না।
            </p>
          </Block>
          <Block title="প্রযুক্তি">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      {(project.ux || project.architecture) && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {project.ux && (
            <Block title="ব্যবহারকারীর অভিজ্ঞতা">
              <p className="leading-relaxed text-base-content/80">{project.ux}</p>
            </Block>
          )}
          {project.architecture && (
            <Block title="আর্কিটেকচার">
              <ol className="space-y-2.5">
                {project.architecture.map((layer, i) => (
                  <li key={layer} className="flex gap-3 text-[15px] leading-relaxed text-base-content/85">
                    <span className="grid h-6 w-6 flex-none place-items-center rounded-md bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    {layer}
                  </li>
                ))}
              </ol>
            </Block>
          )}
        </div>
      )}

      {project.experienceNote && (
        <p className="mt-5 flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/[0.06] p-4 text-sm leading-relaxed text-base-content/80">
          <HiCheck className="mt-0.5 h-5 w-5 flex-none text-primary" aria-hidden="true" />
          <span>
            {project.experienceNote}{' '}
            <Link to="/projects?category=fintech&status=real" className="font-semibold text-primary hover:underline">
              বাস্তব FinTech কাজ দেখুন
            </Link>
          </span>
        </p>
      )}

      <section className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-secondary p-8 text-secondary-content md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-2xl font-bold">আপনার ব্যবসার জন্যও কি একই রকম কিছু দরকার?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-75">
            প্রতিটি ব্যবসা আলাদা। লক্ষ্য নিয়ে কথা বলি এবং আপনার প্রক্রিয়া, বাজেট ও সময়ের সঙ্গে মিলিয়ে সমাধান সাজাই।
          </p>
        </div>
        <Link
          to={{ pathname: '/', hash: '#contact' }}
          onClick={() => requestContactPrefill(project.relatedService)}
          className="btn-accent-solid flex-none"
        >
          প্রজেক্ট নিয়ে কথা বলুন <HiArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-14">
          <h2 id="related-title" className="text-xl font-bold text-base-content">সম্পর্কিত কনসেপ্ট প্রজেক্ট</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ConceptProjectCard key={r.slug} project={r} />
            ))}
          </div>
        </section>
      )}

      <nav aria-label="More concept projects" className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link to={`/concepts/${prev.slug}`} className="card-surface card-surface-hover p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content/55">
            <HiArrowLeft className="h-3.5 w-3.5" /> আগের কনসেপ্ট
          </span>
          <span className="mt-1 block font-semibold text-base-content">{prev.name}</span>
          <span className="block text-sm text-base-content/65">{prev.title}</span>
        </Link>
        <Link to={`/concepts/${next.slug}`} className="card-surface card-surface-hover p-5 sm:text-right">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content/55">
            পরের কনসেপ্ট <HiArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 block font-semibold text-base-content">{next.name}</span>
          <span className="block text-sm text-base-content/65">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
};

export default ConceptProjectPage;
