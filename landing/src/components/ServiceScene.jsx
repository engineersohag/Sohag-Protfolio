/**
 * Small product-style illustrations for the service cards. Each one shows the
 * kind of system that service delivers, so the cards read as real work rather
 * than placeholders. Rendered inside a <button>, so only phrasing elements.
 */

const Check = ({ className = 'h-3 w-3' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

const tone = (light) => ({
  panel: light ? 'bg-paper ring-1 ring-line' : 'bg-white/[0.08] ring-1 ring-white/15',
  tile: light ? 'bg-white ring-1 ring-line text-navy' : 'bg-white/[0.12] ring-1 ring-white/15 text-white',
  sub: light ? 'text-muted' : 'text-white/65',
  strong: light ? 'text-navy' : 'text-white',
});

const WindowBar = ({ light, label }) => (
  <span className={`flex items-center gap-1.5 border-b px-3 py-2 ${light ? 'border-line' : 'border-white/10'}`}>
    {[0, 1, 2].map((i) => (
      <span key={i} className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-navy/20' : 'bg-white/35'}`} />
    ))}
    <span className={`ml-2 text-[10px] font-semibold uppercase tracking-wider ${light ? 'text-muted' : 'text-white'}`}>{label}</span>
  </span>
);

/* 01 — apps flowing into one synced project */
const IntegrationScene = ({ light }) => {
  const t = tone(light);
  const apps = [
    { name: 'HubSpot', tag: 'CRM' },
    { name: 'Web form', tag: 'Lead' },
    { name: 'Gmail', tag: 'Inbox' },
  ];
  return (
    <span className={`block overflow-hidden rounded-2xl ${t.panel}`}>
      <WindowBar light={light} label="Lead → client handoff" />
      <span className="relative block h-[150px] px-3">
        <svg viewBox="0 0 280 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          {[30, 75, 120].map((y) => (
            <path key={y} d={`M118 ${y} C 160 ${y}, 160 75, 196 75`} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" className="scene-flow" />
          ))}
        </svg>
        <span className="absolute left-3 top-0 flex h-full flex-col justify-around py-2">
          {apps.map((app) => (
            <span key={app.name} className={`flex w-[104px] items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-bold ${t.tile}`}>
              <span className="grid h-5 w-5 flex-none place-items-center rounded-md bg-white text-[9px] font-extrabold text-action">{app.name[0]}</span>
              <span className="leading-tight">
                {app.name}
                <span className={`block text-[9px] font-medium ${t.sub}`}>{app.tag}</span>
              </span>
            </span>
          ))}
        </span>
        <span className={`absolute right-3 top-1/2 w-[92px] -translate-y-1/2 rounded-xl p-2.5 text-[11px] font-bold ${t.tile}`}>
          <span className="flex items-center gap-1.5">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-white text-[9px] font-extrabold text-action">C</span>
            ClickUp
          </span>
          <span className="mt-2 flex items-center gap-1 rounded-md bg-[#15803d] px-1.5 py-1 text-[9px] font-bold text-white">
            <Check className="h-2.5 w-2.5" /> Project created
          </span>
        </span>
      </span>
    </span>
  );
};

