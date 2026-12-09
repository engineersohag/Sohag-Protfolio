/**
 * Original, stylised product illustrations for the concept projects.
 * Drawn as inline SVG (no network requests, crisp at any size). They are
 * deliberately illustrative wireframes, not fake screenshots, and contain
 * no invented metrics.
 */
import { LAYOUTS_EXTRA, themeFor } from './ConceptVisualsExtra';

const INK = '#0b1220';
const MUTED = '#94a3b8';
const LINE = '#e2e8f0';

const Bar = ({ x, y, w, h = 7, fill = LINE, r = 3.5, o = 1 }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} opacity={o} />
);

const Label = ({ x, y, children, size = 11, fill = INK, weight = 600, anchor = 'start' }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} fontFamily="inherit">
    {children}
  </text>
);

const Pill = ({ x, y, w, label, color, filled = false }) => (
  <g>
    <rect x={x} y={y} width={w} height={20} rx={10} fill={filled ? color : `${color}1f`} />
    <Label x={x + w / 2} y={y + 14} size={10} fill={filled ? '#fff' : color} anchor="middle">
      {label}
    </Label>
  </g>
);

const Check = ({ x, y, color }) => (
  <g>
    <circle cx={x} cy={y} r={8} fill={color} />
    <path d={`M${x - 3.5} ${y} l2.5 2.5 l4.5 -5`} stroke="#fff" strokeWidth={1.8} fill="none" strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ */

const Listings = ({ p }) => (
  <g>
    <rect x={24} y={24} width={130} height={302} rx={10} fill="#fff" stroke={LINE} />
    <Label x={38} y={50}>Filters</Label>
    {[70, 112, 154].map((y) => (
      <g key={y}>
        <Bar x={38} y={y} w={60} h={6} fill={MUTED} o={0.6} />
        <rect x={38} y={y + 12} width={102} height={22} rx={6} fill={p.surface} stroke={LINE} />
      </g>
    ))}
    <rect x={38} y={206} width={102} height={26} rx={13} fill={p.primary} />
    <Label x={89} y={223} size={10} fill="#fff" anchor="middle">Search</Label>
    {[0, 1, 2].map((c) =>
      [0, 1].map((r) => {
        const x = 170 + c * 150;
        const y = 24 + r * 154;
        return (
          <g key={`${c}-${r}`}>
            <rect x={x} y={y} width={138} height={142} rx={10} fill="#fff" stroke={LINE} />
            <rect x={x + 8} y={y + 8} width={122} height={70} rx={6} fill={p.surface} />
            <path
              d={`M${x + 50} ${y + 60} l19 -16 l19 16 v14 h-38z`}
              fill={r === 0 && c === 1 ? p.secondary : p.primary}
              opacity={0.85}
            />
            <rect x={x + 64} y={y + 64} width={10} height={10} fill="#fff" opacity={0.9} />
            <Bar x={x + 10} y={y + 90} w={90} fill={INK} o={0.75} />
            <Bar x={x + 10} y={y + 104} w={64} fill={MUTED} o={0.6} />
            <Bar x={x + 10} y={y + 122} w={44} h={10} r={5} fill={p.primary} o={0.25} />
          </g>
        );
      }),
    )}
    <g>
      <rect x={410} y={268} width={200} height={58} rx={12} fill="#fff" stroke={p.primary} strokeWidth={1.5} />
      <circle cx={434} cy={297} r={12} fill={p.primary} opacity={0.15} />
      <path d="M428 297 h12 M434 291 v12" stroke={p.primary} strokeWidth={2} strokeLinecap="round" />
      <Label x={454} y={292}>New viewing request</Label>
      <Label x={454} y={308} size={10} fill={MUTED} weight={500}>Routed to area agent</Label>
    </g>
  </g>
);

const Appointments = ({ p }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const booked = [
    [0, 0, 2], [0, 3, 1], [1, 1, 2], [2, 0, 1], [2, 2, 2], [3, 1, 1], [3, 4, 1], [4, 0, 2], [4, 3, 2],
  ];
  return (
    <g>
      <rect x={24} y={24} width={370} height={302} rx={10} fill="#fff" stroke={LINE} />
      <Label x={40} y={50}>This week</Label>
      {days.map((d, i) => (
        <Label key={d} x={84 + i * 60} y={76} size={10} fill={MUTED} anchor="middle">{d}</Label>
      ))}
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <line key={r} x1={40} x2={378} y1={88 + r * 38} y2={88 + r * 38} stroke={LINE} />
      ))}
      {booked.map(([d, s, len], i) => (
        <rect
          key={i}
          x={58 + d * 60}
          y={92 + s * 38}
          width={52}
          height={len * 38 - 8}
          rx={6}
          fill={i === 4 ? p.secondary : p.primary}
          opacity={i === 4 ? 0.9 : 0.18 + (i % 3) * 0.12}
        />
      ))}
      <rect x={410} y={24} width={206} height={302} rx={10} fill="#fff" stroke={LINE} />
      <circle cx={432} cy={48} r={10} fill={p.primary} />
      <Label x={448} y={52}>Clinic assistant</Label>
      <rect x={424} y={72} width={150} height={34} rx={10} fill={p.surface} />
      <Bar x={434} y={82} w={120} h={6} fill={INK} o={0.55} />
      <Bar x={434} y={93} w={80} h={6} fill={INK} o={0.35} />
      <rect x={470} y={116} width={132} height={26} rx={10} fill={p.primary} />
      <Bar x={482} y={126} w={100} h={6} fill="#fff" o={0.85} />
      <rect x={424} y={152} width={164} height={52} rx={10} fill={p.surface} />
      <Bar x={434} y={162} w={130} h={6} fill={INK} o={0.55} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={434 + i * 48} y={176} width={42} height={20} rx={10} fill="#fff" stroke={p.primary} />
      ))}
      <rect x={424} y={218} width={178} height={44} rx={10} fill="#fff" stroke={p.secondary} strokeWidth={1.5} />
      <Check x={442} y={240} color={p.secondary} />
      <Label x={458} y={237} size={10}>Appointment booked</Label>
      <Label x={458} y={251} size={9} fill={MUTED} weight={500}>Reminder scheduled</Label>
      <rect x={424} y={286} width={178} height={28} rx={14} fill={p.surface} stroke={LINE} />
    </g>
  );
};

