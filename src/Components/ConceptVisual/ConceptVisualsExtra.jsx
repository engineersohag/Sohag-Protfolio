/* eslint-disable react-refresh/only-export-components -- exports a layout map alongside drawing components */
/**
 * Additional concept illustrations (phase 2). Theme-aware: trading concepts
 * render as dark trading software, others as light product UI.
 * Drawn inside a 640x400 canvas, content area x 24–616, y 24–326 (frame coords).
 */

export const themeFor = (p) =>
  p.dark
    ? { panel: '#111a2b', soft: '#0b1220', line: '#1f2a3d', text: '#e6eaf2', muted: '#5b6b84', faint: '#2a3850' }
    : { panel: '#ffffff', soft: p.surface, line: '#e2e8f0', text: '#0b1220', muted: '#94a3b8', faint: '#e2e8f0' };

const UP = '#22c55e';
const DOWN = '#ef4444';

// Deterministic pseudo-random sequence so illustrations are stable between renders.
const seeded = (seed) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const Panel = ({ t, x, y, w, h, fill, stroke = true, r = 10 }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill || t.panel} stroke={stroke ? t.line : 'none'} />
);
const Bar = ({ x, y, w, h = 6, fill, o = 1, r = 3 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} opacity={o} />;
const Txt = ({ x, y, children, size = 10.5, fill, weight = 600, anchor = 'start', family = 'inherit' }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} fontFamily={family}>
    {children}
  </text>
);
const Pill = ({ x, y, w, label, color, h = 18, filled = false }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={filled ? color : color} opacity={filled ? 1 : 0.16} />
    <Txt x={x + w / 2} y={y + h / 2 + 3.5} size={9.5} fill={filled ? '#fff' : color} anchor="middle">
      {label}
    </Txt>
  </g>
);
const Check = ({ x, y, color, r = 7 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={color} />
    <path d={`M${x - r * 0.42} ${y} l${r * 0.3} ${r * 0.32} l${r * 0.55} -${r * 0.62}`} stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
  </g>
);
const Avatar = ({ x, y, r = 10, fill }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={fill} opacity={0.9} />
    <circle cx={x} cy={y - r * 0.2} r={r * 0.36} fill="#fff" opacity={0.85} />
    <path d={`M${x - r * 0.62} ${y + r * 0.7} a${r * 0.62} ${r * 0.5} 0 0 1 ${r * 1.24} 0`} fill="#fff" opacity={0.85} />
  </g>
);
const Spark = ({ x, y, w, h, color, seed = 1, n = 14, trend = 0.3 }) => {
  const rnd = seeded(seed);
  let v = 0.5;
  const pts = Array.from({ length: n }, (_, i) => {
    v = Math.min(0.95, Math.max(0.05, v + (rnd() - 0.5 + trend * 0.15) * 0.35));
    return `${x + (i / (n - 1)) * w},${y + h - v * h}`;
  });
  return <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />;
};
const Area = ({ x, y, w, h, color, seed = 3, n = 40, id }) => {
  const rnd = seeded(seed);
  let v = 0.25;
  const pts = Array.from({ length: n }, (_, i) => {
    v = Math.min(0.95, Math.max(0.05, v + (rnd() - 0.42) * 0.12));
    return [x + (i / (n - 1)) * w, y + h - v * h];
  });
  const line = pts.map((p) => p.join(',')).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${x},${y + h} ${line} ${x + w},${y + h}`} fill={`url(#${id})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};
const Candles = ({ x, y, w, h, n = 38, seed = 7, volume = true }) => {
  const rnd = seeded(seed);
  const cw = w / n;
  let price = 0.5;
  const items = Array.from({ length: n }, () => {
    const open = price;
    price = price + (rnd() - 0.46) * 0.08;
    const close = price;
    const hi = Math.max(open, close) + rnd() * 0.025;
    const lo = Math.min(open, close) - rnd() * 0.025;
    return { open, close, hi, lo, vol: 0.2 + rnd() * 0.8 };
  });
  // Normalise the random walk so candles use the full chart height.
  const min = Math.min(...items.map((c) => c.lo));
  const max = Math.max(...items.map((c) => c.hi));
  const norm = (v) => (v - min) / (max - min || 1);
  const py = (v) => y + h * 0.76 - norm(v) * h * 0.72;
  return (
    <g>
      {items.map((c, i) => {
        const cx = x + i * cw + cw / 2;
        const col = c.close >= c.open ? UP : DOWN;
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={py(c.hi)} y2={py(c.lo)} stroke={col} strokeWidth={1} />
            <rect x={cx - cw * 0.32} y={py(Math.max(c.open, c.close))} width={cw * 0.64} height={Math.max(1.5, Math.abs(py(c.open) - py(c.close)))} fill={col} />
            {volume && <rect x={cx - cw * 0.32} y={y + h - c.vol * h * 0.16} width={cw * 0.64} height={c.vol * h * 0.16} fill={col} opacity={0.35} />}
          </g>
        );
      })}
    </g>
  );
};

/* -------------------------------- Trading -------------------------------- */

const TradeReview = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={372} h={196} />
    <Txt x={40} y={46} fill={t.text}>Equity curve</Txt>
    {['1W', '1M', '3M', 'All'].map((l, i) => (
      <Pill key={l} x={250 + i * 34} y={34} w={30} label={l} color={i === 1 ? p.primary : t.muted} filled={i === 1} h={16} />
    ))}
    {[0, 1, 2, 3].map((i) => <line key={i} x1={40} x2={380} y1={70 + i * 36} y2={70 + i * 36} stroke={t.line} />)}
    <Area x={40} y={62} w={340} h={140} color={p.primary} seed={11} id="tr-eq" />
    <Panel t={t} x={24} y={232} w={372} h={94} fill={t.soft} />
    <Txt x={40} y={254} fill={t.text}>Daily results</Txt>
    {Array.from({ length: 22 }).map((_, i) => {
      const r = seeded(i + 3)();
      const up = r > 0.38;
      const hgt = 8 + r * 32;
      return <rect key={i} x={40 + i * 15.5} y={up ? 296 - hgt : 296} width={10} height={hgt} rx={2} fill={up ? UP : DOWN} opacity={0.85} />;
    })}
    <line x1={40} x2={380} y1={296} y2={296} stroke={t.faint} />
    <Panel t={t} x={408} y={24} w={208} h={196} />
    <Txt x={424} y={46} fill={t.text}>Trade journal</Txt>
    {[['ES', 'Long', UP], ['NQ', 'Short', DOWN], ['CL', 'Long', UP], ['GC', 'Short', UP], ['ES', 'Long', DOWN]].map(([sym, side, c], i) => (
      <g key={i}>
        <line x1={420} x2={604} y1={60 + i * 31} y2={60 + i * 31} stroke={t.line} />
        <Txt x={424} y={80 + i * 31} fill={t.text} size={10.5} family="ui-monospace,monospace">{sym}</Txt>
        <Pill x={452} y={68 + i * 31} w={42} label={side} color={side === 'Long' ? UP : DOWN} h={16} />
        <Bar x={504} y={73 + i * 31} w={44} fill={t.muted} o={0.5} />
        <rect x={562} y={70 + i * 31} width={34} height={14} rx={4} fill={c} opacity={0.2} />
        <rect x={566} y={75 + i * 31} width={26} height={4} rx={2} fill={c} />
      </g>
    ))}
    <rect x={408} y={232} width={208} height={94} rx={10} fill={p.primary} opacity={0.1} stroke={p.primary} strokeOpacity={0.5} />
    <path d="M428 252 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5z" fill={p.primary} />
    <Txt x={442} y={262} fill={t.text}>AI review · suggestion</Txt>
    <Bar x={424} y={276} w={170} fill={t.text} o={0.55} />
    <Bar x={424} y={288} w={140} fill={t.text} o={0.4} />
    <Pill x={424} y={300} w={60} label="Confirm" color={p.primary} filled h={18} />
    <Pill x={490} y={300} w={60} label="Dismiss" color={t.muted} h={18} />
  </g>
);

const PropFirm = ({ p, t }) => (
  <g>
    {['Evaluation', 'Verification', 'Funded', 'Payouts'].map((l, i) => (
      <g key={l}>
        <Panel t={t} x={24 + i * 150} y={24} w={140} h={64} />
        <Txt x={38 + i * 150} y={46} fill={t.muted} size={10}>{l}</Txt>
        <Bar x={38 + i * 150} y={56} w={60 + i * 8} h={12} fill={t.text} o={0.85} r={4} />
        <Spark x={108 + i * 150} y={52} w={44} h={22} color={i === 3 ? p.secondary : p.primary} seed={i + 2} n={8} />
      </g>
    ))}
    <Panel t={t} x={24} y={100} w={592} h={226} />
    <Txt x={40} y={124} fill={t.text}>Trader accounts</Txt>
    {['Account', 'Stage', 'Profit target', 'Max drawdown', 'Status'].map((h, i) => (
      <Txt key={h} x={[40, 150, 240, 390, 540][i]} y={146} fill={t.muted} size={9.5}>{h}</Txt>
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 158 + i * 33;
      const stage = ['Evaluation', 'Funded', 'Verification', 'Evaluation', 'Review'][i];
      const sc = { Evaluation: p.primary, Funded: UP, Verification: p.secondary, Review: '#f59e0b' }[stage];
      const target = [0.62, 0.9, 0.45, 0.2, 0.75][i];
      const dd = [0.3, 0.15, 0.5, 0.82, 0.6][i];
      return (
        <g key={i}>
          <line x1={40} x2={600} y1={y} y2={y} stroke={t.line} />
          <Avatar x={50} y={y + 16} r={9} fill={t.faint} />
          <Bar x={66} y={y + 13} w={60} fill={t.text} o={0.65} />
          <Pill x={150} y={y + 7} w={74} label={stage} color={sc} h={18} />
          <rect x={240} y={y + 13} width={130} height={7} rx={3.5} fill={t.faint} />
          <rect x={240} y={y + 13} width={130 * target} height={7} rx={3.5} fill={UP} />
          <rect x={390} y={y + 13} width={130} height={7} rx={3.5} fill={t.faint} />
          <rect x={390} y={y + 13} width={130 * dd} height={7} rx={3.5} fill={dd > 0.75 ? DOWN : '#f59e0b'} />
          <circle cx={548} cy={y + 16} r={4.5} fill={dd > 0.75 ? DOWN : UP} />
          <Txt x={558} y={y + 20} fill={t.muted} size={9.5}>{dd > 0.75 ? 'Alert' : 'OK'}</Txt>
        </g>
      );
    })}
  </g>
);

const Terminal = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={118} h={302} />
    <Txt x={36} y={44} fill={t.text}>Watchlist</Txt>
    {['ES', 'NQ', 'YM', 'CL', 'GC', 'ZN', '6E'].map((s, i) => (
      <g key={s}>
        <Txt x={36} y={70 + i * 36} fill={t.text} size={10.5} family="ui-monospace,monospace">{s}</Txt>
        <Spark x={62} y={57 + i * 36} w={40} h={16} color={i % 3 === 1 ? DOWN : UP} seed={i + 9} n={10} trend={i % 3 === 1 ? -1 : 1} />
        <rect x={108} y={60 + i * 36} width={26} height={12} rx={3} fill={i % 3 === 1 ? DOWN : UP} opacity={0.2} />
      </g>
    ))}
    <Panel t={t} x={152} y={24} w={318} h={220} />
    <Txt x={166} y={44} fill={t.text} family="ui-monospace,monospace">ES · 5m</Txt>
    {['1m', '5m', '15m', '1h'].map((l, i) => (
      <Pill key={l} x={324 + i * 34} y={32} w={30} label={l} color={i === 1 ? p.primary : t.muted} filled={i === 1} h={16} />
    ))}
    {[0, 1, 2, 3].map((i) => <line key={i} x1={166} x2={456} y1={70 + i * 40} y2={70 + i * 40} stroke={t.line} strokeDasharray="2 4" />)}
    <Candles x={166} y={56} w={290} h={180} seed={21} />
    <line x1={166} x2={456} y1={118} y2={118} stroke={p.secondary} strokeDasharray="4 3" opacity={0.7} />
    <Panel t={t} x={480} y={24} w={136} h={220} />
    <Txt x={492} y={44} fill={t.text}>Depth of market</Txt>
    {Array.from({ length: 12 }).map((_, i) => {
      const ask = i < 6;
      const w = 20 + seeded(i + 40)() * 70;
      return (
        <g key={i}>
          <rect x={ask ? 604 - w : 604 - w} y={56 + i * 15} width={w} height={12} rx={2} fill={ask ? DOWN : UP} opacity={0.22} />
          <Bar x={492} y={60 + i * 15} w={30} h={4} fill={ask ? DOWN : UP} o={0.9} />
        </g>
      );
    })}
    <Panel t={t} x={152} y={254} w={464} h={72} />
    <Txt x={166} y={274} fill={t.text}>Positions</Txt>
    {[0, 1].map((i) => (
      <g key={i}>
        <Txt x={166} y={296 + i * 20} fill={t.text} size={10} family="ui-monospace,monospace">{i ? 'NQ' : 'ES'}</Txt>
        <Pill x={196} y={284 + i * 20} w={40} label={i ? 'Short' : 'Long'} color={i ? DOWN : UP} h={15} />
        <Bar x={250} y={290 + i * 20} w={90} fill={t.muted} o={0.5} />
        <Bar x={360} y={290 + i * 20} w={60} fill={i ? DOWN : UP} o={0.8} />
      </g>
    ))}
    <rect x={520} y={280} width={40} height={30} rx={6} fill={UP} />
    <Txt x={540} y={299} fill="#04130a" size={10} anchor="middle">Buy</Txt>
    <rect x={566} y={280} width={40} height={30} rx={6} fill={DOWN} />
    <Txt x={586} y={299} fill="#fff" size={10} anchor="middle">Sell</Txt>
  </g>
);

