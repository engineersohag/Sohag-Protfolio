import { CONCEPT_PROJECTS } from '../../data/conceptProjects';
import { REAL_PROJECTS } from '../../data/realProjects';
import { REAL_PROJECT_GROUPS } from '../../data/projectGroups';

/**
 * Normalises every project into one list for filtering:
 *  - kind "real":    original projects from /projects.json (details in a modal)
 *  - kind "case":    real projects with a full case-study page
 *  - kind "concept": labelled concept projects
 */
export const buildProjectIndex = (jsonProjects = []) => [
  ...jsonProjects.map((p) => ({ key: `real-${p.id}`, kind: 'real', groups: REAL_PROJECT_GROUPS[p.id] || ['web'], data: p })),
  ...REAL_PROJECTS.map((p) => ({ key: `case-${p.slug}`, kind: 'case', groups: p.groups, data: p })),
  ...CONCEPT_PROJECTS.map((p) => ({ key: `concept-${p.slug}`, kind: 'concept', groups: p.groups, data: p })),
];

export const filterProjects = (items, { group = 'all', status = 'all' } = {}) =>
  items.filter(
    (item) =>
      (group === 'all' || item.groups.includes(group)) &&
      (status === 'all' || (status === 'real' ? item.kind !== 'concept' : item.kind === 'concept')),
  );
