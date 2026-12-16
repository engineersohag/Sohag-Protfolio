import { BRAND } from '../content';

const FLOW = [
  { tool: 'HubSpot', detail: 'New lead captured' },
  { tool: 'ClickUp', detail: 'Delivery task opened' },
  { tool: 'Google Drive', detail: 'Client folder ready' },
  { tool: 'Report', detail: 'Weekly update drafted' },
];

const Hero = () => (
  <section id="top" className="relative overflow-hidden bg-navy text-white">
    <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="container-page relative grid items-center gap-14 pb-20 pt-28 md:pb-28 md:pt-36 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">{BRAND.role}</p>
        <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
          {BRAND.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{BRAND.heroLead}</p>
        <p className="mt-4 text-sm font-medium text-white/70">
          Founded by {BRAND.founder}
          <span className="px-2 text-white/30" aria-hidden="true">
            /
          </span>
          UK &amp; USA agencies
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="btn-primary">
            Book a call
          </a>
          <a href="#services" className="btn-secondary">
            See services
          </a>
        </div>
        <ul className="mt-10 grid gap-3 text-sm text-white/75 sm:grid-cols-3">
          {['Keep the tools you already use', 'One workflow at a time', 'Integrations, automation, software'].map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-signal" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white/80">Lead to delivery</p>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-white">
              <span className="status-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              In sync
            </p>
          </div>
          <ol className="mt-5 space-y-3">
            {FLOW.map((step, index) => (
              <li key={step.tool} className="flex items-center gap-4 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-signal/15 text-xs font-semibold text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{step.tool}</span>
                  <span className="block text-sm text-white/65">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-white/55">
            An example handoff. Your CRM, project tool, and workspace stay. The gaps between them close.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