const Orders = ({ p }) => {
  const steps = ['Paid', 'Packed', 'Shipped', 'Delivered'];
  const rows = [
    ['Paid', p.primary], ['Shipped', p.secondary], ['Packed', p.primary], ['Delivered', '#16a34a'], ['Shipped', p.secondary],
  ];
  return (
    <g>
      <rect x={24} y={24} width={592} height={92} rx={10} fill="#fff" stroke={LINE} />
      <Label x={40} y={50}>Order pipeline</Label>
      <line x1={90} x2={550} y1={84} y2={84} stroke={LINE} strokeWidth={4} strokeLinecap="round" />
      <line x1={90} x2={397} y1={84} y2={84} stroke={p.primary} strokeWidth={4} strokeLinecap="round" />
      {steps.map((s, i) => {
        const x = 90 + i * 153;
        const done = i < 3;
        return (
          <g key={s}>
            <circle cx={x} cy={84} r={11} fill={done ? p.primary : '#fff'} stroke={done ? p.primary : LINE} strokeWidth={2} />
            {done && <path d={`M${x - 4} ${84} l3 3 l5 -6`} stroke="#fff" strokeWidth={1.8} fill="none" />}
            <Label x={x} y={110} size={10} fill={done ? INK : MUTED} anchor="middle">{s}</Label>
          </g>
        );
      })}
      <rect x={24} y={130} width={420} height={196} rx={10} fill="#fff" stroke={LINE} />
      <Bar x={40} y={148} w={60} h={6} fill={MUTED} o={0.6} />
      <Bar x={180} y={148} w={50} h={6} fill={MUTED} o={0.6} />
      <Bar x={350} y={148} w={50} h={6} fill={MUTED} o={0.6} />
      {rows.map(([status, color], i) => {
        const y = 168 + i * 31;
        return (
          <g key={i}>
            <line x1={40} x2={428} y1={y - 6} y2={y - 6} stroke={LINE} />
            <rect x={40} y={y + 1} width={20} height={20} rx={5} fill={p.surface} />
            <Bar x={70} y={y + 8} w={80 - (i % 2) * 20} fill={INK} o={0.6} />
            <Bar x={180} y={y + 8} w={70} fill={MUTED} o={0.5} />
            <Pill x={344} y={y + 1} w={72} label={status} color={color} />
          </g>
        );
      })}
      <rect x={458} y={130} width={158} height={196} rx={10} fill={p.surface} />
      <Label x={474} y={156}>Automations</Label>
      {['Stock reserved', 'Label created', 'Customer notified'].map((t, i) => (
        <g key={t}>
          <rect x={472} y={170 + i * 46} width={130} height={36} rx={8} fill="#fff" />
          <Check x={490} y={188 + i * 46} color={p.primary} />
          <Label x={504} y={192 + i * 46} size={10}>{t}</Label>
        </g>
      ))}
    </g>
  );
};