const MultiAccount = ({ p, t }) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 24 + (i % 3) * 132;
      const y = 24 + Math.floor(i / 3) * 104;
      const down = i === 4;
      return (
        <g key={i}>
          <Panel t={t} x={x} y={y} w={122} h={94} />
          <circle cx={x + 16} cy={y + 18} r={5} fill={['#38bdf8', p.primary, '#f59e0b'][i % 3]} />
          <Bar x={x + 26} y={y + 15} w={52} fill={t.text} o={0.7} />
          <Bar x={x + 12} y={y + 32} w={44} h={10} fill={t.text} o={0.85} r={3} />
          <Spark x={x + 12} y={y + 52} w={98} h={30} color={down ? DOWN : UP} seed={i * 5 + 1} n={16} trend={down ? -1 : 0.8} />
        </g>
      );
    })}
    <Panel t={t} x={24} y={236} w={386} h={90} />
    <Txt x={40} y={258} fill={t.text}>Combined equity</Txt>
    <Area x={40} y={266} w={354} h={48} color={p.primary} seed={33} id="ma-eq" n={30} />
    <Panel t={t} x={422} y={24} w={194} h={302} />
    <Txt x={438} y={46} fill={t.text}>Performance calendar</Txt>
    {['M', 'T', 'W', 'T', 'F'].map((d, i) => <Txt key={i} x={452 + i * 34} y={68} fill={t.muted} size={9} anchor="middle">{d}</Txt>)}
    {Array.from({ length: 30 }).map((_, i) => {
      const r = seeded(i + 77)();
      const col = r > 0.4 ? UP : DOWN;
      return <rect key={i} x={438 + (i % 5) * 34} y={78 + Math.floor(i / 5) * 34} width={28} height={28} rx={5} fill={col} opacity={0.15 + r * 0.7} />;
    })}
    <Txt x={438} y={310} fill={t.muted} size={9}>Darker = larger day</Txt>
  </g>
);

