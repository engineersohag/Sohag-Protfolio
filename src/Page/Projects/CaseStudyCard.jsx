import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import ProjectImage from '../../Components/ProjectImage/ProjectImage';

/** Card for real projects that have a full case-study page. */
const CaseStudyCard = ({ project }) => (
  <article className="card-surface card-surface-hover group relative flex h-full flex-col overflow-hidden">
    <div className="relative aspect-[16/10] overflow-hidden border-b border-base-content/10 bg-base-200">
      <ProjectImage
        src={project.image}
        alt={`Screenshot of the ${project.name} website`}
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute left-3 top-3 rounded-full bg-[#0b1220]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
        Real project · Live
      </span>
    </div>
    <div className="flex flex-1 flex-col p-5 md:p-6">
      <span className="text-xs font-medium text-base-content/55">{project.category}</span>
      <h3 className="mt-2 text-lg font-bold leading-snug text-base-content">
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {project.name}
        </Link>
      </h3>
      <p className="text-sm font-medium text-base-content/75">{project.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-base-content/65">{project.tagline}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-[gap] group-hover:gap-2.5">
          Read case study <HiArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-1 text-sm font-medium text-base-content/70 hover:text-base-content"
        >
          Live website <HiArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  </article>
);

export default CaseStudyCard;