const WhatsApp = ({ p }) => (
  <g>
    <rect x={24} y={24} width={200} height={302} rx={10} fill="#fff" stroke={LINE} />
    <Label x={40} y={50}>Team inbox</Label>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={32} y={64 + i * 50} width={184} height={44} rx={8} fill={i === 0 ? p.surface : '#fff'} />
        <circle cx={52} cy={86 + i * 50} r={12} fill={i === 0 ? p.primary : LINE} />
        <Bar x={72} y={78 + i * 50} w={80} fill={INK} o={0.6} />
        <Bar x={72} y={91 + i * 50} w={110} h={6} fill={MUTED} o={0.5} />
        {i < 2 && <circle cx={204} cy={80 + i * 50} r={5} fill={p.secondary} />}
      </g>
    ))}
    <rect x={240} y={24} width={376} height={302} rx={10} fill="#efeae2" />
    <rect x={240} y={24} width={376} height={44} rx={10} fill={p.primary} />
    <rect x={240} y={56} width={376} height={12} fill={p.primary} />
    <circle cx={264} cy={46} r={11} fill="#fff" opacity={0.9} />
    <Bar x={284} y={38} w={90} fill="#fff" o={0.95} />
    <Bar x={284} y={51} w={56} h={6} fill="#fff" o={0.6} />
    <rect x={256} y={84} width={190} height={34} rx={10} fill="#fff" />
    <Bar x={266} y={97} w={150} h={7} fill={INK} o={0.5} />
    <rect x={392} y={128} width={208} height={64} rx={10} fill="#d9fdd3" />
    <Bar x={404} y={140} w={170} h={7} fill={INK} o={0.5} />
    <Bar x={404} y={154} w={130} h={7} fill={INK} o={0.35} />
    <Label x={404} y={180} size={9} fill={p.primary}>Automated reply</Label>
    {['Track my order', 'Book a call', 'Talk to a person'].map((t, i) => (
      <g key={t}>
        <rect x={392} y={200 + i * 30} width={208} height={24} rx={8} fill="#fff" />
        <Label x={496} y={216 + i * 30} size={10} fill={p.primary} anchor="middle">{t}</Label>
      </g>
    ))}
    <rect x={256} y={292} width={300} height={24} rx={12} fill="#fff" />
    <circle cx={584} cy={304} r={13} fill={p.primary} />
    <path d="M579 304 l10 -5 l-3 5 l3 5z" fill="#fff" />
  </g>
);