const Provisioning = ({ p, t }) => {
  const steps = ['Checkout', 'Payment', 'KYC', 'Provision', 'Credentials'];
  return (
    <g>
      <Panel t={t} x={24} y={24} w={592} h={110} />
      <Txt x={40} y={46} fill={t.text}>Order lifecycle</Txt>
      <line x1={80} x2={560} y1={88} y2={88} stroke={t.faint} strokeWidth={3} />
      <line x1={80} x2={440} y1={88} y2={88} stroke={p.primary} strokeWidth={3} />
      {steps.map((s, i) => {
        const x = 80 + i * 120;
        const state = i < 3 ? 'done' : i === 3 ? 'active' : 'todo';
        return (
          <g key={s}>
            {state === 'done' && <Check x={x} y={88} color={p.primary} r={11} />}
            {state === 'active' && (
              <g>
                <circle cx={x} cy={88} r={11} fill={t.panel} stroke={p.secondary} strokeWidth={2.5} />
                <path d={`M${x} ${88 - 6} a6 6 0 1 1 -6 6`} stroke={p.secondary} strokeWidth={2.2} fill="none" strokeLinecap="round" />
              </g>
            )}
            {state === 'todo' && <circle cx={x} cy={88} r={11} fill={t.panel} stroke={t.faint} strokeWidth={2.5} />}
            <Txt x={x} y={120} fill={state === 'todo' ? t.muted : t.text} size={10} anchor="middle">{s}</Txt>
          </g>
        );
      })}
      <Panel t={t} x={24} y={146} w={380} h={180} />
      <Txt x={40} y={168} fill={t.text}>Event log</Txt>
      {[['Payment captured', 'Succeeded', UP], ['KYC approved', 'Succeeded', UP], ['Platform account', 'Retrying', '#f59e0b'], ['Welcome email', 'Queued', t.muted]].map(([e, s, c], i) => (
        <g key={e}>
          <line x1={40} x2={388} y1={180 + i * 34} y2={180 + i * 34} stroke={t.line} />
          <Bar x={40} y={194 + i * 34} w={36} fill={t.muted} o={0.6} h={5} />
          <Txt x={88} y={200 + i * 34} fill={t.text} size={10.5} weight={500}>{e}</Txt>
          <Pill x={300} y={188 + i * 34} w={74} label={s} color={c} h={18} />
        </g>
      ))}
      <Panel t={t} x={416} y={146} w={200} h={180} fill={t.soft} />
      <Txt x={432} y={168} fill={t.text}>Checkout</Txt>
      <rect x={432} y={180} width={168} height={40} rx={8} fill={t.panel} stroke={t.line} />
      <rect x={442} y={192} width={26} height={16} rx={3} fill={p.secondary} opacity={0.7} />
      <Bar x={476} y={197} w={90} fill={t.muted} o={0.6} />
      {[0, 1].map((i) => <rect key={i} x={432 + i * 88} y={230} width={80} height={28} rx={6} fill={t.panel} stroke={t.line} />)}
      <rect x={432} y={276} width={168} height={32} rx={8} fill={p.primary} />
      <Txt x={516} y={296} fill="#0b1220" size={10.5} anchor="middle">Pay & activate</Txt>
    </g>
  );
};

/* -------------------------------- Social -------------------------------- */

