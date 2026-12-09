import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import ConceptVisual from '../../Components/ConceptVisual/ConceptVisual';
import ConceptBadge from './ConceptBadge';

const ConceptProjectCard = ({ project }) => (
  <article className="card-surface card-surface-hover group relative flex h-full flex-col overflow-hidden">
    <div className="aspect-[16/10] overflow-hidden border-b border-base-content/10">
      <ConceptVisual
        project={project}
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
    <div className="flex flex-1 flex-col p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <ConceptBadge />
        <span className="text-xs font-medium text-base-content/55">{project.category}</span>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug text-base-content">
        <Link
          to={`/concepts/${project.slug}`}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {project.name}
        </Link>
      </h3>
      <p className="text-sm font-medium text-base-content/75">{project.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-base-content/65">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tech.slice(0, 4).map((t) => (
          <li key={t} className="chip !text-[11px]">
            {t}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary transition-[gap] group-hover:gap-2.5">
        View case study <HiArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </div>
  </article>
);

export default ConceptProjectCard;
