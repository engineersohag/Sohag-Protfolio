import React, { useCallback, useEffect, useMemo, useState } from 'react';
import ProjectCard from '../../Components/Animation/Cards/ProjectCard';
import ProjectDetailsModal from './ProjectDetailsModal';
import ConceptProjectCard from './ConceptProjectCard';
import CaseStudyCard from './CaseStudyCard';
import Reveal from '../../Components/Reveal/Reveal';
import { PROJECT_FILTERS } from '../../data/projectGroups';
import { CONCEPT_DISCLAIMER } from '../../data/conceptProjects';
import { buildProjectIndex, filterProjects, indexFromApi } from './projectIndex';
import { publicUrl } from '../../lib/publicUrl';
import { localizeProductionProject } from '../../data/productionCopy';
import { loadBd } from '../../lib/siteApi';

const STATUS = [
  { id: 'all', label: 'সব' },
  { id: 'real', label: 'বাস্তব প্রজেক্ট' },
  { id: 'concept', label: 'কনসেপ্ট' },
];

const CardSkeleton = () => (
  <div className="card-surface h-[420px] overflow-hidden" aria-hidden="true">
    <div className="skeleton-shimmer aspect-[16/10]" />
    <div className="space-y-3 p-6">
      <div className="skeleton-shimmer h-4 w-3/4 rounded" />
      <div className="skeleton-shimmer h-3 w-full rounded" />
      <div className="skeleton-shimmer h-3 w-5/6 rounded" />
    </div>
  </div>
);

const Chip = ({ active, onClick, children, count }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,color,border-color] duration-200 sm:text-[13px] ${
      active
        ? 'bg-secondary text-secondary-content'
        : 'border border-base-content/15 text-base-content/70 hover:border-base-content/35 hover:text-base-content'
    }`}
  >
    {children}
    {count !== undefined && <span className={`ml-1.5 ${active ? 'opacity-70' : 'text-base-content/40'}`}>{count}</span>}
  </button>
);

/**
 * Filterable project grid used on the home page (limited) and /projects (full).
 */
const ProjectExplorer = ({ pageSize = 9, initialGroup = 'all', initialStatus = 'all', onChange, compact = false, allowMore = true, footer }) => {
  const [json, setJson] = useState([]);
  const [apiIndex, setApiIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [group, setGroup] = useState(initialGroup);
  const [status, setStatus] = useState(initialStatus);
  const [visible, setVisible] = useState(pageSize);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadBd('/api/projects').then((apiRows) => {
      if (cancelled) return;
      if (Array.isArray(apiRows) && apiRows.length) {
        setApiIndex(indexFromApi(apiRows));
        setLoading(false);
        return;
      }
      fetch(publicUrl('/projects.json'))
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => !cancelled && setJson(Array.isArray(data) ? data.map(localizeProductionProject) : []))
        .catch(() => !cancelled && setError(true))
        .finally(() => !cancelled && setLoading(false));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => setGroup(initialGroup), [initialGroup]);
  useEffect(() => setStatus(initialStatus), [initialStatus]);

  const index = useMemo(() => apiIndex || buildProjectIndex(json), [apiIndex, json]);
  const filtered = useMemo(() => filterProjects(index, { group, status }), [index, group, status]);
  const counts = useMemo(
    () => Object.fromEntries(PROJECT_FILTERS.map((f) => [f.id, filterProjects(index, { group: f.id, status }).length])),
    [index, status],
  );
  const shown = filtered.slice(0, visible);
  const hasConcepts = shown.some((i) => i.kind === 'concept');

  const update = (next) => {
    const g = next.group ?? group;
    const s = next.status ?? status;
    setGroup(g);
    setStatus(s);
    setVisible(pageSize);
    onChange?.({ group: g, status: s });
  };

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <div>
      <div className={`flex flex-col gap-4 ${compact ? 'items-center' : 'lg:flex-row lg:items-center lg:justify-between'}`}>
        <div
          className={`flex flex-wrap gap-2 ${compact ? 'justify-center' : ''}`}
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((f) => (
            <Chip key={f.id} active={group === f.id} onClick={() => update({ group: f.id })} count={loading ? undefined : counts[f.id]}>
              {f.label}
            </Chip>
          ))}
        </div>
        <div
          className="inline-flex w-fit rounded-full border border-base-content/10 bg-base-200 p-1"
          role="group"
          aria-label="Filter by project status"
        >
          {STATUS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={status === s.id}
              onClick={() => update({ status: s.id })}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-[13px] ${
                status === s.id ? 'bg-base-100 text-base-content shadow-sm' : 'text-base-content/60 hover:text-base-content'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {loading ? 'প্রজেক্ট লোড হচ্ছে' : `${filtered.length}টি প্রজেক্ট`}
      </p>

      {hasConcepts && (
        <p className="mt-6 rounded-xl border border-warning/25 bg-warning/[0.06] p-4 text-sm leading-relaxed text-base-content/75">
          <strong className="font-semibold text-base-content">কনসেপ্ট প্রজেক্ট সম্পর্কে: </strong>
          {CONCEPT_DISCLAIMER}
        </p>
      )}

      {error && (
        <p className="card-surface mt-6 p-6 text-sm text-base-content/70" role="alert">
          কিছু প্রজেক্ট এখন লোড হয়নি। পেজটি রিফ্রেশ করুন।
        </p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
          : shown.map((item, i) => (
              <Reveal key={item.key} delay={(i % 3) * 0.06} className="h-full">
                {item.kind === 'real' && <ProjectCard project={item.data} onDetailsClick={setSelected} />}
                {item.kind === 'case' && <CaseStudyCard project={item.data} />}
                {item.kind === 'concept' && <ConceptProjectCard project={item.data} />}
              </Reveal>
            ))}
      </div>

      {!loading && filtered.length === 0 && (
        <p className="card-surface mt-6 p-8 text-center text-sm text-base-content/65">এই ফিল্টারে কোনো প্রজেক্ট নেই।</p>
      )}

      {allowMore && !loading && filtered.length > visible && (
        <div className="mt-10 text-center">
          <button type="button" className="btn-ghost-brand" onClick={() => setVisible((v) => v + pageSize)}>
            আরও প্রজেক্ট
            <span className="text-base-content/50">(আর {filtered.length - visible}টি)</span>
          </button>
        </div>
      )}

      {footer?.({ total: filtered.length, group, loading })}

      <ProjectDetailsModal project={selected} onClose={closeModal} />
    </div>
  );
};

export default ProjectExplorer;