const SocialFeed = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={92} h={302} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={38} y={44 + i * 38} width={18} height={18} rx={5} fill={i === 0 ? p.primary : t.faint} />
        <Bar x={62} y={50 + i * 38} w={40} fill={i === 0 ? p.primary : t.muted} o={i === 0 ? 0.9 : 0.6} />
      </g>
    ))}
    <Panel t={t} x={128} y={24} w={312} h={302} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <circle cx={156 + i * 46} cy={52} r={17} fill="none" stroke={i < 3 ? p.secondary : t.faint} strokeWidth={2.5} />
        <Avatar x={156 + i * 46} y={52} r={13} fill={[p.primary, '#f59e0b', '#14b8a6', '#8b5cf6', '#64748b', '#0ea5e9'][i]} />
      </g>
    ))}
    <line x1={140} x2={428} y1={82} y2={82} stroke={t.line} />
    <Avatar x={156} y={104} r={12} fill={p.primary} />
    <Bar x={176} y={98} w={80} fill={t.text} o={0.75} />
    <Bar x={176} y={110} w={50} h={5} fill={t.muted} o={0.6} />
    <Bar x={144} y={128} w={270} fill={t.text} o={0.45} />
    <Bar x={144} y={140} w={220} fill={t.text} o={0.35} />
    <rect x={144} y={154} width={280} height={110} rx={10} fill={p.surface} />
    <circle cx={200} cy={190} r={16} fill={p.secondary} opacity={0.5} />
    <path d="M150 260 l70 -50 l50 30 l40 -26 l114 46z" fill={p.primary} opacity={0.35} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle cx={154 + i * 60} cy={284} r={8} fill={i === 0 ? p.secondary : t.faint} opacity={i === 0 ? 0.9 : 1} />
        <Bar x={168 + i * 60} y={281} w={26} fill={t.muted} o={0.6} h={5} />
      </g>
    ))}
    <rect x={144} y={302} width={280} height={18} rx={9} fill={t.soft} />
    <Panel t={t} x={452} y={24} w={164} h={302} />
    <Txt x={466} y={46} fill={t.text}>Suggested groups</Txt>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={466} y={60 + i * 50} width={34} height={34} rx={8} fill={[p.primary, p.secondary, '#14b8a6', '#f59e0b'][i]} opacity={0.25} />
        <Bar x={508} y={68 + i * 50} w={60} fill={t.text} o={0.65} />
        <Bar x={508} y={80 + i * 50} w={40} h={5} fill={t.muted} o={0.6} />
        <rect x={576} y={68 + i * 50} width={30} height={18} rx={9} fill={p.primary} opacity={0.15} />
      </g>
    ))}
    <rect x={466} y={270} width={136} height={40} rx={10} fill={p.primary} opacity={0.1} />
    <Bar x={478} y={282} w={90} fill={p.primary} o={0.7} />
    <Bar x={478} y={294} w={60} h={5} fill={p.primary} o={0.5} />
  </g>
);

const Creators = ({ p, t }) => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <Panel t={t} x={24 + i * 150} y={24} w={140} h={104} />
        <Avatar x={60 + i * 150} y={58} r={20} fill={[p.primary, p.secondary, '#f59e0b', '#0ea5e9'][i]} />
        <Bar x={88 + i * 150} y={48} w={56} fill={t.text} o={0.7} />
        <Bar x={88 + i * 150} y={60} w={40} h={5} fill={t.muted} o={0.6} />
        {[0, 1, 2].map((j) => <rect key={j} x={38 + i * 150 + j * 38} y={92} width={32} height={18} rx={9} fill={[p.primary, p.secondary, '#64748b'][j]} opacity={0.15} />)}
      </g>
    ))}
    {['Brief', 'Drafting', 'Review', 'Published'].map((c, ci) => (
      <g key={c}>
        <rect x={24 + ci * 150} y={140} width={140} height={186} rx={10} fill={t.soft} />
        <rect x={36 + ci * 150} y={154} width={6} height={13} rx={3} fill={ci === 3 ? '#16a34a' : ci === 2 ? p.secondary : p.primary} />
        <Txt x={48 + ci * 150} y={165} fill={t.text}>{c}</Txt>
        {Array.from({ length: [2, 3, 2, 1][ci] }).map((_, i) => (
          <g key={i}>
            <rect x={34 + ci * 150} y={178 + i * 48} width={120} height={40} rx={8} fill={t.panel} stroke={ci === 2 && i === 0 ? p.secondary : t.line} />
            <rect x={42 + ci * 150} y={186 + i * 48} width={24} height={24} rx={5} fill={p.primary} opacity={0.18} />
            <Bar x={72 + ci * 150} y={190 + i * 48} w={70} fill={t.text} o={0.6} />
            <Bar x={72 + ci * 150} y={202 + i * 48} w={44} h={5} fill={t.muted} o={0.6} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

const Community = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={400} h={302} />
    {['All', 'Questions', 'Guides', 'Events'].map((c, i) => (
      <Pill key={c} x={40 + i * 76} y={36} w={68} label={c} color={i === 0 ? p.primary : t.muted} filled={i === 0} h={20} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 70 + i * 50;
      return (
        <g key={i}>
          <line x1={40} x2={408} y1={y} y2={y} stroke={t.line} />
          <path d={`M54 ${y + 16} l6 -7 l6 7z`} fill={i < 2 ? p.primary : t.muted} />
          <Bar x={50} y={y + 22} w={20} h={5} fill={t.muted} o={0.6} />
          <Bar x={84} y={y + 14} w={200 - i * 18} fill={t.text} o={0.7} />
          <Bar x={84} y={y + 28} w={120} h={5} fill={t.muted} o={0.6} />
          {i === 1 && <Pill x={300} y={y + 10} w={64} label="Solved" color="#16a34a" h={18} />}
          {[0, 1, 2].map((j) => <circle key={j} cx={380 + j * 9} cy={y + 24} r={7} fill={[p.primary, p.secondary, '#64748b'][j]} stroke={t.panel} strokeWidth={2} />)}
        </g>
      );
    })}
    <Panel t={t} x={436} y={24} w={180} h={302} fill={t.soft} />
    <Txt x={452} y={46} fill={t.text}>Moderation queue</Txt>
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={448} y={60 + i * 120} width={156} height={108} rx={10} fill={t.panel} stroke={i === 0 ? p.secondary : t.line} />
        <Pill x={458} y={70 + i * 120} w={58} label={i ? 'Spam?' : 'Reported'} color={p.secondary} h={17} />
        <Bar x={458} y={98 + i * 120} w={130} fill={t.text} o={0.5} />
        <Bar x={458} y={110 + i * 120} w={100} fill={t.text} o={0.35} />
        <rect x={458} y={132 + i * 120} width={64} height={24} rx={12} fill={p.primary} />
        <Txt x={490} y={148 + i * 120} fill="#fff" size={9.5} anchor="middle">Approve</Txt>
        <rect x={528} y={132 + i * 120} width={64} height={24} rx={12} fill={t.panel} stroke={t.line} />
        <Txt x={560} y={148 + i * 120} fill={t.text} size={9.5} anchor="middle">Remove</Txt>
      </g>
    ))}
  </g>
);

const SocialAnalytics = ({ p, t }) => (
  <g>
    {['Reach', 'Engagement', 'Followers', 'Clicks'].map((k, i) => (
      <g key={k}>
        <Panel t={t} x={24 + i * 150} y={24} w={140} h={62} />
        <Txt x={38 + i * 150} y={44} fill={t.muted} size={10}>{k}</Txt>
        <Bar x={38 + i * 150} y={54} w={54} h={12} fill={t.text} o={0.85} r={4} />
        <Spark x={100 + i * 150} y={46} w={50} h={26} color={[p.primary, p.secondary, '#14b8a6', '#f59e0b'][i]} seed={i + 30} n={9} />
      </g>
    ))}
    <Panel t={t} x={24} y={98} w={392} h={228} />
    <Txt x={40} y={120} fill={t.text}>Engagement by channel</Txt>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={40} x2={400} y1={140 + i * 44} y2={140 + i * 44} stroke={t.line} />)}
    {[p.primary, p.secondary, '#14b8a6'].map((c, i) => <Spark key={c} x={40} y={136} w={360} h={160} color={c} seed={i * 13 + 5} n={18} trend={1 - i * 0.5} />)}
    {[p.primary, p.secondary, '#14b8a6'].map((c, i) => (
      <g key={i}>
        <circle cx={46 + i * 80} cy={312} r={4} fill={c} />
        <Bar x={56 + i * 80} y={309} w={50} h={5} fill={t.muted} o={0.6} />
      </g>
    ))}
    <Panel t={t} x={428} y={98} w={188} h={228} />
    <Txt x={444} y={120} fill={t.text}>Top content</Txt>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={444} y={134 + i * 46} width={36} height={36} rx={7} fill={[p.primary, p.secondary, '#14b8a6', '#f59e0b'][i]} opacity={0.25} />
        <Bar x={488} y={142 + i * 46} w={80} fill={t.text} o={0.6} />
        <rect x={488} y={156 + i * 46} width={110} height={6} rx={3} fill={t.faint} />
        <rect x={488} y={156 + i * 46} width={110 - i * 22} height={6} rx={3} fill={p.primary} opacity={0.8} />
      </g>
    ))}
  </g>
);