const Support = ({ p }) => (
  <g>
    <rect x={24} y={24} width={160} height={302} rx={10} fill="#fff" stroke={LINE} />
    <Label x={38} y={50}>Tickets</Label>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={32} y={62 + i * 52} width={144} height={46} rx={8} fill={i === 1 ? p.surface : '#fff'} stroke={i === 1 ? p.primary : 'none'} />
        <Bar x={42} y={74 + i * 52} w={90} fill={INK} o={0.6} />
        <Bar x={42} y={88 + i * 52} w={60} h={6} fill={MUTED} o={0.5} />
        <circle cx={162} cy={78 + i * 52} r={4} fill={i % 2 ? p.secondary : p.primary} />
      </g>
    ))}
    <rect x={196} y={24} width={232} height={302} rx={10} fill="#fff" stroke={LINE} />
    <Bar x={212} y={42} w={120} h={8} fill={INK} o={0.7} />
    <rect x={212} y={66} width={170} height={52} rx={10} fill="#f1f5f9" />
    <Bar x={222} y={78} w={140} h={6} fill={INK} o={0.45} />
    <Bar x={222} y={90} w={120} h={6} fill={INK} o={0.35} />
    <Bar x={222} y={102} w={80} h={6} fill={INK} o={0.3} />
    <rect x={240} y={130} width={172} height={40} rx={10} fill={p.primary} opacity={0.12} />
    <Bar x={252} y={142} w={140} h={6} fill={p.primary} o={0.7} />
    <Bar x={252} y={154} w={90} h={6} fill={p.primary} o={0.5} />
    <rect x={212} y={250} width={200} height={60} rx={10} fill="#fff" stroke={LINE} />
    <Bar x={224} y={264} w={150} h={6} fill={MUTED} o={0.5} />
    <rect x={344} y={284} width={58} height={18} rx={9} fill={p.primary} />
    <rect x={440} y={24} width={176} height={302} rx={10} fill={p.surface} />
    <path d="M462 44 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" fill={p.primary} />
    <Label x={478} y={58}>Suggested reply</Label>
    <rect x={452} y={74} width={152} height={98} rx={10} fill="#fff" />
    {[88, 102, 116, 130, 144].map((y, i) => (
      <Bar key={y} x={464} y={y} w={[124, 110, 128, 96, 70][i]} h={6} fill={INK} o={0.45} />
    ))}
    <rect x={452} y={182} width={72} height={24} rx={12} fill={p.primary} />
    <Label x={488} y={198} size={10} fill="#fff" anchor="middle">Approve</Label>
    <rect x={532} y={182} width={72} height={24} rx={12} fill="#fff" stroke={p.primary} />
    <Label x={568} y={198} size={10} fill={p.primary} anchor="middle">Edit</Label>
    <Label x={452} y={236} size={10} fill={MUTED} weight={500}>Sources</Label>
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={452} y={246 + i * 32} width={152} height={26} rx={6} fill="#fff" />
        <rect x={460} y={253 + i * 32} width={12} height={12} rx={2} fill={p.secondary} opacity={0.6} />
        <Bar x={480} y={256 + i * 32} w={100} h={6} fill={INK} o={0.4} />
      </g>
    ))}
  </g>
);

const Pipeline = ({ p }) => {
  const cols = ['New', 'Qualified', 'Proposal', 'Won'];
  const counts = [4, 3, 2, 2];
  return (
    <g>
      {cols.map((c, ci) => {
        const x = 24 + ci * 150;
        const accent = ci === 3 ? '#16a34a' : ci === 2 ? p.secondary : p.primary;
        return (
          <g key={c}>
            <rect x={x} y={24} width={140} height={302} rx={10} fill={p.surface} />
            <rect x={x + 12} y={38} width={6} height={14} rx={3} fill={accent} />
            <Label x={x + 26} y={50}>{c}</Label>
            {Array.from({ length: counts[ci] }).map((_, i) => (
              <g key={i}>
                <rect
                  x={x + 10}
                  y={66 + i * 64}
                  width={120}
                  height={54}
                  rx={8}
                  fill="#fff"
                  stroke={ci === 1 && i === 0 ? accent : LINE}
                  strokeWidth={ci === 1 && i === 0 ? 1.5 : 1}
                />
                <Bar x={x + 20} y={78 + i * 64} w={70 + (i % 2) * 20} fill={INK} o={0.65} />
                <Bar x={x + 20} y={92 + i * 64} w={50} h={6} fill={MUTED} o={0.5} />
                <circle cx={x + 114} cy={104 + i * 64} r={7} fill={accent} opacity={0.35} />
                <Bar x={x + 20} y={104 + i * 64} w={30} h={6} fill={accent} o={0.4} />
              </g>
            ))}
          </g>
        );
      })}
      <g>
        <rect x={430} y={262} width={186} height={56} rx={12} fill="#fff" stroke={p.secondary} strokeWidth={1.5} />
        <circle cx={454} cy={290} r={12} fill={p.secondary} opacity={0.15} />
        <path d="M454 283 v8 l5 4" stroke={p.secondary} strokeWidth={2} fill="none" strokeLinecap="round" />
        <Label x={474} y={286} size={10}>Follow-up due today</Label>
        <Label x={474} y={301} size={9} fill={MUTED} weight={500}>Reminder sent to owner</Label>
      </g>
    </g>
  );
};

