/* global React */
const { useMemo } = React;

/* ────────────────────────────────────────────────────────────
   Skalio — Empty states (Dashboard / Graph / Logbook)
   Dark theme, Material 3, Android. New-user moment.
   Motif: dotted/anticipating trend line — promise, not absence.
   ──────────────────────────────────────────────────────────── */

/* ── Shared chrome ─────────────────────────────────────────── */

const StatusBar = () => (
  <div style={{
    height: 36, padding: '0 20px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'relative', flexShrink: 0,
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
    color: 'var(--text-primary)', letterSpacing: '0.01em',
  }}>
    <span style={{ width: 100 }}>9:41</span>
    <div style={{
      position: 'absolute', left: '50%', top: 10, transform: 'translateX(-50%)',
      width: 22, height: 22, borderRadius: '50%', background: '#000',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.04)',
    }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <svg width="15" height="15" viewBox="0 0 16 16"><path d="M8 13.3L.67 5.97a10.37 10.37 0 0114.66 0L8 13.3z" fill="currentColor"/></svg>
      <svg width="15" height="15" viewBox="0 0 16 16"><path d="M14.67 14.67V1.33L1.33 14.67h13.34z" fill="currentColor"/></svg>
      <svg width="15" height="15" viewBox="0 0 16 16">
        <rect x="4.25" y="2" width="7.5" height="12" rx="1.4" fill="currentColor"/>
        <rect x="5.75" y="0.9" width="4.5" height="1.6" rx="0.4" fill="currentColor"/>
      </svg>
    </div>
  </div>
);

const GestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

const Phone = ({ label, children }) => (
  <div data-theme="dark" data-screen-label={label} style={{
    width: 412, height: 892,
    background: 'var(--bg)', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    borderRadius: 36, overflow: 'hidden',
    border: '7px solid #2a2c33',
    boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
    display: 'flex', flexDirection: 'column', position: 'relative',
  }}>
    {children}
  </div>
);

