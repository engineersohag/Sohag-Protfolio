import { BRAND } from '../content';
import { Carousel, Reveal, Tilt } from './Fx';

const GRADIENTS = [
  'from-[#1e3a8a] via-[#1d4ed8] to-[#0ea5e9]',
  'from-[#064e3b] via-[#059669] to-[#34d399]',
  'from-[#312e81] via-[#4f46e5] to-[#818cf8]',
  'from-[#0f172a] via-[#334155] to-[#0ea5e9]',
  'from-[#7c2d12] via-[#ea580c] to-[#fbbf24]',
];

const initials = (title) =>
  title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const Projects = ({ projects }) => (
  <section id="work" className="relative scroll-mt-20 overflow-hidden bg-navy py-20 text-white md:py-28" aria-labelledby="work-title">
    <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
    <div className="container-page relative">
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">Selected work</p>
          <h2 id="work-title" className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Systems built by {BRAND.founder}.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/70">
          The same kind of work we do for agencies: connecting tools, automating operations, and building software around a real workflow.
        </p>
      </Reveal>

      <Reveal className="mt-12" delay={0.1}>
        <Carousel label="Selected work" autoplay={6000} dark itemClass="w-[88%] sm:w-[62%] lg:w-[40%]">
          {projects.map((project, i) => (
            <Tilt key={project.slug} className="h-full" max={7}>
              <a
                href={project.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/[0.06] ring-1 ring-white/10 transition hover:ring-white/30"
              >
                <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]}`}>
                  <div className="project-mesh absolute inset-0" aria-hidden="true" />
                  <span className="absolute bottom-4 left-5 text-5xl font-semibold tracking-tight text-white/90 transition duration-500 group-hover:scale-110">
                    {initials(project.title)}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-black/25 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                    {project.tags[0] || 'Project'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-white/55">{project.tags.join(' · ')}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{project.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-300 transition-all group-hover:gap-3">
                    View case study
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </Tilt>
          ))}
        </Carousel>
      </Reveal>

      <p className="mt-8 text-sm text-white/65">
        The full record, including case studies, is on the{' '}
        <a href={BRAND.portfolioPath} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
          founder portfolio
        </a>
        .
      </p>
    </div>
  </section>
);

export default Projects;
