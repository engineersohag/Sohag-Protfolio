import { BRAND, CLIENT_PROFILE, PROBLEMS, PROCESS, TOOL_GROUPS } from '../content';

export const Problems = () => (
  <section id="problems" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="problems-title">
    <div className="container-page">
      <p className="kicker">The problem</p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <h2 id="problems-title" className="section-title">
          Agency operations break in the gaps between tools.
        </h2>
        <p className="lead">{BRAND.positioning}</p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {PROBLEMS.map((problem, index) => (
          <li key={problem.title} className="card p-6 md:p-7">
            <p className="text-sm font-semibold text-action">{String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-lg font-semibold text-navy">{problem.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{problem.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const WhoWeHelp = () => (
  <section id="who" className="scroll-mt-20 border-y border-line bg-white py-16 md:py-20" aria-labelledby="who-title">
    <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <p className="kicker">Who we help</p>
        <h2 id="who-title" className="section-title mt-4">
          {CLIENT_PROFILE.title}
        </h2>
        <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
          {CLIENT_PROFILE.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <ul className="grid grid-cols-2 gap-3" aria-label="Typical services these agencies offer">
        {CLIENT_PROFILE.offers.map((offer) => (
          <li key={offer} className="rounded-2xl bg-paper px-4 py-5 text-sm font-semibold text-navy ring-1 ring-line">
            {offer}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Process = () => (
  <section id="process" className="scroll-mt-20 py-20 md:py-28" aria-labelledby="process-title">
    <div className="container-page">
      <p className="kicker">How it works</p>
      <h2 id="process-title" className="section-title mt-4 max-w-2xl">
        Start with one workflow. Leave the rest of the stack alone.
      </h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((step) => (
          <li key={step.number} className="relative">
            <p className="text-sm font-semibold text-action">{step.number}</p>
            <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Tools = () => (
  <section id="tools" className="scroll-mt-20 border-y border-line bg-navy py-16 text-white md:py-20" aria-labelledby="tools-title">
    <div className="container-page">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Tools we integrate</p>
          <h2 id="tools-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            The stack stays. The connections change.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/70">
          Named because these are the systems growing agencies already run. If yours is different, the work is the same.
        </p>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOOL_GROUPS.map((group) => (
          <li key={group.label} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{group.label}</p>
            <ul className="mt-3 space-y-1.5">
              {group.tools.map((tool) => (
                <li key={tool} className="text-base font-medium">
                  {tool}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
