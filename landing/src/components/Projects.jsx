import { BRAND } from '../content';

const Projects = ({ projects }) => (
  <section id="work" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="work-title">
    <div className="container-page">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="kicker">Selected work</p>
          <h2 id="work-title" className="section-title mt-4 max-w-2xl">
            Systems built by {BRAND.founder}.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Production platforms, shown because they are the same kind of work: connecting tools, automating operations, and building software around a real workflow.
        </p>
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <a href={project.href} className="card group flex h-full flex-col p-6 transition hover:border-navy/25 md:p-7">
              <p className="text-xs font-medium text-muted">{project.tags.join(' · ')}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight group-hover:text-action">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
              <span className="mt-6 text-sm font-medium text-action">View in the portfolio</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">
        The full record, including case studies, is on the{' '}
        <a href={BRAND.portfolioPath} className="font-medium text-action underline decoration-action/30 underline-offset-4 hover:decoration-action">
          founder portfolio
        </a>
        .
      </p>
    </div>
  </section>
);

export default Projects;