const Scheduler = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={400} h={302} />
    <Txt x={40} y={46} fill={t.text}>Content calendar</Txt>
    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => <Txt key={d} x={64 + i * 52} y={68} fill={t.muted} size={9} anchor="middle">{d}</Txt>)}
    {Array.from({ length: 35 }).map((_, i) => {
      const x = 40 + (i % 7) * 52;
      const y = 76 + Math.floor(i / 7) * 48;
      const r = seeded(i + 5)();
      return (
        <g key={i}>
          <rect x={x} y={y} width={48} height={44} rx={6} fill={t.soft} />
          {r > 0.45 && <rect x={x + 4} y={y + 6} width={40} height={10} rx={3} fill={[p.primary, p.secondary, '#14b8a6'][i % 3]} opacity={0.85} />}
          {r > 0.75 && <rect x={x + 4} y={y + 20} width={30} height={10} rx={3} fill={[p.secondary, '#14b8a6', p.primary][i % 3]} opacity={0.6} />}
        </g>
      );
    })}
    <Panel t={t} x={436} y={24} w={180} h={302} />
    <Txt x={452} y={46} fill={t.text}>New post</Txt>
    <rect x={448} y={58} width={156} height={70} rx={8} fill={t.soft} stroke={t.line} />
    <Bar x={458} y={70} w={130} fill={t.text} o={0.5} />
    <Bar x={458} y={82} w={100} fill={t.text} o={0.4} />
    <rect x={448} y={136} width={156} height={46} rx={8} fill={p.primary} opacity={0.08} stroke={p.primary} strokeOpacity={0.4} />
    <path d="M462 152 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill={p.primary} />
    <Txt x={474} y={156} fill={p.primary} size={9.5}>AI caption ideas</Txt>
    <Bar x={474} y={166} w={110} h={5} fill={p.primary} o={0.5} />
    <rect x={448} y={192} width={156} height={70} rx={8} fill={t.soft} />
    <rect x={456} y={200} width={60} height={54} rx={6} fill={p.secondary} opacity={0.25} />
    <Bar x={524} y={208} w={70} fill={t.text} o={0.5} />
    <Bar x={524} y={220} w={50} h={5} fill={t.muted} o={0.6} />
    <rect x={448} y={276} width={74} height={30} rx={15} fill={t.panel} stroke={t.line} />
    <Txt x={485} y={295} fill={t.text} size={9.5} anchor="middle">Approval</Txt>
    <rect x={530} y={276} width={74} height={30} rx={15} fill={p.primary} />
    <Txt x={567} y={295} fill="#fff" size={9.5} anchor="middle">Schedule</Txt>
  </g>
);

/* ---------------------------- Automation & AI ---------------------------- */

const WaAi = ({ p, t }) => (
  <g>
    <rect x={40} y={20} width={190} height={310} rx={26} fill="#0b1220" />
    <rect x={50} y={32} width={170} height={286} rx={18} fill="#efeae2" />
    <rect x={50} y={32} width={170} height={40} rx={18} fill={p.primary} />
    <rect x={50} y={56} width={170} height={16} fill={p.primary} />
    <circle cx={70} cy={52} r={9} fill="#fff" opacity={0.9} />
    <Bar x={84} y={46} w={70} fill="#fff" o={0.95} />
    <rect x={60} y={84} width={120} height={30} rx={8} fill="#fff" />
    <Bar x={68} y={96} w={96} h={5} fill="#0b1220" o={0.5} />
    <rect x={92} y={122} width={118} height={44} rx={8} fill="#d9fdd3" />
    <Bar x={100} y={132} w={96} h={5} fill="#0b1220" o={0.5} />
    <Bar x={100} y={142} w={80} h={5} fill="#0b1220" o={0.35} />
    <Txt x={100} y={159} fill={p.primary} size={8.5}>AI assistant</Txt>
    <rect x={92} y={172} width={118} height={58} rx={8} fill="#fff" />
    <rect x={98} y={178} width={106} height={22} rx={5} fill={p.surface} />
    <Bar x={104} y={186} w={60} h={5} fill="#0b1220" o={0.55} />
    <rect x={98} y={204} width={50} height={20} rx={6} fill={p.primary} />
    <Txt x={123} y={217} fill="#fff" size={8.5} anchor="middle">Confirm</Txt>
    <rect x={152} y={204} width={52} height={20} rx={6} fill="#fff" stroke={p.primary} />
    <Txt x={178} y={217} fill={p.primary} size={8.5} anchor="middle">Change</Txt>
    <rect x={60} y={238} width={110} height={26} rx={8} fill="#fff" />
    <Bar x={68} y={248} w={80} h={5} fill="#0b1220" o={0.5} />
    <rect x={60} y={290} width={130} height={20} rx={10} fill="#fff" />
    <circle cx={204} cy={300} r={10} fill={p.primary} />
    <Panel t={t} x={256} y={24} w={360} h={302} />
    <Txt x={272} y={48} fill={t.text}>Conversation intelligence</Txt>
    {[
      ['Detected intent', 'Book appointment', p.primary],
      ['Customer', 'Returning · verified', p.secondary],
      ['Action', 'Checked calendar availability', '#16a34a'],
      ['Action', 'Slot held, awaiting confirmation', '#f59e0b'],
      ['Hand-off', 'Not needed', '#64748b'],
    ].map(([k, v, c], i) => (
      <g key={i}>
        <rect x={272} y={62 + i * 46} width={328} height={38} rx={8} fill={t.soft} />
        <circle cx={290} cy={81 + i * 46} r={6} fill={c} />
        <Txt x={304} y={78 + i * 46} fill={t.muted} size={9}>{k}</Txt>
        <Txt x={304} y={91 + i * 46} fill={t.text} size={10.5}>{v}</Txt>
      </g>
    ))}
    <rect x={272} y={296} width={150} height={22} rx={11} fill={p.primary} opacity={0.12} />
    <Txt x={347} y={311} fill={p.primary} size={9.5} anchor="middle">Grounded in approved FAQs</Txt>
  </g>
);