const Subscriptions = ({ p }) => (
  <g>
    {['Starter', 'Growth', 'Scale'].map((plan, i) => {
      const x = 24 + i * 140;
      const hi = i === 1;
      return (
        <g key={plan}>
          <rect
            x={x}
            y={hi ? 24 : 40}
            width={128}
            height={hi ? 302 : 270}
            rx={12}
            fill={hi ? p.primary : '#fff'}
            stroke={hi ? p.primary : LINE}
          />
          {hi && <Pill x={x + 28} y={36} w={72} label="Popular" color="#fff" />}
          <Label x={x + 16} y={hi ? 82 : 70} size={12} fill={hi ? '#fff' : INK}>{plan}</Label>
          <Bar x={x + 16} y={hi ? 96 : 84} w={60} h={16} r={4} fill={hi ? '#fff' : INK} o={hi ? 0.9 : 0.75} />
          {[0, 1, 2, 3].map((f) => (
            <g key={f}>
              <circle cx={x + 22} cy={(hi ? 136 : 124) + f * 24} r={5} fill={hi ? '#fff' : p.primary} opacity={hi ? 0.9 : 0.4} />
              <Bar x={x + 34} y={(hi ? 133 : 121) + f * 24} w={72 - f * 6} h={6} fill={hi ? '#fff' : INK} o={hi ? 0.7 : 0.4} />
            </g>
          ))}
          <rect x={x + 16} y={hi ? 278 : 262} width={96} height={28} rx={14} fill={hi ? '#fff' : p.surface} />
          <Bar x={x + 40} y={hi ? 289 : 273} w={48} h={6} fill={p.primary} o={0.8} />
        </g>
      );
    })}
    <rect x={444} y={24} width={172} height={146} rx={10} fill="#fff" stroke={LINE} />
    <Label x={458} y={48}>Subscriptions</Label>
    {[34, 46, 40, 58, 64, 72, 84].map((h, i) => (
      <rect key={i} x={460 + i * 21} y={154 - h} width={13} height={h} rx={3} fill={i === 6 ? p.primary : p.secondary} opacity={i === 6 ? 1 : 0.35} />
    ))}
    <rect x={444} y={182} width={172} height={144} rx={10} fill={p.surface} />
    <Label x={458} y={206}>Billing events</Label>
    {['Plan upgraded', 'Invoice paid', 'Payment retry'].map((t, i) => (
      <g key={t}>
        <rect x={456} y={218 + i * 34} width={148} height={28} rx={7} fill="#fff" />
        <circle cx={470} cy={232 + i * 34} r={5} fill={i === 2 ? p.secondary : p.primary} />
        <Label x={482} y={236 + i * 34} size={10} weight={500}>{t}</Label>
      </g>
    ))}
  </g>
);

const Workflow = ({ p }) => {
  const nodes = [
    { x: 40, y: 150, label: 'Inbox', c: p.secondary },
    { x: 160, y: 80, label: 'OCR', c: p.primary },
    { x: 160, y: 220, label: 'Email', c: p.secondary },
    { x: 290, y: 150, label: 'AI extract', c: p.primary },
    { x: 420, y: 80, label: 'Validate', c: p.primary },
    { x: 420, y: 220, label: 'Review', c: '#64748b' },
    { x: 530, y: 150, label: 'CRM', c: '#16a34a' },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]];
  const w = 84;
  const h = 44;
  return (
    <g>
      <rect x={24} y={24} width={592} height={302} rx={10} fill="#fff" stroke={LINE} />
      <g opacity={0.5}>
        {Array.from({ length: 14 }).map((_, i) =>
          Array.from({ length: 7 }).map((__, j) => <circle key={`${i}-${j}`} cx={44 + i * 42} cy={44 + j * 42} r={1.2} fill={MUTED} />),
        )}
      </g>
      {edges.map(([a, b], i) => {
        const A = nodes[a];
        const B = nodes[b];
        const x1 = A.x + w;
        const y1 = A.y + h / 2;
        const x2 = B.x;
        const y2 = B.y + h / 2;
        const mx = (x1 + x2) / 2;
        return (
          <path key={i} d={`M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`} stroke={b === 5 ? MUTED : p.primary} strokeWidth={2} fill="none" strokeDasharray={b === 5 ? '4 4' : undefined} opacity={0.7} />
        );
      })}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={w} height={h} rx={10} fill="#fff" stroke={n.c} strokeWidth={1.5} />
          <rect x={n.x + 8} y={n.y + 12} width={20} height={20} rx={6} fill={n.c} opacity={0.18} />
          <circle cx={n.x + 18} cy={n.y + 22} r={4} fill={n.c} />
          <Label x={n.x + 34} y={n.y + 26} size={10}>{n.label}</Label>
        </g>
      ))}
      <rect x={40} y={282} width={180} height={30} rx={8} fill={p.surface} />
      <Check x={58} y={297} color={p.primary} />
      <Label x={72} y={301} size={10}>Every step logged</Label>
    </g>
  );
};

