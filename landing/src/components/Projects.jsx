import { BRAND } from '../content';
import { Carousel, Reveal, Tilt } from './Fx';
import ProjectScene, { PROJECT_ICONS, sceneKind } from './ProjectScene';

/** Solid header colours for the project covers, no gradients. */
const HEADS = ['bg-action', 'bg-navy', 'bg-[#dbe7ff]', 'bg-ink', 'bg-[#1e40af]'];

/** Old /bd links now point to the founder portfolio on its own domain. */
const portfolioHref = (href) => {
  const value = String(href || '/#work');
  if (value === '/bd' || value.startsWith('/bd/')) return `${BRAND.portfolioUrl}${value.replace(/^\/bd\/?/, '')}`;
  return value;
};
const isExternal = (href) => /^https?:/.test(portfolioHref(href));

const KIND_LABEL = {
  handoff: 'Lead handoff',
  reporting: 'Reporting',
  onboarding: 'Onboarding',
  approval: 'Approvals',
  integration: 'Integration',
  software: 'Custom software',
};

const Projects = ({ projects }) => (
  <section id="work" className="relative scroll-mt-24 overflow-hidden bg-white py-20 md:py-28" aria-labelledby="work-title">
    <div className="container-page">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="kicker-slash">Featured work</p>
          <h2 id="work-title" className="display-title mt-4 max-w-3xl">
            Turning workflows into <span className="text-action">working systems.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Production platforms built by {BRAND.founder}: connecting tools, automating operations, and building software around a real workflow.
          </p>
        </div>
        <a href={`${BRAND.portfolioUrl}projects`} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5">
          <span className="rounded-full border border-action px-5 py-2.5 text-sm font-semibold text-action">All case studies</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-action text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
      </Reveal>

      <Reveal className="mt-12" delay={0.1}>
        <Carousel label="Featured work" autoplay={6000} itemClass="w-[88%] sm:w-[58%] lg:w-[36%]">
          {projects.map((project, i) => {
            const head = HEADS[i % HEADS.length];
            const dark = !head.includes('dbe7ff');
            const kind = sceneKind(project);
            return (
              <Tilt key={project.slug} className="h-full" max={6}>
                <a href={portfolioHref(project.href)} target={isExternal(project.href) ? '_blank' : undefined} rel={isExternal(project.href) ? 'noopener noreferrer' : undefined} className="group flex h-full flex-col rounded-3xl bg-paper p-3 ring-1 ring-line transition hover:ring-action/40">
                  <div className={`proj-cover relative h-56 overflow-hidden rounded-2xl ${head}`}>
                    <div className="absolute left-4 right-4 top-3.5 z-[2] flex items-center justify-between">
                      <span className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[11px] font-bold ${dark ? 'bg-white/10 text-white ring-1 ring-white/15' : 'bg-white text-navy shadow-sm'}`}>
                        <span className={`grid h-6 w-6 place-items-center rounded-full ${dark ? 'bg-white text-action' : 'bg-action text-white'}`}>
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={PROJECT_ICONS[kind]} />
                          </svg>
                        </span>
                        {KIND_LABEL[kind]}
                      </span>
                      <span className={`grid h-8 w-8 place-items-center rounded-full transition duration-300 group-hover:rotate-45 ${dark ? 'bg-white text-navy' : 'bg-navy text-white'}`}>
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </div>
                    <div className="h-full transition duration-500 group-hover:-translate-y-1.5">
                      <ProjectScene project={project} kind={kind} dark={dark} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <h3 className="text-xl font-bold tracking-tight text-navy group-hover:text-action">{project.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Focus</dt>
                        <dd className="mt-1 text-sm font-medium text-navy">{project.tags[0] || 'Systems'}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Also</dt>
                        <dd className="mt-1 text-sm font-medium text-navy">{project.tags[1] || 'Software'}</dd>
                      </div>
                    </dl>
                  </div>
                </a>
              </Tilt>
            );
          })}
        </Carousel>
      </Reveal>
    </div>
  </section>
);

export default Projects;