const Tickets = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={130} h={302} />
    <Txt x={38} y={46} fill={t.text}>Queues</Txt>
    {['Urgent', 'Billing', 'Technical', 'Orders', 'General'].map((q, i) => (
      <g key={q}>
        <rect x={32} y={58 + i * 34} width={114} height={28} rx={7} fill={i === 0 ? p.surface : t.panel} />
        <circle cx={46} cy={72 + i * 34} r={4} fill={i === 0 ? '#ef4444' : p.primary} opacity={i === 0 ? 1 : 0.5} />
        <Txt x={56} y={76 + i * 34} fill={t.text} size={10} weight={500}>{q}</Txt>
      </g>
    ))}
    <Panel t={t} x={166} y={24} w={450} h={302} />
    {['Ticket', 'Topic', 'Priority', 'Sentiment', 'SLA'].map((h, i) => (
      <Txt key={h} x={[182, 330, 410, 486, 548][i]} y={48} fill={t.muted} size={9.5}>{h}</Txt>
    ))}
    {[
      ['Billing', 'Urgent', '#ef4444', '#ef4444', 0.85],
      ['Login', 'High', '#f97316', '#f59e0b', 0.55],
      ['Shipping', 'Normal', p.primary, '#16a34a', 0.3],
      ['Refund', 'High', '#f97316', '#ef4444', 0.65],
      ['Product', 'Normal', p.primary, '#16a34a', 0.2],
      ['Account', 'Normal', p.primary, '#f59e0b', 0.4],
    ].map(([topic, pr, pc, sc, sla], i) => {
      const y = 60 + i * 42;
      return (
        <g key={i}>
          <line x1={182} x2={600} y1={y} y2={y} stroke={t.line} />
          <Avatar x={192} y={y + 20} r={9} fill={t.faint} />
          <Bar x={208} y={y + 12} w={100} fill={t.text} o={0.65} />
          <Bar x={208} y={y + 24} w={70} h={5} fill={t.muted} o={0.6} />
          <rect x={330} y={y + 11} width={60} height={18} rx={5} fill={t.soft} />
          <Txt x={360} y={y + 24} fill={t.text} size={9} anchor="middle" weight={500}>{topic}</Txt>
          <Pill x={410} y={y + 11} w={56} label={pr} color={pc} h={18} />
          <circle cx={500} cy={y + 20} r={6} fill={sc} />
          <rect x={548} y={y + 17} width={52} height={6} rx={3} fill={t.faint} />
          <rect x={548} y={y + 17} width={52 * sla} height={6} rx={3} fill={sla > 0.7 ? '#ef4444' : p.primary} />
        </g>
      );
    })}
    <rect x={182} y={300} width={180} height={18} rx={9} fill={p.primary} opacity={0.12} />
    <Txt x={272} y={313} fill={p.primary} size={9.5} anchor="middle">Classified automatically by AI</Txt>
  </g>
);

const Gauge = ({ cx, cy, r, value, color, track }) => {
  const c = 2 * Math.PI * r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={track} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={4} strokeDasharray={`${c * value} ${c}`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
    </g>
  );
};

const LeadScoring = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={360} h={302} />
    <Txt x={40} y={46} fill={t.text}>Incoming leads</Txt>
    {[0.92, 0.78, 0.55, 0.4, 0.22, 0.65].map((v, i) => {
      const y = 58 + i * 44;
      const c = v > 0.7 ? '#16a34a' : v > 0.45 ? p.secondary : '#94a3b8';
      return (
        <g key={i}>
          <rect x={36} y={y} width={336} height={38} rx={8} fill={i === 0 ? t.soft : t.panel} stroke={i === 0 ? p.primary : 'none'} />
          <Gauge cx={58} cy={y + 19} r={11} value={v} color={c} track={t.faint} />
          <Bar x={80} y={y + 11} w={110} fill={t.text} o={0.65} />
          <Bar x={80} y={y + 24} w={70} h={5} fill={t.muted} o={0.6} />
          <Pill x={250} y={y + 10} w={56} label={['Form', 'Ads', 'Chat', 'Email', 'Form', 'Ads'][i]} color={p.primary} h={18} />
          <Pill x={312} y={y + 10} w={50} label={v > 0.7 ? 'Hot' : v > 0.45 ? 'Warm' : 'Nurture'} color={c} h={18} />
        </g>
      );
    })}
    <Panel t={t} x={396} y={24} w={220} h={302} fill={t.soft} />
    <Txt x={412} y={46} fill={t.text}>Why this score</Txt>
    <Gauge cx={506} cy={94} r={30} value={0.92} color="#16a34a" track={t.faint} />
    <Txt x={506} y={98} fill={t.text} size={11} anchor="middle">Hot</Txt>
    {['Budget matches service', 'Decision maker', 'Timeline this quarter', 'Visited pricing page'].map((r, i) => (
      <g key={r}>
        <Check x={420} y={150 + i * 30} color={i === 3 ? p.secondary : '#16a34a'} r={7} />
        <Txt x={434} y={154 + i * 30} fill={t.text} size={10} weight={500}>{r}</Txt>
      </g>
    ))}
    <rect x={412} y={278} width={188} height={32} rx={8} fill={p.primary} />
    <Txt x={506} y={298} fill="#fff" size={10} anchor="middle">Assign & send first reply</Txt>
  </g>
);

