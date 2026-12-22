/**
 * Cover art for project cards. A real screenshot (project.image from the admin
 * panel) is shown when there is one; otherwise an animated product-style scene
 * that matches what the project does.
 */

const Check = ({ className = 'h-3 w-3' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const PROJECT_ICONS = {
  handoff: 'M4 7h7v10H4zM13 7h7v10h-7zM9 12h6M13 10l2 2-2 2',
  reporting: 'M4 19h16M6 16V11M10 16V7M14 16v-5M18 16V5',
  onboarding: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',
  approval: 'M7 3h7l4 4v14H7zM14 3v4h4M10 14l2 2 4-4',
  integration: 'M7 7a4 4 0 100 8M17 9a4 4 0 110 8M9 12h6M8 5l-2 2 2 2M16 15l2 2-2 2',
  software: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
};

/** Pick a scene from the slug, title and tags. */
export const sceneKind = (project) => {
  const text = `${project.slug} ${project.title} ${project.tags.join(' ')}`.toLowerCase();
  if (/handoff|lead/.test(text)) return 'handoff';
  if (/report|analytic|dashboard/.test(text)) return 'reporting';
  if (/onboard|task|checklist/.test(text)) return 'onboarding';
  if (/approv|feedback|review/.test(text)) return 'approval';
  if (/crm|integrat|sync|api|payment/.test(text)) return 'integration';
  return 'software';
};

const Frame = ({ dark, label, children }) => (
  <div className={`proj-frame absolute inset-x-5 bottom-0 top-12 overflow-hidden rounded-t-2xl ${dark ? 'bg-white/[0.09] ring-1 ring-white/15' : 'bg-white shadow-xl shadow-navy/10'}`}>
    <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? 'border-white/10' : 'border-line'}`}>
      {[0, 1, 2].map((d) => (
        <span key={d} className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/35' : 'bg-navy/15'}`} />
      ))}
      <span className={`ml-2 truncate text-[10px] font-semibold uppercase tracking-wider ${dark ? 'text-white/55' : 'text-muted'}`}>{label}</span>
    </div>
    <div className="relative h-full p-3">{children}</div>
  </div>
);

const tone = (dark) => ({
  tile: dark ? 'bg-white/[0.1] ring-1 ring-white/15 text-white' : 'bg-paper ring-1 ring-line text-navy',
  sub: dark ? 'text-white/55' : 'text-muted',
  track: dark ? 'bg-white/15' : 'bg-navy/10',
});

const Handoff = ({ dark }) => {
  const t = tone(dark);
  return (
    <Frame dark={dark} label="CRM → Project tool">
      <div className="grid grid-cols-2 gap-3">
        {['CRM · Won', 'ClickUp · New'].map((col, i) => (
          <div key={col}>
            <p className={`text-[9px] font-bold uppercase tracking-wider ${t.sub}`}>{col}</p>
            <div className={`mt-1.5 h-[58px] rounded-lg border border-dashed ${dark ? 'border-white/20' : 'border-line'}`}>
              {i === 1 && <div className={`m-1.5 h-2 w-2/3 rounded-full ${t.track}`} />}
            </div>
          </div>
        ))}
      </div>
      <div className={`proj-move absolute left-3 top-[30px] w-[calc(50%-18px)] rounded-lg px-2 py-1.5 text-[10px] font-bold shadow-lg ${dark ? 'bg-white text-navy' : 'bg-action text-white'}`}>
        Acme Agency deal
        <span className="mt-0.5 flex items-center gap-1 text-[8.5px] font-semibold opacity-75">
          <Check className="h-2.5 w-2.5" /> Contact, scope, budget
        </span>
      </div>
    </Frame>
  );
};