const Website = ({ p }) => (
  <g>
    <rect x={24} y={24} width={592} height={302} rx={10} fill="#fff" stroke={LINE} />
    <rect x={24} y={24} width={592} height={40} rx={10} fill="#fff" />
    <rect x={40} y={36} width={16} height={16} rx={4} fill={p.primary} />
    <Bar x={62} y={40} w={60} h={8} fill={p.primary} o={0.85} />
    {[0, 1, 2, 3].map((i) => (
      <Bar key={i} x={330 + i * 52} y={41} w={38} h={6} fill={MUTED} o={0.6} />
    ))}
    <rect x={540} y={34} width={62} height={20} rx={10} fill={p.secondary} />
    <line x1={24} x2={616} y1={64} y2={64} stroke={LINE} />
    <rect x={40} y={82} width={70} height={14} rx={7} fill={p.secondary} opacity={0.2} />
    <Bar x={40} y={108} w={240} h={16} r={4} fill={p.primary} />
    <Bar x={40} y={132} w={190} h={16} r={4} fill={p.primary} />
    <Bar x={40} y={160} w={230} h={7} fill={MUTED} o={0.6} />
    <Bar x={40} y={174} w={200} h={7} fill={MUTED} o={0.6} />
    <rect x={40} y={194} width={110} height={30} rx={15} fill={p.primary} />
    <Label x={95} y={213} size={10} fill="#fff" anchor="middle">Book a consultation</Label>
    <rect x={158} y={194} width={90} height={30} rx={15} fill="#fff" stroke={p.primary} />
    <rect x={330} y={80} width={270} height={150} rx={10} fill={p.surface} stroke={LINE} />
    <Label x={346} y={104}>Tell us about your needs</Label>
    {[0, 1].map((i) => (
      <rect key={i} x={346} y={116 + i * 34} width={238} height={26} rx={6} fill="#fff" stroke={LINE} />
    ))}
    <rect x={346} y={186} width={110} height={8} rx={4} fill={p.secondary} opacity={0.5} />
    <rect x={346} y={200} width={238} height={18} rx={4} fill={LINE} />
    <rect x={346} y={200} width={160} height={18} rx={4} fill={p.secondary} opacity={0.7} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={40 + i * 194} y={246} width={180} height={66} rx={10} fill="#fff" stroke={LINE} />
        <rect x={52 + i * 194} y={258} width={22} height={22} rx={6} fill={i === 1 ? p.secondary : p.primary} opacity={0.2} />
        <Bar x={84 + i * 194} y={262} w={80} fill={INK} o={0.7} />
        <Bar x={52 + i * 194} y={290} w={140} h={6} fill={MUTED} o={0.5} />
      </g>
    ))}
  </g>
);