const SalesAssistant = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={170} h={302} />
    <rect x={38} y={38} width={36} height={36} rx={8} fill={p.primary} opacity={0.2} />
    <Bar x={82} y={44} w={90} fill={t.text} o={0.75} />
    <Bar x={82} y={58} w={60} h={5} fill={t.muted} o={0.6} />
    <Txt x={38} y={100} fill={t.muted} size={9.5}>Activity</Txt>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <circle cx={44} cy={120 + i * 40} r={5} fill={i === 0 ? p.secondary : t.faint} />
        {i < 4 && <line x1={44} x2={44} y1={126 + i * 40} y2={154 + i * 40} stroke={t.faint} />}
        <Bar x={56} y={114 + i * 40} w={110 - i * 8} fill={t.text} o={0.55} />
        <Bar x={56} y={126 + i * 40} w={60} h={5} fill={t.muted} o={0.6} />
      </g>
    ))}
    <Panel t={t} x={206} y={24} w={200} h={150} fill={t.soft} />
    <path d="M222 40 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5z" fill={p.primary} />
    <Txt x={236} y={52} fill={t.text}>Meeting brief</Txt>
    {[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={222} y={70 + i * 16} w={[160, 140, 165, 120, 90][i]} fill={t.text} o={0.45} />)}
    <Panel t={t} x={206} y={186} w={200} h={140} />
    <Txt x={222} y={208} fill={t.text}>Next best actions</Txt>
    {['Send pricing summary', 'Book technical demo', 'Update deal stage'].map((a, i) => (
      <g key={a}>
        <rect x={220} y={220 + i * 32} width={14} height={14} rx={4} fill={i === 2 ? p.primary : t.panel} stroke={p.primary} />
        {i === 2 && <path d="M223 227 l3 3 l5 -6" stroke="#fff" strokeWidth={1.6} fill="none" />}
        <Txt x={242} y={231 + i * 32} fill={t.text} size={10} weight={500}>{a}</Txt>
      </g>
    ))}
    <Panel t={t} x={418} y={24} w={198} h={302} />
    <Txt x={434} y={46} fill={t.text}>Draft follow-up</Txt>
    <Bar x={434} y={60} w={120} fill={t.muted} o={0.6} />
    <line x1={434} x2={600} y1={74} y2={74} stroke={t.line} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Bar key={i} x={434} y={86 + i * 16} w={[160, 150, 166, 130, 155, 110, 80][i]} fill={t.text} o={0.42} />)}
    <rect x={434} y={290} width={78} height={26} rx={13} fill={p.primary} />
    <Txt x={473} y={307} fill="#fff" size={9.5} anchor="middle">Approve</Txt>
    <rect x={518} y={290} width={78} height={26} rx={13} fill={t.panel} stroke={t.line} />
    <Txt x={557} y={307} fill={t.text} size={9.5} anchor="middle">Edit</Txt>
  </g>
);

const OpsDashboard = ({ p, t }) => (
  <g>
    <rect x={24} y={24} width={592} height={40} rx={10} fill={p.secondary} opacity={0.1} stroke={p.secondary} strokeOpacity={0.4} />
    <circle cx={44} cy={44} r={6} fill={p.secondary} />
    <Txt x={58} y={48} fill={t.text}>Invoice sync needs attention</Txt>
    <rect x={530} y={33} width={74} height={22} rx={11} fill={p.secondary} />
    <Txt x={567} y={48} fill="#fff" size={9.5} anchor="middle">Retry run</Txt>
    {[
      ['Lead capture', 'n8n', 'ok'],
      ['Invoice sync', 'Make.com', 'fail'],
      ['Order alerts', 'Webhook', 'ok'],
      ['CRM enrichment', 'n8n', 'warn'],
      ['Weekly report', 'Scheduler', 'ok'],
      ['Support routing', 'Custom', 'ok'],
    ].map(([name, src, st], i) => {
      const x = 24 + (i % 3) * 200;
      const y = 76 + Math.floor(i / 3) * 126;
      const c = st === 'ok' ? '#16a34a' : st === 'fail' ? p.secondary : '#f59e0b';
      return (
        <g key={name}>
          <Panel t={t} x={x} y={y} w={192} h={116} />
          <circle cx={x + 18} cy={y + 20} r={5} fill={c} />
          <Txt x={x + 30} y={y + 24} fill={t.text}>{name}</Txt>
          <Pill x={x + 14} y={y + 36} w={64} label={src} color={p.primary} h={17} />
          {Array.from({ length: 16 }).map((_, j) => {
            const failed = (st === 'fail' && j > 12) || (st === 'warn' && j === 9);
            return <rect key={j} x={x + 14 + j * 10.5} y={y + 66} width={7} height={22} rx={2} fill={failed ? (st === 'fail' ? p.secondary : '#f59e0b') : '#16a34a'} opacity={failed ? 1 : 0.55} />;
          })}
          <Txt x={x + 14} y={y + 104} fill={t.muted} size={9}>Recent runs</Txt>
        </g>
      );
    })}
  </g>
);

const Followups = ({ p, t }) => {
  const steps = ['Booked', 'Confirmed', 'Reminder', 'Visit', 'Follow-up', 'Review'];
  return (
    <g>
      <Panel t={t} x={24} y={24} w={592} h={130} />
      <Txt x={40} y={46} fill={t.text}>Customer journey</Txt>
      <line x1={76} x2={564} y1={96} y2={96} stroke={t.faint} strokeWidth={3} />
      <line x1={76} x2={369} y1={96} y2={96} stroke={p.primary} strokeWidth={3} />
      {steps.map((s, i) => {
        const x = 76 + i * 97.6;
        const done = i < 4;
        return (
          <g key={s}>
            {done ? <Check x={x} y={96} color={p.primary} r={12} /> : <circle cx={x} cy={96} r={12} fill={t.panel} stroke={i === 4 ? p.secondary : t.faint} strokeWidth={2.5} />}
            <Txt x={x} y={130} fill={done ? t.text : t.muted} size={10} anchor="middle">{s}</Txt>
          </g>
        );
      })}
      {['Email', 'SMS', 'WhatsApp'].map((c, i) => (
        <g key={c}>
          <Panel t={t} x={24 + i * 200} y={166} w={192} h={160} fill={i === 2 ? t.soft : undefined} />
          <rect x={40 + i * 200} y={182} width={26} height={26} rx={7} fill={[p.primary, p.secondary, '#16a34a'][i]} opacity={0.2} />
          <Txt x={74 + i * 200} y={199} fill={t.text}>{c}</Txt>
          <rect x={40 + i * 200} y={220} width={160} height={58} rx={8} fill={i === 2 ? '#d9fdd3' : t.soft} />
          <Bar x={50 + i * 200} y={232} w={130} fill={t.text} o={0.45} />
          <Bar x={50 + i * 200} y={244} w={100} fill={t.text} o={0.35} />
          <Bar x={50 + i * 200} y={258} w={60} h={10} fill={p.primary} o={0.5} r={5} />
          <Txt x={40 + i * 200} y={302} fill={t.muted} size={9}>{['Sent on booking', 'Day before visit', 'After the visit'][i]}</Txt>
        </g>
      ))}
    </g>
  );
};

