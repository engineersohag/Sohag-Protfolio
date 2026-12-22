import { BRAND } from '../content';
import { Carousel, Reveal, Tilt } from './Fx';

/** Solid header colours for the project mock-ups, no gradients. */
const HEADS = ['bg-action', 'bg-navy', 'bg-[#dbe7ff]', 'bg-ink', 'bg-[#1e40af]'];

const initials = (title) =>
  title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const Mock = ({ dark, title }) => (
  <div className={`absolute inset-x-6 bottom-0 top-8 rounded-t-2xl p-3 ${dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white shadow-xl shadow-navy/10'}`} aria-hidden="true">
    <div className="flex gap-1.5">
      {[0, 1, 2].map((d) => (
        <span key={d} className={`h-2 w-2 rounded-full ${dark ? 'bg-white/30' : 'bg-navy/15'}`} />
      ))}
    </div>
    <div className="mt-3 grid grid-cols-[1fr_2fr] gap-3">
      <div className="space-y-2">
        {[1, 0.7, 0.85, 0.6].map((w, i) => (
          <span key={i} className={`block h-2 rounded-full ${dark ? 'bg-white/20' : 'bg-navy/10'}`} style={{ width: `${w * 100}%` }} />
        ))}
      </div>
      <div className={`grid h-20 place-items-center rounded-xl text-2xl font-extrabold ${dark ? 'bg-white/10 text-white' : 'bg-action text-white'}`}>{initials(title)}</div>
    </div>
  </div>
);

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
        <a href={BRAND.portfolioPath} className="inline-flex shrink-0 items-center gap-1.5">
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
            return (
              <Tilt key={project.slug} className="h-full" max={6}>
                <a href={project.href} className="group flex h-full flex-col rounded-3xl bg-paper p-3 ring-1 ring-line transition hover:ring-action/40">
                  <div className={`relative h-52 overflow-hidden rounded-2xl ${head}`}>
                    <div className="transition duration-500 group-hover:-translate-y-2">
                      <Mock dark={dark} title={project.title} />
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