const BottomNav = ({ active }) => {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'graph', label: 'Graph' },
    { id: 'logbook', label: 'Logbook' },
    { id: 'settings', label: 'Settings' },
  ];
  const iconFor = (id, on) => {
    const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };
    const f = { fill: 'currentColor', stroke: 'none' };
    if (id === 'home') return on
      ? <svg width="22" height="22" viewBox="0 0 24 24"><path {...f} d="M12 3.2 3.5 10v9.4c0 .9.7 1.6 1.6 1.6H9v-6.6h6V21h3.9c.9 0 1.6-.7 1.6-1.6V10L12 3.2z"/></svg>
      : <svg width="22" height="22" viewBox="0 0 24 24"><path {...s} d="M3.6 10.2 12 3.5l8.4 6.7v9c0 .8-.7 1.4-1.5 1.4H15v-7H9v7H5.1c-.8 0-1.5-.6-1.5-1.4v-9z"/></svg>;
    if (id === 'graph') return on
      ? <svg width="22" height="22" viewBox="0 0 24 24"><path {...s} d="M3 17l4-5 4 3 4-7 6 4"/>{[[3,17],[7,12],[11,15],[15,8],[21,12]].map(([cx,cy],i)=><circle key={i} {...f} cx={cx} cy={cy} r="1.6"/>)}</svg>
      : <svg width="22" height="22" viewBox="0 0 24 24"><path {...s} d="M3 17l4-5 4 3 4-7 6 4"/></svg>;
    if (id === 'logbook') return on
      ? <svg width="22" height="22" viewBox="0 0 24 24"><rect {...f} x="4" y="5" width="16" height="3" rx="1"/><rect {...f} x="4" y="10.5" width="16" height="3" rx="1"/><rect {...f} x="4" y="16" width="10" height="3" rx="1"/></svg>
      : <svg width="22" height="22" viewBox="0 0 24 24"><rect {...s} x="4" y="5" width="16" height="3" rx="1"/><rect {...s} x="4" y="10.5" width="16" height="3" rx="1"/><rect {...s} x="4" y="16" width="10" height="3" rx="1"/></svg>;
    return (
      <svg width="22" height="22" viewBox="0 0 24 24">
        <path {...s} d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/>
        <path {...s} d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.5-2.4.9a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.4 2.8a7.6 7.6 0 0 0-2.6 1.5L4.6 5.4l-2 3.5L4.6 10.5a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.5 2.4-.9a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.4-2.8a7.6 7.6 0 0 0 2.6-1.5l2.4.9 2-3.5-2-1.6z"/>
      </svg>
    );
  };
  return (
    <div style={{
      background: 'var(--surface)', borderTop: '1px solid var(--border)',
      paddingTop: 8, flexShrink: 0,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {items.map(it => {
          const on = active === it.id;
          return (
            <div key={it.id} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 4, padding: '8px 0 6px',
            }}>
              <div style={{
                height: 32, width: 64, borderRadius: 'var(--radius-pill)',
                background: on ? 'var(--accent-tint)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: on ? 'var(--accent-text)' : 'var(--text-muted)',
              }}>
                {iconFor(it.id, on)}
              </div>
              <div style={{
                fontSize: 11, fontWeight: on ? 600 : 500,
                color: on ? 'var(--accent-text)' : 'var(--text-muted)',
              }}>
                {it.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TopBarSimple = ({ title, leading = 'menu', count = null }) => (
  <div style={{
    height: 64, padding: '0 4px',
    display: 'flex', alignItems: 'center', flexShrink: 0,
  }}>
    {leading === 'logo' ? (
      <div style={{ paddingLeft: 20, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{
          fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em',
          background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Skalio</div>
        <button style={{
          width: 48, height: 48, border: 'none', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-secondary)',
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.75"/>
            <path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.5-2.4.9a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.4 2.8a7.6 7.6 0 0 0-2.6 1.5L4.6 5.4l-2 3.5L4.6 10.5a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.5 2.4-.9a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.4-2.8a7.6 7.6 0 0 0 2.6-1.5l2.4.9 2-3.5-2-1.6z"
              stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    ) : (
      <>
        <button style={{
          width: 48, height: 48, border: 'none', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 24, marginLeft: 4, color: 'var(--text-primary)',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20 12H4M10 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div style={{
          flex: 1, marginLeft: 4, display: 'flex', alignItems: 'baseline', gap: 10,
        }}>
          <span style={{ fontSize: 22, fontWeight: 500, color: 'var(--text-primary)', lineHeight: '28px' }}>
            {title}
          </span>
          {count != null && (
            <span style={{
              fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
              fontSize: 12.5, color: 'var(--text-muted)', letterSpacing: '0.02em',
            }}>
              {count} {count === 1 ? 'entry' : 'entries'}
            </span>
          )}
        </div>
        <button style={{
          width: 48, height: 48, border: 'none', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 24, marginRight: 8, color: 'var(--text-secondary)',
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="5" r="1.6" fill="currentColor"/>
            <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
            <circle cx="12" cy="19" r="1.6" fill="currentColor"/>
          </svg>
        </button>
      </>
    )}
  </div>
);

/* ── Shared building blocks ────────────────────────────────── */

const MonoLabel = ({ children, style }) => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em',
    textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
    ...style,
  }}>{children}</div>
);

const PrimaryButton = ({ label, icon }) => (
  <button style={{
    height: 52, padding: '0 26px',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
    color: '#fff', border: 'none', borderRadius: 18,
    fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
    boxShadow: '0 8px 24px -6px rgba(129,140,248,0.55), 0 2px 6px rgba(0,0,0,0.3)',
    cursor: 'pointer', letterSpacing: '0.005em',
  }}>
    {icon}
    <span>{label}</span>
  </button>
);

const OutlineButton = ({ label, icon }) => (
  <button style={{
    height: 48, padding: '0 24px',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    background: 'transparent',
    color: 'var(--accent-text)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 500,
    cursor: 'pointer', letterSpacing: '0.005em',
  }}>
    {icon}
    <span>{label}</span>
  </button>
);

/* ────────────────────────────────────────────────────────────
   1) DASHBOARD EMPTY STATE
   ──────────────────────────────────────────────────────────── */

const DashboardEmptyIllustration = () => {
  // 30-day dotted "future" trend that suggests where the line will be.
  const W = 332, H = 168;
  const padX = 6, padTop = 14, padBot = 22;
  const pts = useMemo(() => {
    const out = [];
    for (let i = 0; i < 30; i++) {
      // gentle downward curve, anticipation
      const t = i / 29;
      const base = 0.42 + 0.42 * Math.cos(t * Math.PI * 0.85);
      out.push({ x: padX + t * (W - padX * 2), y: padTop + base * (H - padTop - padBot) });
    }
    return out;
  }, []);

  const path = pts.map((p, i) => i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(' ');
  const startPt = pts[0];

  return (
    <div style={{ position: 'relative' }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="dashHintStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="dashHintArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="dashStartGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55"/>
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Baseline grid */}
        {[0.25, 0.5, 0.75].map(p => (
          <line key={p}
            x1={padX} x2={W - padX}
            y1={padTop + p * (H - padTop - padBot)}
            y2={padTop + p * (H - padTop - padBot)}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}

        {/* Soft hint area underneath dotted line */}
        <path
          d={`${path} L ${pts[pts.length - 1].x} ${H - padBot} L ${pts[0].x} ${H - padBot} Z`}
          fill="url(#dashHintArea)"
        />

        {/* Dotted "future" trend line */}
        <path
          d={path}
          fill="none"
          stroke="url(#dashHintStroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 6"
        />

        {/* Start point — the only real datum: "you are here" */}
        <circle cx={startPt.x} cy={startPt.y} r="22" fill="url(#dashStartGlow)" />
        <circle cx={startPt.x} cy={startPt.y} r="5.5" fill="#a78bfa" stroke="#0e0f13" strokeWidth="2" />

        {/* X-axis tick labels */}
        <g fontFamily="DM Mono, monospace" fontSize="9" fill="rgba(255,255,255,0.32)" letterSpacing="1.2">
          <text x={padX} y={H - 4}>TODAY</text>
          <text x={W / 2 - 12} y={H - 4}>+15d</text>
          <text x={W - padX - 24} y={H - 4}>+30d</text>
        </g>
      </svg>
    </div>
  );
};

const DashboardEmpty = ({ label = 'Dashboard · Empty' }) => (
  <Phone label={label}>
    <StatusBar />
    <TopBarSimple leading="logo" />
    <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Hero — placeholder for trend weight, soft + inviting */}
      <div style={{ padding: '12px 24px 8px' }}>
        <MonoLabel>Trend weight</MonoLabel>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 12 }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 76, fontWeight: 500,
            letterSpacing: '-0.035em', lineHeight: 1, color: 'rgba(236,236,239,0.22)',
          }}>—.—</span>
          <span style={{ fontSize: 22, color: 'var(--text-muted)', fontWeight: 400 }}>kg</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 13, color: 'var(--text-muted)' }}>
          Waiting for your first weigh-in.
        </div>
      </div>

      {/* Hint chart card */}
      <div style={{
        margin: '14px 16px 0',
        padding: '20px 16px 16px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, padding: '0 4px' }}>
          <MonoLabel>Trend · preview</MonoLabel>
          {/* Disabled segmented control */}
          <div style={{
            display: 'flex', gap: 2, padding: 3,
            background: 'var(--surface-high)', borderRadius: 'var(--radius-pill)',
            opacity: 0.45,
          }}>
            {['1M', '3M', 'All'].map(r => (
              <span key={r} style={{
                padding: '5px 11px', fontSize: 11.5, fontWeight: 500,
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-sans)',
              }}>{r}</span>
            ))}
          </div>
        </div>
        <DashboardEmptyIllustration />
      </div>

      {/* Centered copy + CTA */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '20px 36px 16px', textAlign: 'center',
      }}>
        <div style={{
          fontSize: 24, fontWeight: 500, color: 'var(--text-primary)',
          letterSpacing: '-0.015em', lineHeight: 1.2, marginBottom: 10,
        }}>
          Your trend starts here
        </div>
        <div style={{
          fontSize: 14.5, color: 'var(--text-secondary)',
          lineHeight: 1.55, maxWidth: 300, marginBottom: 24,
          textWrap: 'pretty',
        }}>
          Log your weight each morning and watch your true trend emerge. The first few days build the picture.
        </div>
        <PrimaryButton
          label="Log your first weight"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        />
      </div>

      <div style={{ height: 8 }} />
    </div>
    <BottomNav active="home" />
    <GestureBar />
  </Phone>
);

/* ────────────────────────────────────────────────────────────
   2) GRAPH EMPTY STATE
   ──────────────────────────────────────────────────────────── */

const GraphEmptyIllustration = () => {
  // A clean coordinate plane with just the starting dot, faint dotted hint of where it goes.
  const W = 320, H = 220;
  const axisX0 = 36, axisX1 = W - 16;
  const axisY0 = 22, axisY1 = H - 32;

  // Single starting datum sits a bit above the bottom-left corner
  const startX = axisX0 + 8;
  const startY = axisY1 - 24;

  // Faint hint trajectory (downward — losing weight = down on chart)
  const hint = [];
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const x = startX + t * (axisX1 - startX - 12);
    const y = startY - t * (axisY1 - axisY0 - 60) * 0.55 + Math.sin(t * Math.PI) * 6;
    hint.push({ x, y });
  }
  const hintPath = hint.map((p, i) => i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(' ');

  // Y-axis ticks (just visual)
  const yTicks = [0.2, 0.45, 0.7];

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: 320 }}>
      <defs>
        <linearGradient id="gHintStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="gStartGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55"/>
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Y-axis tick lines */}
      {yTicks.map((t, i) => (
        <line key={i}
          x1={axisX0} x2={axisX1}
          y1={axisY0 + t * (axisY1 - axisY0)}
          y2={axisY0 + t * (axisY1 - axisY0)}
          stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      ))}

      {/* Y-axis */}
      <line x1={axisX0} y1={axisY0} x2={axisX0} y2={axisY1}
        stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" strokeLinecap="round"/>
      {/* X-axis */}
      <line x1={axisX0} y1={axisY1} x2={axisX1} y2={axisY1}
        stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" strokeLinecap="round"/>

      {/* Tick marks on Y */}
      {yTicks.map((t, i) => (
        <line key={`yt${i}`}
          x1={axisX0 - 4} x2={axisX0}
          y1={axisY0 + t * (axisY1 - axisY0)}
          y2={axisY0 + t * (axisY1 - axisY0)}
          stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" strokeLinecap="round"/>
      ))}

      {/* X-axis ticks */}
      {[0.25, 0.5, 0.75].map((t, i) => (
        <line key={`xt${i}`}
          y1={axisY1} y2={axisY1 + 4}
          x1={axisX0 + t * (axisX1 - axisX0)}
          x2={axisX0 + t * (axisX1 - axisX0)}
          stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" strokeLinecap="round"/>
      ))}

      {/* Y-axis label */}
      <text x={10} y={axisY0 - 6}
        fontFamily="DM Mono, monospace" fontSize="9"
        fill="rgba(255,255,255,0.34)" letterSpacing="1.2">KG</text>
      {/* X-axis label */}
      <text x={axisX1 - 18} y={H - 10}
        fontFamily="DM Mono, monospace" fontSize="9"
        fill="rgba(255,255,255,0.34)" letterSpacing="1.2">DAYS</text>

      {/* Faint hint trajectory */}
      <path d={hintPath}
        fill="none" stroke="url(#gHintStroke)"
        strokeWidth="1.6" strokeLinecap="round"
        strokeDasharray="1 5" opacity="0.6" />

      {/* The lone real point */}
      <circle cx={startX} cy={startY} r="18" fill="url(#gStartGlow)" />
      <circle cx={startX} cy={startY} r="5.5" fill="#a78bfa" stroke="#0e0f13" strokeWidth="2" />

      {/* "Day 1" caption near the dot */}
      <text x={startX + 12} y={startY + 4}
        fontFamily="DM Mono, monospace" fontSize="10"
        fill="rgba(255,255,255,0.55)" letterSpacing="1.5">DAY 1</text>
    </svg>
  );
};

const GraphEmpty = ({ label = 'Graph · Empty' }) => (
  <Phone label={label}>
    <StatusBar />
    <TopBarSimple title="Graph" />

    {/* Disabled range chips (matches real graph chrome) */}
    <div style={{
      padding: '4px 20px 12px',
      display: 'flex', gap: 8, flexWrap: 'wrap',
      opacity: 0.45,
    }}>
      {['1W', '1M', '3M', '6M', 'All'].map(r => (
        <span key={r} style={{
          padding: '6px 14px', fontSize: 12, fontWeight: 500,
          background: r === '1W' ? 'var(--accent-tint)' : 'var(--surface-high)',
          color: r === '1W' ? 'var(--accent-text)' : 'var(--text-muted)',
          borderRadius: 'var(--radius-pill)',
          fontFamily: 'var(--font-sans)',
        }}>{r}</span>
      ))}
    </div>

    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '0 28px 24px', textAlign: 'center',
    }}>
      <div style={{
        width: '100%', maxWidth: 340,
        padding: '20px 12px 12px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        marginBottom: 32,
      }}>
        <GraphEmptyIllustration />
      </div>

      {/* Progress pip — 1 of 3 days */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{
            width: i === 0 ? 18 : 6, height: 6, borderRadius: 3,
            background: i === 0 ? 'var(--accent-solid)' : 'var(--border)',
            transition: 'all 200ms ease',
          }} />
        ))}
        <span style={{
          marginLeft: 8,
          fontFamily: 'var(--font-mono)', fontSize: 11,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--text-muted)', fontWeight: 500,
        }}>1 of 5</span>
      </div>

      <div style={{
        fontSize: 24, fontWeight: 500, color: 'var(--text-primary)',
        letterSpacing: '-0.015em', lineHeight: 1.2, marginBottom: 10,
      }}>
        Not enough data yet
      </div>
      <div style={{
        fontSize: 14.5, color: 'var(--text-secondary)',
        lineHeight: 1.55, maxWidth: 280, textWrap: 'pretty',
      }}>
        Log at least 3–5 days to see your trend line appear.
      </div>
    </div>

    <BottomNav active="graph" />
    <GestureBar />
  </Phone>
);

