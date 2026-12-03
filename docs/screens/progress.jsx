/* global React */
const { useState, useMemo, useRef, useCallback } = React;

// Android Material 3 status bar — time left, status icons right
const StatusBar = () => (
  <div style={{
    height: 36, padding: '0 16px 0 20px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'relative', flexShrink: 0,
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
    color: 'var(--text-primary)', letterSpacing: '0.01em',
  }}>
    <span style={{ width: 100 }}>9:41</span>
    {/* Camera punch-hole */}
    <div style={{
      position: 'absolute', left: '50%', top: 10, transform: 'translateX(-50%)',
      width: 22, height: 22, borderRadius: '50%', background: '#000',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.04)',
    }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <svg width="15" height="15" viewBox="0 0 16 16"><path d="M8 13.3L.67 5.97a10.37 10.37 0 0114.66 0L8 13.3z" fill="currentColor"/></svg>
      <svg width="15" height="15" viewBox="0 0 16 16"><path d="M14.67 14.67V1.33L1.33 14.67h13.34z" fill="currentColor"/></svg>
      {/* M3 battery shape */}
      <svg width="15" height="15" viewBox="0 0 16 16">
        <rect x="4.25" y="2" width="7.5" height="12" rx="1.4" fill="currentColor"/>
        <rect x="5.75" y="0.9" width="4.5" height="1.6" rx="0.4" fill="currentColor"/>
      </svg>
    </div>
  </div>
);