const Marketplace = ({ p }) => (
  <g>
    <rect x={24} y={24} width={404} height={302} rx={10} fill="#fff" stroke={LINE} />
    <Label x={40} y={50}>Vendors</Label>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={40 + i * 96} y={62} width={86} height={70} rx={10} fill={p.surface} />
        <circle cx={83 + i * 96} cy={86} r={13} fill={i % 2 ? p.secondary : p.primary} opacity={0.85} />
        <Bar x={58 + i * 96} y={110} w={50} h={6} fill={INK} o={0.55} />
        <Bar x={66 + i * 96} y={120} w={34} h={5} fill={MUTED} o={0.5} />
      </g>
    ))}
    <Label x={40} y={160}>Products</Label>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 40 + (i % 3) * 128;
      const y = 172 + Math.floor(i / 3) * 76;
      return (
        <g key={i}>
          <rect x={x} y={y} width={118} height={66} rx={8} fill="#fff" stroke={LINE} />
          <rect x={x + 8} y={y + 8} width={42} height={50} rx={6} fill={p.surface} />
          <Bar x={x + 58} y={y + 14} w={50} fill={INK} o={0.6} />
          <Bar x={x + 58} y={y + 28} w={36} h={6} fill={MUTED} o={0.5} />
          <Bar x={x + 58} y={y + 44} w={30} h={8} fill={p.primary} o={0.6} />
        </g>
      );
    })}
    <rect x={440} y={24} width={176} height={176} rx={10} fill="#fff" stroke={LINE} />
    <Label x={454} y={48}>Order split</Label>
    <circle cx={528} cy={122} r={50} fill="none" stroke={LINE} strokeWidth={16} />
    <circle cx={528} cy={122} r={50} fill="none" stroke={p.primary} strokeWidth={16} strokeDasharray="230 314" transform="rotate(-90 528 122)" />
    <circle cx={528} cy={122} r={50} fill="none" stroke={p.secondary} strokeWidth={16} strokeDasharray="84 314" strokeDashoffset="-230" transform="rotate(-90 528 122)" />
    <Label x={528} y={120} size={10} anchor="middle">Vendor</Label>
    <Label x={528} y={134} size={9} fill={MUTED} weight={500} anchor="middle">+ commission</Label>
    <rect x={440} y={212} width={176} height={114} rx={10} fill={p.surface} />
    <Label x={454} y={236}>Payouts</Label>
    {['Scheduled', 'Processing'].map((t, i) => (
      <g key={t}>
        <rect x={452} y={248 + i * 34} width={152} height={28} rx={7} fill="#fff" />
        <circle cx={468} cy={262 + i * 34} r={6} fill={i ? p.secondary : p.primary} opacity={0.8} />
        <Label x={482} y={266 + i * 34} size={10} weight={500}>{t}</Label>
      </g>
    ))}
  </g>
);

const LAYOUTS = {
  listings: Listings,
  appointments: Appointments,
  orders: Orders,
  whatsapp: WhatsApp,
  support: Support,
  pipeline: Pipeline,
  subscriptions: Subscriptions,
  workflow: Workflow,
  website: Website,
  marketplace: Marketplace,
  ...LAYOUTS_EXTRA,
};

const ConceptVisual = ({ project, className = '' }) => {
  const Layout = LAYOUTS[project.visual] || Website;
  const p = project.palette;
  const t = themeFor(p);
  const dark = Boolean(p.dark);
  const initial = project.name.charAt(0);
  return (
    <svg
      viewBox="0 0 640 400"
      className={className}
      role="img"
      aria-label={`Concept illustration of ${project.name}: ${project.title}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${project.slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={dark ? '#0b1220' : p.surface} />
          <stop offset="1" stopColor={dark ? '#131c2e' : '#ffffff'} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#bg-${project.slug})`} />
      <circle cx="600" cy="20" r="120" fill={p.primary} opacity={dark ? 0.1 : 0.06} />
      <circle cx="40" cy="390" r="90" fill={p.secondary} opacity={dark ? 0.08 : 0.08} />
      {/* App frame */}
      <g transform="translate(0 44)">
        <Layout p={p} t={t} />
      </g>
      {/* Brand bar */}
      <g>
        <rect x="24" y="16" width="30" height="30" rx="8" fill={p.primary} />
        <text x="39" y="37" fontSize="16" fontWeight="800" fill={dark ? '#0b1220' : '#fff'} textAnchor="middle" fontFamily="inherit">
          {initial}
        </text>
        <text x="64" y="36" fontSize="15" fontWeight="700" fill={dark ? '#e6eaf2' : INK} fontFamily="inherit">
          {project.name}
        </text>
        <rect x="508" y="20" width="108" height="22" rx="11" fill={dark ? '#111a2b' : '#fff'} stroke={dark ? '#1f2a3d' : LINE} />
        <text x="562" y="35" fontSize="10" fontWeight="600" fill={dark ? '#7b8aa3' : MUTED} textAnchor="middle" fontFamily="inherit">
          Concept illustration
        </text>
      </g>
    </svg>
  );
};

export default ConceptVisual;