/* ────────────────────────────────────────────────────────────
   3) LOGBOOK EMPTY STATE
   ──────────────────────────────────────────────────────────── */

const LogbookEmptyIllustration = () => {
  // Faded list rows with dotted/dash placeholders — echoes the dot-trend motif.
  const rows = [
    { date: 'TUE 12 MAY', op: 0.85 },
    { date: 'MON 11 MAY', op: 0.55 },
    { date: 'SUN 10 MAY', op: 0.32 },
    { date: 'SAT 09 MAY', op: 0.16 },
  ];
  return (
    <div style={{
      width: '100%', maxWidth: 320,
      display: 'flex', flexDirection: 'column',
      borderRadius: 14,
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      overflow: 'hidden',
    }}>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1fr auto auto',
          alignItems: 'center', gap: 14,
          padding: '14px 18px',
          borderBottom: i < rows.length - 1 ? '1px solid var(--divider)' : 'none',
          opacity: r.op,
        }}>
          {/* Date */}
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5,
            letterSpacing: '0.14em', color: 'var(--text-muted)',
            fontWeight: 500,
          }}>
            {r.date}
          </div>
          {/* Dotted weight placeholder */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <svg width="44" height="10" viewBox="0 0 44 10">
              <line x1="2" y1="5" x2="42" y2="5"
                stroke="rgba(255,255,255,0.32)" strokeWidth="1.5"
                strokeLinecap="round" strokeDasharray="2 4" />
            </svg>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>kg</span>
          </div>
          {/* Dotted trend placeholder */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
            <svg width="38" height="10" viewBox="0 0 38 10">
              <line x1="2" y1="5" x2="36" y2="5"
                stroke="rgba(167,139,250,0.45)" strokeWidth="1.5"
                strokeLinecap="round" strokeDasharray="2 4" />
            </svg>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 8.5,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--text-muted)', fontWeight: 500,
            }}>trend</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const LogbookEmptyV2 = ({ label = 'Logbook · Empty' }) => (
  <Phone label={label}>
    <StatusBar />
    <TopBarSimple title="Logbook" count={0} />

    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '0 28px 32px', textAlign: 'center',
      gap: 32,
    }}>
      <LogbookEmptyIllustration />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          fontSize: 24, fontWeight: 500, color: 'var(--text-primary)',
          letterSpacing: '-0.015em', lineHeight: 1.2, marginBottom: 10,
        }}>
          No entries yet
        </div>
        <div style={{
          fontSize: 14.5, color: 'var(--text-secondary)',
          lineHeight: 1.55, maxWidth: 260, marginBottom: 24,
          textWrap: 'pretty',
        }}>
          Your weight history will appear here.
        </div>
        <OutlineButton
          label="Log weight"
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        />
      </div>
    </div>

    <BottomNav active="logbook" />
    <GestureBar />
  </Phone>
);

Object.assign(window, { DashboardEmpty, GraphEmpty, LogbookEmptyV2 });