// Android Material 3 small top app bar — 64dp, back affordance 48dp
const TopBar = () => (
  <div style={{
    height: 64, padding: '0 4px',
    display: 'flex', alignItems: 'center', flexShrink: 0,
  }}>
    <button style={{
      width: 48, height: 48, border: 'none', background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', borderRadius: 24, marginLeft: 4,
      color: 'var(--text-primary)',
    }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M20 12H4M10 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
    <div style={{
      flex: 1, marginLeft: 4,
      fontSize: 22, fontWeight: 500,
      color: 'var(--text-primary)', letterSpacing: '0',
      lineHeight: '28px',
    }}>
      Progress
    </div>
    {/* Trailing overflow / more — Material convention */}
    <button style={{
      width: 48, height: 48, border: 'none', background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', borderRadius: 24, marginRight: 4,
      color: 'var(--text-secondary)',
    }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="5" r="1.6" fill="currentColor"/>
        <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
        <circle cx="12" cy="19" r="1.6" fill="currentColor"/>
      </svg>
    </button>
  </div>
);

const LockIcon = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
    <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const RangeTabs = ({ range, setRange }) => {
  const tabs = [
    { id: '1M',  label: '1M',  locked: false },
    { id: '3M',  label: '3M',  locked: true },
    { id: 'All', label: 'All', locked: true },
  ];
  return (
    <div style={{
      margin: '0 20px',
      padding: 4,
      background: 'var(--surface-high)',
      borderRadius: 999,
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 2,
    }}>
      {tabs.map(t => {
        const active = range === t.id;
        return (
          <button
            key={t.id}
            disabled={t.locked}
            onClick={() => !t.locked && setRange(t.id)}
            style={{
              height: 36,
              border: 'none', borderRadius: 999,
              background: active ? 'var(--accent-tint)' : 'transparent',
              color: active
                ? 'var(--accent-text)'
                : t.locked ? 'var(--text-muted)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
              cursor: t.locked ? 'not-allowed' : 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              opacity: t.locked ? 0.55 : 1,
              transition: 'all 180ms ease',
            }}
          >
            {t.label}
            {t.locked && <LockIcon />}
          </button>
        );
      })}
    </div>
  );
};

/* Synthetic 30-day data — gentle downtrend */
const useData = () => useMemo(() => {
  const N = 30;
  const out = [];
  let trend = 85.4;
  for (let i = 0; i < N; i++) {
    trend -= 0.038 + Math.sin(i * 0.3) * 0.012;
    const noise =
      Math.sin(i * 1.7) * 0.45 +
      Math.cos(i * 2.3) * 0.30 +
      Math.sin(i * 0.9) * 0.20;
    out.push({ day: i, daily: +(trend + noise).toFixed(2), trend: +trend.toFixed(2) });
  }
  return out;
}, []);

const formatDate = (idx, total) => {
  // pretend "today" is day total-1 = May 12
  const today = new Date(2026, 4, 12); // May 12, 2026
  const d = new Date(today);
  d.setDate(today.getDate() - (total - 1 - idx));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const Chart = ({ data, height = 380 }) => {
  const W = 412;
  const padX = 28;
  const padRight = 28;
  const padTop = 24;
  const padBot = 28;
  const innerW = W - padX - padRight;
  const innerH = height - padTop - padBot;

  const allY = data.map(d => d.daily).concat(data.map(d => d.trend));
  const minY = Math.floor((Math.min(...allY) - 0.3) * 2) / 2;
  const maxY = Math.ceil((Math.max(...allY) + 0.3) * 2) / 2;

  const xScale = (i) => padX + (i / (data.length - 1)) * innerW;
  const yScale = (v) => padTop + (1 - (v - minY) / (maxY - minY)) * innerH;

  // Smooth trend path
  const trendPath = data.map((d, i) => {
    const x = xScale(i);
    const y = yScale(d.trend);
    if (i === 0) return `M ${x} ${y}`;
    const prev = data[i - 1];
    const px = xScale(i - 1);
    const py = yScale(prev.trend);
    const cx = px + (x - px) * 0.5;
    return `C ${cx} ${py} ${cx} ${y} ${x} ${y}`;
  }).join(' ');

  const areaPath = `${trendPath} L ${xScale(data.length - 1)} ${height - padBot} L ${xScale(0)} ${height - padBot} Z`;

  // Scrub state
  const svgRef = useRef(null);
  const [hover, setHover] = useState(data.length - 1);
  const [scrubbing, setScrubbing] = useState(false);

  const onPointer = useCallback((e) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (W / rect.width);
    const t = Math.max(0, Math.min(1, (x - padX) / innerW));
    setHover(Math.round(t * (data.length - 1)));
  }, [data.length]);

  // Y-axis values — 4 lines
  const yTicks = [];
  const step = (maxY - minY) / 3;
  for (let i = 0; i <= 3; i++) yTicks.push(+(minY + step * i).toFixed(1));

  // X-axis: 4 labels
  const xLabelIdx = [0, Math.floor(data.length / 3), Math.floor(2 * data.length / 3), data.length - 1];

  const hoverPoint = data[hover];

  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      <svg
        ref={svgRef}
        width="100%"
        viewBox={`0 0 ${W} ${height}`}
        style={{ display: 'block', touchAction: 'none', cursor: 'crosshair' }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setScrubbing(true); onPointer(e); }}
        onPointerMove={(e) => scrubbing && onPointer(e)}
        onPointerUp={() => setScrubbing(false)}
        onPointerCancel={() => setScrubbing(false)}
      >
        <defs>
          <linearGradient id="hStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="hArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Gridlines + Y-axis labels */}
        {yTicks.map((v, i) => {
          const y = yScale(v);
          return (
            <g key={i}>
              <line x1={padX} x2={W - padRight} y1={y} y2={y}
                stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <text
                x={W - padRight + 4} y={y + 3}
                fontFamily="var(--font-mono)" fontSize="9.5"
                fill="rgba(255,255,255,0.4)"
                style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}
              >
                {v}
              </text>
            </g>
          );
        })}

        {/* Area */}
        <path d={areaPath} fill="url(#hArea)" />

        {/* Daily dots */}
        {data.map((d, i) => (
          <circle key={i} cx={xScale(i)} cy={yScale(d.daily)} r="2"
            fill="rgba(255,255,255,0.28)" />
        ))}

        {/* Trend line */}
        <path d={trendPath} fill="none" stroke="url(#hStroke)"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Scrub line + dot */}
        {(() => {
          const x = xScale(hover);
          const yt = yScale(hoverPoint.trend);
          const yd = yScale(hoverPoint.daily);
          return (
            <g>
              <line x1={x} x2={x} y1={padTop} y2={height - padBot}
                stroke="rgba(167,139,250,0.55)" strokeWidth="1" strokeDasharray="2 3" />
              <circle cx={x} cy={yd} r="3.5" fill="rgba(255,255,255,0.6)" />
              <circle cx={x} cy={yt} r="8" fill="#a78bfa" opacity="0.18" />
              <circle cx={x} cy={yt} r="4.5" fill="#a78bfa" stroke="#0e0f13" strokeWidth="2" />
            </g>
          );
        })()}

        {/* X-axis labels */}
        {xLabelIdx.map(i => (
          <text key={i}
            x={xScale(i)} y={height - 8}
            fontFamily="var(--font-mono)" fontSize="9.5"
            fill="rgba(255,255,255,0.4)"
            textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
            style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}
          >
            {formatDate(i, data.length).toUpperCase()}
          </text>
        ))}
      </svg>

      {/* Tooltip overlay */}
      <Tooltip data={hoverPoint} idx={hover} total={data.length}
        xPx={(xScale(hover) / W) * 100} />
    </div>
  );
};