/* 02 — an onboarding automation running step by step */
const AutomationScene = ({ light }) => {
  const t = tone(light);
  const steps = [
    { label: 'New client signed', meta: 'Trigger · CRM deal won' },
    { label: 'Create client folder', meta: 'Google Drive' },
    { label: 'Send welcome email', meta: 'Gmail · template' },
  ];
  return (
    <span className={`block overflow-hidden rounded-2xl ${t.panel}`}>
      <WindowBar light={light} label="Client onboarding" />
      <span className="relative block space-y-2 p-3">
        <span className={`absolute bottom-6 left-[25px] top-6 w-px ${light ? 'bg-line' : 'bg-white/20'}`} aria-hidden="true" />
        {steps.map((step, i) => (
          <span key={step.label} className={`relative flex items-center gap-2.5 rounded-lg px-2 py-1.5 ${t.tile}`}>
            <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-white ${i === 0 ? 'bg-action' : 'bg-[#22c55e]'}`}>
              {i === 0 ? (
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              ) : (
                <Check />
              )}
            </span>
            <span className="min-w-0 flex-1 text-[11px] font-bold leading-tight">
              {step.label}
              <span className={`block text-[9px] font-medium ${t.sub}`}>{step.meta}</span>
            </span>
            {i === steps.length - 1 && (
              <span className={`flex items-center gap-1 text-[9px] font-bold ${light ? 'text-[#15803d]' : 'text-[#4ade80]'}`}>
                <span className="scene-pulse h-1.5 w-1.5 rounded-full bg-[#22c55e]" /> Live
              </span>
            )}
          </span>
        ))}
      </span>
    </span>
  );
};

/* 03 — monitoring: run history with one fixed failure */
const MaintenanceScene = ({ light }) => {
  const t = tone(light);
  const bars = [62, 70, 58, 74, 66, 80, 24, 72, 78, 69, 84, 76, 88, 82];
  return (
    <span className={`block overflow-hidden rounded-2xl ${t.panel}`}>
      <WindowBar light={light} label="Workflow health" />
      <span className="block p-3">
        <span className="flex items-center justify-between">
          <span className={`text-[11px] font-bold ${t.strong}`}>Runs · last 14 days</span>
          <span className="flex items-center gap-1 rounded-full bg-[#22c55e]/15 px-2 py-0.5 text-[9px] font-bold text-[#166534]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" /> All healthy
          </span>
        </span>
        <span className="mt-2 flex h-[62px] items-end gap-[5px]" aria-hidden="true">
          {bars.map((h, i) => (
            <span key={i} className={`flex-1 rounded-t-[3px] ${i === 6 ? 'bg-[#f59e0b]' : 'bg-action'}`} style={{ height: `${h}%`, opacity: i === 6 ? 1 : 0.55 + i * 0.03 }} />
          ))}
        </span>
        <span className={`mt-2.5 flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] font-bold ${t.tile}`}>
          <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#f59e0b] text-white">!</span>
          <span className="min-w-0 flex-1 leading-tight">
            Lead sync failed
            <span className={`block text-[9px] font-medium ${t.sub}`}>Alert sent · retried</span>
          </span>
          <span className="flex items-center gap-1 text-[#15803d]">
            <Check className="h-2.5 w-2.5" /> Fixed
          </span>
        </span>
      </span>
    </span>
  );
};

/* 04 — an internal tool: dashboard plus its API call */
const CustomScene = ({ light }) => {
  const t = tone(light);
  return (
    <span className={`block overflow-hidden rounded-2xl ${t.panel}`}>
      <WindowBar light={light} label="agency-ops.internal" />
      <span className="flex gap-2.5 p-3">
        <span className="flex flex-col gap-1.5 pt-0.5" aria-hidden="true">
          {[1, 0, 0, 0].map((on, i) => (
            <span key={i} className={`h-5 w-5 rounded-md ${on ? 'bg-action' : light ? 'bg-navy/10' : 'bg-white/15'}`} />
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="grid grid-cols-2 gap-1.5">
            {[
              ['Active clients', 'w-3/4'],
              ['Open tasks', 'w-1/2'],
            ].map(([label, w]) => (
              <span key={label} className={`rounded-lg px-2 py-1.5 ${t.tile}`}>
                <span className={`block text-[9px] font-medium ${t.sub}`}>{label}</span>
                <span className="mt-1 block h-1.5 rounded-full bg-white/20">
                  <span className={`block h-1.5 rounded-full bg-action ${w}`} />
                </span>
              </span>
            ))}
          </span>
          <span className="mt-1.5 flex h-[38px] items-end gap-1 rounded-lg px-2 pb-1.5 pt-2" aria-hidden="true">
            {[40, 55, 48, 70, 62, 85, 78].map((h, i) => (
              <span key={i} className="flex-1 rounded-t-[3px] bg-action/80" style={{ height: `${h}%` }} />
            ))}
          </span>
          <span className="mt-1 block rounded-lg bg-black/40 px-2 py-1.5 font-mono text-[9.5px] leading-relaxed text-white/85">
            <span className="text-[#60a5fa]">POST</span> /api/clients <span className="text-[#22c55e]">201</span>
            <span className="block text-white/50">→ synced to CRM + ClickUp</span>
          </span>
        </span>
      </span>
    </span>
  );
};

const SCENES = [IntegrationScene, AutomationScene, MaintenanceScene, CustomScene];

const ServiceScene = ({ index, light }) => {
  const Scene = SCENES[index % SCENES.length];
  return (
    <span className="mt-5 block" aria-hidden="true">
      <Scene light={light} />
    </span>
  );
};

export default ServiceScene;
