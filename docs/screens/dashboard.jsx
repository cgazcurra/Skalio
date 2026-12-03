/* global React */
const { useState, useMemo } = React;

/* ────────────────────────────────────────────────────────────
   Trendio Dashboard — Android Material 3, dark theme
   ──────────────────────────────────────────────────────────── */

// Material Symbols-style line icons, hand-drawn
const Icon = ({ name, filled = false, size = 24, color = 'currentColor' }) => {
  const s = { fill: 'none', stroke: color, strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const f = { fill: color, stroke: 'none' };
  switch (name) {
    case 'settings':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <path {...s} d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
          <path {...s} d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.5-2.4.9a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.4 2.8a7.6 7.6 0 0 0-2.6 1.5L4.6 5.4l-2 3.5L4.6 10.5a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.5 2.4-.9a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.4-2.8a7.6 7.6 0 0 0 2.6-1.5l2.4.9 2-3.5-2-1.6z" />
        </svg>
      );
    case 'home':
      return filled ? (
        <svg width={size} height={size} viewBox="0 0 24 24"><path {...f} d="M12 3.2 3.5 10v9.4c0 .9.7 1.6 1.6 1.6H9v-6.6h6V21h3.9c.9 0 1.6-.7 1.6-1.6V10L12 3.2z" /></svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M3.6 10.2 12 3.5l8.4 6.7v9c0 .8-.7 1.4-1.5 1.4H15v-7H9v7H5.1c-.8 0-1.5-.6-1.5-1.4v-9z" /></svg>
      );
    case 'history':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <path {...s} d="M3 17l4-5 4 3 4-7 6 4" />
          {filled && [
            [3, 17], [7, 12], [11, 15], [15, 8], [21, 12]
          ].map(([cx, cy], i) => <circle key={i} {...f} cx={cx} cy={cy} r="1.6" />)}
        </svg>
      );
    case 'stats':
      return filled ? (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <rect {...f} x="4" y="11" width="3.5" height="9" rx="1" />
          <rect {...f} x="10.25" y="6" width="3.5" height="14" rx="1" />
          <rect {...f} x="16.5" y="14" width="3.5" height="6" rx="1" />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <rect {...s} x="4" y="11" width="3.5" height="9" rx="1" />
          <rect {...s} x="10.25" y="6" width="3.5" height="14" rx="1" />
          <rect {...s} x="16.5" y="14" width="3.5" height="6" rx="1" />
        </svg>
      );
    case 'plus':
      return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} strokeWidth="2" d="M12 5v14M5 12h14" /></svg>;
    default: return null;
  }
};

// Status bar
const StatusBar = () => (
  <div style={{
    height: 32, padding: '0 20px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'relative', flexShrink: 0,
    fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: 'var(--text-primary)',
  }}>
    <span>9:41</span>
    <div style={{
      position: 'absolute', left: '50%', top: 8, transform: 'translateX(-50%)',
      width: 18, height: 18, borderRadius: '50%', background: '#000',
    }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 13.3L.67 5.97a10.37 10.37 0 0114.66 0L8 13.3z" fill="currentColor"/></svg>
      <svg width="14" height="14" viewBox="0 0 16 16"><path d="M14.67 14.67V1.33L1.33 14.67h13.34z" fill="currentColor"/></svg>
      <svg width="16" height="14" viewBox="0 0 18 14">
        <rect x="1" y="2" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="3" y="4" width="9" height="6" rx="1" fill="currentColor"/>
        <rect x="15.5" y="5.5" width="1.5" height="3" rx="0.5" fill="currentColor"/>
      </svg>
    </div>
  </div>
);

// Top app bar
const AppBar = () => (
  <div style={{
    padding: '12px 20px 8px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', flexShrink: 0,
  }}>
    <div style={{
      fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em',
      background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    }}>
      Skalio
    </div>
    <button style={{
      background: 'transparent', border: 'none', padding: 8, margin: -8,
      color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex',
    }}>
      <Icon name="settings" size={22} />
    </button>
  </div>
);

// Hero — trend weight number
const Hero = () => (
  <div style={{ padding: '20px 24px 24px' }}>
    <div style={{
      fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em',
      textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
    }}>
      Trend weight
    </div>

    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 12 }}>
      <span className="num" style={{
        fontFamily: 'var(--font-mono)', fontSize: 76, fontWeight: 500,
        letterSpacing: '-0.035em', lineHeight: 1, color: 'var(--text-primary)',
      }}>
        84.3
      </span>
      <span style={{ fontSize: 22, color: 'var(--text-secondary)', fontWeight: 400 }}>kg</span>
    </div>

    <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: 14 }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
        ↓ 0.8 kg
      </span>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>(0.7%)</span>
      <span style={{ color: 'var(--text-muted)' }}>this week</span>
    </div>

    <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-muted)' }}>
      Last logged{' '}
      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>85.1 kg</span>
      {' · this morning'}
    </div>
  </div>
);