const Reporting = ({ dark }) => {
  const t = tone(dark);
  return (
    <Frame dark={dark} label="Monthly client report">
      <div className="grid grid-cols-3 gap-1.5">
        {['Leads', 'Spend', 'ROAS'].map((k, i) => (
          <div key={k} className={`rounded-md px-1.5 py-1 ${t.tile}`}>
            <p className={`text-[8.5px] font-semibold ${t.sub}`}>{k}</p>
            <div className={`mt-1 h-1 rounded-full ${t.track}`}>
              <div className="proj-grow h-1 rounded-full bg-[#22c55e]" style={{ width: `${55 + i * 15}%`, animationDelay: `${i * 0.2}s` }} />
            </div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 60" className="mt-2 h-[58px] w-full" preserveAspectRatio="none" aria-hidden="true">
        {[12, 30, 48].map((y) => (
          <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" vectorEffect="non-scaling-stroke" className={dark ? 'text-white' : 'text-navy'} />
        ))}
        <path d="M0 52 L30 44 L60 47 L90 32 L120 35 L150 20 L200 9" fill="none" stroke={dark ? '#93c5fd' : '#2563eb'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="proj-draw" pathLength="1" />
      </svg>
      <p className={`mt-1 flex items-center gap-1 text-[9px] font-bold ${dark ? 'text-[#86efac]' : 'text-[#16a34a]'}`}>
        <Check className="h-2.5 w-2.5" /> Sent to client automatically
      </p>
    </Frame>
  );
};

const Onboarding = ({ dark }) => {
  const t = tone(dark);
  const tasks = ['Kick-off call booked', 'Access & logins collected', 'Tasks assigned to team'];
  return (
    <Frame dark={dark} label="New client checklist">
      <div className="space-y-1.5">
        {tasks.map((task, i) => (
          <div key={task} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] font-bold ${t.tile}`}>
            <span className="proj-tick grid h-4 w-4 flex-none place-items-center rounded-full bg-[#22c55e] text-white" style={{ animationDelay: `${i * 0.6}s` }}>
              <Check className="h-2.5 w-2.5" />
            </span>
            {task}
          </div>
        ))}
      </div>
    </Frame>
  );
};

const Approval = ({ dark }) => {
  const t = tone(dark);
  return (
    <Frame dark={dark} label="Ad creative · review">
      <div className="flex gap-2.5">
        <div className={`h-[76px] w-[42%] flex-none rounded-lg p-2 ${t.tile}`}>
          <div className="h-8 rounded bg-action/70" />
          <div className={`mt-1.5 h-1.5 w-3/4 rounded-full ${t.track}`} />
          <div className={`mt-1 h-1.5 w-1/2 rounded-full ${t.track}`} />
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className={`rounded-lg rounded-tl-sm px-2 py-1 text-[9px] font-semibold ${t.tile}`}>Client: swap the headline</div>
          <div className={`rounded-lg rounded-tl-sm px-2 py-1 text-[9px] font-semibold ${t.tile}`}>Team: updated v2</div>
          <span className="proj-stamp inline-flex items-center gap-1 rounded-full bg-[#22c55e] px-2 py-0.5 text-[9px] font-bold text-white">
            <Check className="h-2.5 w-2.5" /> Approved
          </span>
        </div>
      </div>
    </Frame>
  );
};

const Integration = ({ dark }) => {
  const t = tone(dark);
  return (
    <Frame dark={dark} label="Two-way sync">
      <div className="flex items-center justify-between gap-2">
        {[
          ['HubSpot', 'Contacts · Deals'],
          ['ClickUp', 'Projects · Tasks'],
        ].map(([name, meta], i) => (
          <div key={name} className={`w-[40%] rounded-lg px-2 py-2 text-[10px] font-bold ${t.tile}`} style={{ order: i * 2 }}>
            <span className="grid h-5 w-5 place-items-center rounded-md bg-white text-[9px] font-extrabold text-action">{name[0]}</span>
            <span className="mt-1 block">{name}</span>
            <span className={`block text-[8.5px] font-medium ${t.sub}`}>{meta}</span>
          </div>
        ))}
        <span className="proj-spin order-1 grid h-9 w-9 flex-none place-items-center rounded-full bg-action text-white shadow-lg">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3M18 3v4h-4M6 21v-4h4" />
          </svg>
        </span>
      </div>
    </Frame>
  );
};

const Software = ({ dark }) => {
  const t = tone(dark);
  return (
    <Frame dark={dark} label="Internal app">
      <div className="flex gap-2">
        <div className="space-y-1.5">
          {[1, 0, 0].map((on, i) => (
            <div key={i} className={`h-4 w-4 rounded ${on ? 'bg-action' : t.track}`} />
          ))}
        </div>
        <div className="flex h-[70px] flex-1 items-end gap-1">
          {[40, 62, 50, 78, 66, 90].map((h, i) => (
            <div key={i} className="proj-bar flex-1 rounded-t bg-action/80" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
};

const SCENES = { handoff: Handoff, reporting: Reporting, onboarding: Onboarding, approval: Approval, integration: Integration, software: Software };

const ProjectScene = ({ project, kind, dark }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
      />
    );
  }
  const Scene = SCENES[kind] || Software;
  return (
    <div aria-hidden="true">
      <Scene dark={dark} />
    </div>
  );
};

export default ProjectScene;