const Tooltip = ({ data, idx, total, xPx }) => {
  // Position so it doesn't clip edges
  const align = xPx < 25 ? 'left' : xPx > 75 ? 'right' : 'center';
  return (
    <div style={{
      position: 'absolute',
      top: -4,
      left: align === 'left' ? '4%' : align === 'right' ? 'auto' : `${xPx}%`,
      right: align === 'right' ? '4%' : 'auto',
      transform: align === 'center' ? 'translateX(-50%)' : 'none',
      padding: '10px 14px',
      background: 'rgba(22, 24, 31, 0.92)',
      border: '1px solid rgba(167,139,250,0.18)',
      borderRadius: 12,
      backdropFilter: 'blur(8px)',
      boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
      fontFamily: 'var(--font-sans)',
      pointerEvents: 'none',
      minWidth: 152,
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--text-muted)', marginBottom: 6, fontWeight: 500,
      }}>
        {formatDate(idx, total)}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <span style={{
              width: 8, height: 2, borderRadius: 1,
              background: 'linear-gradient(90deg, #818cf8, #a78bfa)',
            }} />
            Trend
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
            color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums',
          }}>
            {data.trend.toFixed(1)} kg
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <span style={{
              width: 4, height: 4, borderRadius: '50%',
              background: 'rgba(255,255,255,0.45)',
            }} />
            Scale
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
            color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums',
          }}>
            {data.daily.toFixed(1)} kg
          </span>
        </div>
      </div>
    </div>
  );
};

const StatsRow = ({ data }) => {
  const start = data[0].daily;
  const last = data[data.length - 1].trend;
  const change = last - start;
  const avg7 = data.slice(-7).reduce((s, d) => s + d.daily, 0) / 7;
  const items = [
    { label: 'Start',     value: start.toFixed(1), unit: 'kg' },
    { label: 'Change',    value: `${change >= 0 ? '+' : ''}${change.toFixed(1)}`, unit: 'kg' },
    { label: '7-day avg', value: avg7.toFixed(1), unit: 'kg' },
  ];
  return (
    <div style={{
      margin: '0 20px',
      padding: '18px 4px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    }}>
      {items.map((it, i) => (
        <div key={it.label} style={{
          textAlign: 'center',
          borderRight: i < 2 ? '1px solid var(--divider)' : 'none',
          padding: '0 6px',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 500, marginBottom: 8,
          }}>
            {it.label}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, justifyContent: 'center' }}>
            <span className="num" style={{
              fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
              fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
            }}>
              {it.value}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>
              {it.unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

const ProUpsell = () => (
  <button style={{
    width: 'calc(100% - 40px)',
    margin: '0 20px',
    padding: '14px 16px',
    background: 'linear-gradient(135deg, rgba(129,140,248,0.08) 0%, rgba(167,139,250,0.04) 100%)',
    border: '1px solid rgba(167,139,250,0.18)',
    borderRadius: 'var(--radius-lg)',
    display: 'flex', alignItems: 'center', gap: 14,
    cursor: 'pointer',
    fontFamily: 'var(--font-sans)',
    color: 'var(--text-primary)',
    textAlign: 'left',
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: 10,
      background: 'rgba(167,139,250,0.12)',
      border: '1px solid rgba(167,139,250,0.18)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, color: 'var(--accent-text)',
    }}>
      <LockIcon size={14} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: '-0.005em' }}>
        See your full history
      </div>
      <div style={{
        fontSize: 12, color: 'var(--text-muted)', marginTop: 1,
      }}>
        3 months, 1 year, all-time — unlock with Pro
      </div>
    </div>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--text-muted)' }}>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </button>
);

const Progress = () => {
  const data = useData();
  const [range, setRange] = useState('1M');

  return (
    <div data-theme="dark" data-screen-label="Progress / History" style={{
      width: 412, height: 892,
      background: 'var(--bg)', color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      borderRadius: 36, overflow: 'hidden',
      border: '7px solid #2a2c33',
      boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
      display: 'flex', flexDirection: 'column', position: 'relative',
    }}>
      <StatusBar />
      <TopBar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <div style={{ padding: '4px 0 18px' }}>
          <RangeTabs range={range} setRange={setRange} />
        </div>

        <div style={{ position: 'relative' }}>
          <Chart data={data} height={420} />
        </div>

        <div style={{ height: 20 }} />

        <StatsRow data={data} />

        <div style={{ height: 14 }} />

        <ProUpsell />

        <div style={{ height: 32 }} />
      </div>

      <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
      </div>
    </div>
  );
};

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <Progress />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
