/* global React */
const { useMemo } = React;

/* Skalio Onboarding — Welcome screen
   Hero: jagged daily readings + smooth glowing trend line */

const StatusBar = () => (
  <div style={{
    height: 32, padding: '0 20px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'relative', flexShrink: 0,
    fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: '#ececef',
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

// Generate noisy daily readings + smooth trend
const useChartData = () => useMemo(() => {
  const N = 38;
  const points = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    // smooth descending S-curve in normalized space (0 at left, 1 at right)
    const trend = 0.18 + t * 0.62 + Math.sin(t * Math.PI) * 0.04;
    // noisy daily: bigger oscillations
    const noise =
      Math.sin(i * 1.7) * 0.09 +
      Math.cos(i * 2.3) * 0.07 +
      Math.sin(i * 0.9) * 0.05 +
      (Math.sin(i * 4.1) * 0.04);
    const daily = trend + noise;
    points.push({ t, trend, daily });
  }
  return points;
}, []);

const HeroVisual = () => {
  const data = useChartData();
  const W = 412;
  const H = 540;
  const padX = 36;
  const padTop = 80;
  const padBot = 40;

  const xScale = (t) => padX + t * (W - padX * 2);
  // y inverted; values are 0..1 where 1 is "low" (further down)
  const yScale = (v) => padTop + v * (H - padTop - padBot);

  // Smooth trend path with cubic bezier interpolation
  const trendPath = data.map((d, i) => {
    const x = xScale(d.t);
    const y = yScale(d.trend);
    if (i === 0) return `M ${x} ${y}`;
    const prev = data[i - 1];
    const px = xScale(prev.t);
    const py = yScale(prev.trend);
    const cx = px + (x - px) * 0.5;
    return `C ${cx} ${py} ${cx} ${y} ${x} ${y}`;
  }).join(' ');

  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden',
      pointerEvents: 'none',
    }}>
      {/* Ambient gradient wash from top */}
      <div style={{
        position: 'absolute', top: -120, left: -80, right: -80, height: 520,
        background: 'radial-gradient(ellipse at 50% 30%, rgba(167,139,250,0.22) 0%, rgba(129,140,248,0.10) 35%, transparent 70%)',
        filter: 'blur(8px)',
      }} />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{
        display: 'block', position: 'absolute', top: 0, left: 0,
      }}>
        <defs>
          <linearGradient id="trendStroke" x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="trendGlow" x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="endpointGlow">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint horizontal guides */}
        {[0.3, 0.55, 0.8].map((p, i) => (
          <line
            key={i}
            x1={padX} x2={W - padX}
            y1={padTop + p * (H - padTop - padBot)}
            y2={padTop + p * (H - padTop - padBot)}
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        ))}

        {/* Daily readings — small marks (vertical ticks) */}
        {data.map((d, i) => {
          const x = xScale(d.t);
          const y = yScale(d.daily);
          // small vertical tick mark
          return (
            <g key={`t-${i}`} opacity="0.55">
              <circle cx={x} cy={y} r="2" fill="rgba(255,255,255,0.55)" />
            </g>
          );
        })}

        {/* Connect daily dots faintly */}
        <path
          d={data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(d.t)} ${yScale(d.daily)}`).join(' ')}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Trend line — outer glow */}
        <path
          d={trendPath}
          fill="none"
          stroke="url(#trendGlow)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.45"
          filter="url(#softGlow)"
        />
        {/* Trend line — inner crisp stroke */}
        <path
          d={trendPath}
          fill="none"
          stroke="url(#trendStroke)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Endpoint */}
        {(() => {
          const last = data[data.length - 1];
          const x = xScale(last.t);
          const y = yScale(last.trend);
          return (
            <g>
              <circle cx={x} cy={y} r="32" fill="url(#endpointGlow)" />
              <circle cx={x} cy={y} r="6" fill="#a78bfa" />
              <circle cx={x} cy={y} r="6" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
            </g>
          );
        })()}
      </svg>
    </div>
  );
};

const Welcome = () => (
  <div data-theme="dark" data-screen-label="00 Welcome" style={{
    width: 412, height: 892,
    background: '#0f0f13',
    color: '#ececef',
    fontFamily: 'var(--font-sans)',
    borderRadius: 44, overflow: 'hidden',
    border: '8px solid #2a2c33',
    boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
    display: 'flex', flexDirection: 'column', position: 'relative',
  }}>
    <StatusBar />

    {/* Wordmark */}
    <div style={{
      position: 'absolute', top: 56, left: 0, right: 0,
      display: 'flex', justifyContent: 'center', zIndex: 2,
    }}>
      <div style={{
        fontSize: 15, fontWeight: 600, letterSpacing: '0.02em',
        background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>
        Skalio
      </div>
    </div>

    {/* Hero visualization (top ~60%) */}
    <HeroVisual />

    {/* Bottom — gradient fade to make text readable over chart */}
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingTop: 80,
      background: 'linear-gradient(to bottom, rgba(15,15,19,0) 0%, rgba(15,15,19,0.85) 30%, #0f0f13 60%)',
      display: 'flex', flexDirection: 'column',
      zIndex: 3,
    }}>
      {/* Text + CTA — bottom 40% area */}
      <div style={{ padding: '0 28px 0', display: 'flex', flexDirection: 'column' }}>
        <h1 style={{
          fontSize: 38,
          fontWeight: 600,
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          margin: 0,
          color: '#ffffff',
        }}>
          The scale lied to you.
        </h1>

        <p style={{
          marginTop: 18, marginBottom: 0,
          fontSize: 16,
          lineHeight: 1.55,
          color: '#a4a7b3',
          fontWeight: 400,
          letterSpacing: '0.005em',
          maxWidth: 340,
          textWrap: 'pretty',
        }}>
          Your weight jumps around every day. That doesn't mean your progress isn't real. Skalio shows you what's actually happening.
        </p>

        <button style={{
          marginTop: 36,
          height: 56,
          width: '100%',
          border: 'none',
          borderRadius: 18,
          background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
          color: '#fff',
          fontFamily: 'var(--font-sans)',
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: '0.005em',
          cursor: 'pointer',
          boxShadow: '0 10px 32px -10px rgba(129,140,248,0.65), 0 2px 6px rgba(0,0,0,0.3)',
        }}>
          Get started
        </button>

        {/* Page indicator dots — subtle, hint at multi-step onboarding */}
        <div style={{
          marginTop: 24,
          display: 'flex', justifyContent: 'center', gap: 6,
        }}>
          <div style={{ width: 18, height: 4, borderRadius: 2, background: 'linear-gradient(90deg, #818cf8, #a78bfa)' }} />
          <div style={{ width: 4, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
          <div style={{ width: 4, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
        </div>
      </div>

      {/* Gesture nav */}
      <div style={{ height: 28, marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 108, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
      </div>
    </div>
  </div>
);

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <Welcome />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
