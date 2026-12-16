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

const asList = (value) => (Array.isArray(value) ? value : []);

/** Turn a Laravel project record (site=bd) into the card/page shape. */
export const normalizeBdProject = (raw = {}) => {
  const project = { ...raw };
  if (project.live_link && !project.liveLink) project.liveLink = project.live_link;
  if (project.app_link && !project.appLink) project.appLink = project.app_link;
  if (project.github_link_client && !project['githubLink-client']) project['githubLink-client'] = project.github_link_client;
  if (project.github_link_server && !project['githubLink-server']) project['githubLink-server'] = project.github_link_server;
  if (project.related_service && !project.relatedService) project.relatedService = project.related_service;
  if (project.experience_note && !project.experienceNote) project.experienceNote = project.experience_note;
  if (!project.description && project.summary) project.description = project.summary;
  project.groups = asList(project.groups);
  project.features = asList(project.features);
  project.value = asList(project.value);
  const tech = asList(project.tech);
  const technologies = asList(project.technologies);
  project.tech = tech.length ? tech : technologies;
  project.technologies = technologies.length ? technologies : project.tech;
  project.live = asList(project.live);
  project.platform = asList(project.platform);
  project.planned = asList(project.planned);
  project.gallery = asList(project.gallery);
  project.challenges = asList(project.challenges);
  project.architecture = asList(project.architecture);
  return project;
};

export const indexFromApi = (records = []) =>
  records.map((raw) => {
    const data = normalizeBdProject(raw);
    const kind = data.kind === 'concept' ? 'concept' : data.kind === 'case' || data.kind === 'case_study' ? 'case' : 'real';
    const groups = data.groups.length ? data.groups : ['web'];
    return { key: `${kind}-${data.slug || data.id}`, kind, groups, data };
  });

export const filterProjects = (items, { group = 'all', status = 'all' } = {}) =>
  items.filter(
    (item) =>
      (group === 'all' || item.groups.includes(group)) &&
      (status === 'all' || (status === 'real' ? item.kind !== 'concept' : item.kind === 'concept')),
  );