const Rag = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={150} h={250} />
    <Txt x={38} y={46} fill={t.text}>Sources</Txt>
    {['Policy.pdf', 'Handbook', 'Pricing', 'FAQ site', 'Contracts'].map((d, i) => (
      <g key={d}>
        <rect x={34} y={58 + i * 40} width={130} height={32} rx={7} fill={i < 2 ? t.soft : t.panel} stroke={i < 2 ? p.secondary : 'none'} strokeOpacity={0.6} />
        <path d={`M44 ${66 + i * 40} h10 l4 4 v12 h-14z`} fill={p.primary} opacity={0.5} />
        <Txt x={66} y={78 + i * 40} fill={t.text} size={10} weight={500}>{d}</Txt>
        {i < 2 && <Txt x={154} y={78 + i * 40} fill={p.secondary} size={9} anchor="end">[{i + 1}]</Txt>}
      </g>
    ))}
    <Panel t={t} x={186} y={24} w={430} h={250} />
    <rect x={380} y={40} width={220} height={30} rx={10} fill={p.primary} />
    <Bar x={392} y={52} w={180} fill="#fff" o={0.85} />
    <circle cx={208} cy={96} r={11} fill={p.primary} opacity={0.2} />
    <path d="M208 89 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill={p.primary} />
    <rect x={226} y={84} width={330} height={120} rx={10} fill={t.soft} />
    {[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={240} y={98 + i * 16} w={[280, 260, 290, 230, 170][i]} fill={t.text} o={0.45} />)}
    <rect x={412} y={92} width={20} height={13} rx={3} fill={p.secondary} opacity={0.25} />
    <Txt x={422} y={102} fill={p.secondary} size={8.5} anchor="middle">1</Txt>
    <rect x={384} y={140} width={20} height={13} rx={3} fill={p.secondary} opacity={0.25} />
    <Txt x={394} y={150} fill={p.secondary} size={8.5} anchor="middle">2</Txt>
    <Txt x={240} y={192} fill={t.muted} size={9}>Answer based on 2 cited sources</Txt>
    <rect x={202} y={232} width={398} height={28} rx={14} fill={t.soft} stroke={t.line} />
    {['Ingest', 'Embed', 'Retrieve', 'Generate'].map((s, i) => (
      <g key={s}>
        <rect x={24 + i * 150} y={290} width={136} height={36} rx={10} fill={t.panel} stroke={i === 2 ? p.primary : t.line} />
        <circle cx={44 + i * 150} cy={308} r={6} fill={[p.secondary, p.primary, p.primary, '#16a34a'][i]} />
        <Txt x={58 + i * 150} y={312} fill={t.text} size={10}>{s}</Txt>
        {i < 3 && <path d={`M${162 + i * 150} 308 h10`} stroke={t.muted} strokeWidth={1.5} markerEnd="" />}
      </g>
    ))}
  </g>
);

const ShopSupport = ({ p, t }) => (
  <g>
    <Panel t={t} x={24} y={24} w={290} h={302} />
    <circle cx={46} cy={46} r={10} fill={p.primary} />
    <Txt x={62} y={50} fill={t.text}>Store assistant</Txt>
    <rect x={150} y={70} width={150} height={30} rx={10} fill={p.primary} />
    <Txt x={225} y={89} fill="#fff" size={10} anchor="middle">Where is my order?</Txt>
    <rect x={38} y={110} width={200} height={30} rx={10} fill={t.soft} />
    <Bar x={48} y={122} w={160} h={5} fill={t.text} o={0.5} />
    <rect x={38} y={148} width={230} height={96} rx={10} fill={t.panel} stroke={t.line} />
    <rect x={48} y={158} width={40} height={40} rx={6} fill={p.secondary} opacity={0.25} />
    <Bar x={96} y={164} w={110} fill={t.text} o={0.65} />
    <Bar x={96} y={178} w={70} h={5} fill={t.muted} o={0.6} />
    <Pill x={96} y={188} w={70} label="In transit" color={p.secondary} h={16} />
    <rect x={48} y={210} width={210} height={24} rx={12} fill={p.primary} opacity={0.12} />
    <Txt x={153} y={226} fill={p.primary} size={9.5} anchor="middle">Track parcel</Txt>
    <rect x={160} y={252} width={140} height={28} rx={10} fill={p.primary} />
    <Txt x={230} y={270} fill="#fff" size={9.5} anchor="middle">I want to return an item</Txt>
    <rect x={38} y={290} width={200} height={26} rx={10} fill={t.soft} />
    <Bar x={48} y={300} w={150} h={5} fill={t.text} o={0.5} />
    <Panel t={t} x={326} y={24} w={290} h={150} />
    <Txt x={342} y={46} fill={t.text}>Order details</Txt>
    {['Placed', 'Packed', 'Shipped', 'Delivered'].map((s, i) => (
      <g key={s}>
        {i < 3 ? <Check x={360 + i * 76} y={78} color={p.primary} r={9} /> : <circle cx={360 + i * 76} cy={78} r={9} fill={t.panel} stroke={t.faint} strokeWidth={2} />}
        {i < 3 && <line x1={370 + i * 76} x2={426 + i * 76} y1={78} y2={78} stroke={i < 2 ? p.primary : t.faint} strokeWidth={2} />}
        <Txt x={360 + i * 76} y={104} fill={i < 3 ? t.text : t.muted} size={9.5} anchor="middle">{s}</Txt>
      </g>
    ))}
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={342} y={118 + i * 26} width={20} height={20} rx={4} fill={p.surface} />
        <Bar x={370} y={125 + i * 26} w={110} fill={t.text} o={0.55} />
        <Bar x={556} y={125 + i * 26} w={44} fill={t.muted} o={0.6} />
      </g>
    ))}
    <Panel t={t} x={326} y={186} w={290} h={140} fill={t.soft} />
    <Txt x={342} y={208} fill={t.text}>Return request</Txt>
    {[['Within return policy', '#16a34a'], ['Label generated', '#16a34a'], ['Refund on receipt', p.secondary]].map(([s, c], i) => (
      <g key={s}>
        <Check x={350} y={230 + i * 28} color={c} r={7} />
        <Txt x={364} y={234 + i * 28} fill={t.text} size={10} weight={500}>{s}</Txt>
      </g>
    ))}
    <Pill x={342} y={302} w={150} label="Escalate only if outside policy" color={p.primary} h={18} />
  </g>
);

export const LAYOUTS_EXTRA = {
  tradeReview: TradeReview,
  propFirm: PropFirm,
  terminal: Terminal,
  multiAccount: MultiAccount,
  provisioning: Provisioning,
  socialFeed: SocialFeed,
  creators: Creators,
  community: Community,
  socialAnalytics: SocialAnalytics,
  scheduler: Scheduler,
  waAi: WaAi,
  tickets: Tickets,
  leadScoring: LeadScoring,
  salesAssistant: SalesAssistant,
  opsDashboard: OpsDashboard,
  followups: Followups,
  rag: Rag,
  shopSupport: ShopSupport,
};
