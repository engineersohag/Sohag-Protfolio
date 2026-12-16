import { useEffect, useState } from 'react';
import { loadBd } from '../lib/siteApi';
import { normalizeBdProject } from '../Page/Projects/projectIndex';

const prefer = (next, fallback) => (Array.isArray(next) && next.length ? next : fallback);

/**
 * Static Bangla project first, replaced when GET /api/projects/{slug}?site=bd succeeds.
 */
export function useBdProject(slug, lookup) {
  const [project, setProject] = useState(() => lookup(slug));

  useEffect(() => {
    const fallback = lookup(slug);
    setProject(fallback);
    if (!slug) return undefined;
    let cancel = false;
    loadBd(`/api/projects/${encodeURIComponent(slug)}`).then((data) => {
      if (cancel || !data || Array.isArray(data)) return;
      const next = normalizeBdProject(data);
      if (!next.title && !next.name && !next.slug) return;
      setProject({
        ...fallback,
        ...next,
        gallery: prefer(next.gallery, fallback?.gallery),
        live: prefer(next.live, fallback?.live),
        platform: prefer(next.platform, fallback?.platform),
        planned: prefer(next.planned, fallback?.planned),
        features: prefer(next.features, fallback?.features),
        value: prefer(next.value, fallback?.value),
        tech: prefer(next.tech, fallback?.tech),
        architecture: prefer(next.architecture, fallback?.architecture),
        groups: prefer(next.groups, fallback?.groups),
      });
    });
    return () => {
      cancel = true;
    };
  }, [slug, lookup]);

  return project;
}