// Chart — synthesized 30-day data
const generateData = () => {
  // 30 days, slight downtrend with realistic noise
  const out = [];
  let trend = 85.4;
  for (let i = 0; i < 30; i++) {
    trend -= 0.04 + Math.sin(i * 0.3) * 0.01;
    const noise = (Math.sin(i * 1.7) + Math.cos(i * 2.3) * 0.7 + Math.sin(i * 0.9) * 0.5) * 0.5;
    out.push({ day: i, daily: trend + noise, trend });
  }
  return out;
};

const Chart = ({ data, range }) => {
  const W = 364;
  const H = 168;
  const padX = 4;
  const padTop = 8;
  const padBot = 12;

  const visibleData = useMemo(() => {
    if (range === '1M') return data;
    if (range === '3M') {
      // pretend more data — duplicate noisier
      const ext = [];
      for (let i = 0; i < 90; i++) {
        const base = 86 - i * 0.025;
        const noise = (Math.sin(i * 0.7) + Math.cos(i * 1.3) * 0.6) * 0.5;
        ext.push({ day: i, daily: base + noise, trend: base });
      }
      return ext;
    }
    // ALL — 6 months
    const ext = [];
    for (let i = 0; i < 180; i++) {
      const base = 88 - i * 0.022;
      const noise = (Math.sin(i * 0.5) + Math.cos(i * 1.1) * 0.7) * 0.6;
      ext.push({ day: i, daily: base + noise, trend: base });
    }
    return ext;
  }, [range, data]);

  const ys = visibleData.map(d => d.daily).concat(visibleData.map(d => d.trend));
  const min = Math.min(...ys) - 0.4;
  const max = Math.max(...ys) + 0.4;
  const xScale = (i) => padX + (i / (visibleData.length - 1)) * (W - padX * 2);
  const yScale = (v) => padTop + (1 - (v - min) / (max - min)) * (H - padTop - padBot);

  // Smooth path for trend
  const trendPath = visibleData.map((d, i) => {
    const x = xScale(i);
    const y = yScale(d.trend);
    if (i === 0) return `M ${x} ${y}`;
    const prev = visibleData[i - 1];
    const px = xScale(i - 1);
    const py = yScale(prev.trend);
    const cx1 = px + (x - px) * 0.5;
    const cx2 = px + (x - px) * 0.5;
    return `C ${cx1} ${py} ${cx2} ${y} ${x} ${y}`;
  }).join(' ');

  // Area fill
  const areaPath = `${trendPath} L ${xScale(visibleData.length - 1)} ${H - padBot} L ${xScale(0)} ${H - padBot} Z`;

  // X-axis labels
  const labels = range === '1M'
    ? ['30d ago', '15d', 'today']
    : range === '3M'
    ? ['3M ago', '6w', 'today']
    : ['6M ago', '3M', 'today'];

  // Reasonable dot density
  const dotEvery = visibleData.length > 60 ? 4 : visibleData.length > 35 ? 2 : 1;

  return (
    <div style={{ position: 'relative' }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="trendStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle baseline grid */}
        {[0.25, 0.5, 0.75].map(p => (
          <line key={p} x1={padX} x2={W - padX} y1={padTop + p * (H - padTop - padBot)} y2={padTop + p * (H - padTop - padBot)}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}

        {/* Area */}
        <path d={areaPath} fill="url(#trendArea)" />

        {/* Daily dots */}
        {visibleData.map((d, i) => i % dotEvery === 0 && (
          <circle key={i} cx={xScale(i)} cy={yScale(d.daily)} r="1.6"
            fill="rgba(255,255,255,0.22)" />
        ))}

        {/* Trend line */}
        <path d={trendPath} fill="none" stroke="url(#trendStroke)" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />

        {/* Endpoint */}
        {(() => {
          const last = visibleData[visibleData.length - 1];
          const x = xScale(visibleData.length - 1);
          const y = yScale(last.trend);
          return (
            <g>
              <circle cx={x} cy={y} r="8" fill="#a78bfa" opacity="0.18" />
              <circle cx={x} cy={y} r="4" fill="#a78bfa" stroke="#0e0f13" strokeWidth="1.5" />
            </g>
          );
        })()}
      </svg>

      <div style={{
        display: 'flex', justifyContent: 'space-between',
        marginTop: 8, padding: '0 4px',
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        color: 'var(--text-muted)',
      }}>
        {labels.map(l => <span key={l}>{l}</span>)}
      </div>
    </div>
  );
};

const ChartSection = () => {
  const [range, setRange] = useState('1M');
  const data = useMemo(() => generateData(), []);
  const ranges = ['1M', '3M', 'All'];

  return (
    <div style={{
      margin: '0 16px',
      padding: '20px 16px 18px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, padding: '0 4px' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
        }}>
          Trend
        </div>
        {/* Segmented control */}
        <div style={{
          display: 'flex', gap: 2, padding: 3,
          background: 'var(--surface-high)', borderRadius: 'var(--radius-pill)',
        }}>
          {ranges.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                padding: '6px 12px', fontSize: 12, fontWeight: 500,
                background: range === r ? 'var(--accent-tint)' : 'transparent',
                color: range === r ? 'var(--accent-text)' : 'var(--text-muted)',
                border: 'none', borderRadius: 'var(--radius-pill)',
                cursor: 'pointer', fontFamily: 'var(--font-sans)',
                letterSpacing: '0.02em', transition: 'all 180ms ease',
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <Chart data={data} range={range} />
    </div>
  );
};

// Bottom nav
const BottomNav = () => {
  const items = [
    { id: 'home',     label: 'Home',     active: true },
    { id: 'history',  label: 'History',  active: false },
    { id: 'stats',    label: 'Logbook',  active: false },
    { id: 'settings', label: 'Settings', active: false },
  ];
  return (
    <div style={{
      background: 'var(--surface)', borderTop: '1px solid var(--border)',
      paddingTop: 8, flexShrink: 0,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {items.map(it => (
          <div key={it.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, padding: '8px 0 6px', cursor: 'pointer',
          }}>
            <div style={{
              height: 32, width: 64, borderRadius: 'var(--radius-pill)',
              background: it.active ? 'var(--accent-tint)' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {it.id === 'settings'
                ? <Icon name="settings" size={20} color={it.active ? 'var(--accent-text)' : 'var(--text-muted)'} />
                : <Icon name={it.id} filled={it.active} size={22}
                    color={it.active ? 'var(--accent-text)' : 'var(--text-muted)'} />}
            </div>
            <div style={{
              fontSize: 11, fontWeight: it.active ? 600 : 500,
              color: it.active ? 'var(--accent-text)' : 'var(--text-muted)',
            }}>
              {it.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// FAB
const FAB = () => (
  <button style={{
    position: 'absolute', right: 20, bottom: 132,
    height: 56, padding: '0 22px 0 18px',
    display: 'flex', alignItems: 'center', gap: 10,
    background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
    color: '#fff', border: 'none', borderRadius: 18,
    fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
    boxShadow: '0 8px 24px -6px rgba(129,140,248,0.55), 0 2px 6px rgba(0,0,0,0.3)',
    cursor: 'pointer', letterSpacing: '0.005em',
  }}>
    <Icon name="plus" size={22} color="#fff" />
    <span>Log weight</span>
  </button>
);

// Gesture nav handle
const GestureBar = () => (
  <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
  </div>
);

// Phone shell
const Phone = ({ children }) => (
  <div data-theme="dark" data-screen-label="01 Home" style={{
    width: 412, height: 892,
    background: 'var(--bg)', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    borderRadius: 44, overflow: 'hidden',
    border: '8px solid #2a2c33',
    boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
    display: 'flex', flexDirection: 'column', position: 'relative',
  }}>
    {children}
  </div>
);

// Main screen
const Dashboard = () => (
  <Phone>
    <StatusBar />
    {/* Skalio dashboard */}
    <AppBar />
    <div style={{ flex: 1, overflow: 'auto' }}>
      <Hero />
      <ChartSection />
      <div style={{ height: 120 }} />
    </div>
    <FAB />
    <BottomNav />
    <GestureBar />
  </Phone>
);

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <Dashboard />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
