/* global React */
const { useState, useEffect, useRef } = React;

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

/* Animated check — gradient ring + drawn check */
const CheckMark = () => (
  <div style={{
    width: 84, height: 84, margin: '0 auto', position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* Halo */}
    <div style={{
      position: 'absolute', inset: -22,
      background: 'radial-gradient(circle, rgba(167,139,250,0.35) 0%, rgba(129,140,248,0.06) 50%, transparent 75%)',
      filter: 'blur(1px)',
      animation: 'haloPulse 2.6s ease-in-out infinite',
    }} />
    <svg width="84" height="84" viewBox="0 0 84 84" style={{ position: 'relative' }}>
      <defs>
        <linearGradient id="checkG" x1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      {/* Outer ring drawing in */}
      <circle cx="42" cy="42" r="36"
        fill="rgba(167,139,250,0.10)"
        stroke="url(#checkG)" strokeWidth="1.5"
        strokeDasharray="226"
        strokeDashoffset="226"
        style={{
          animation: 'ringDraw 800ms cubic-bezier(0.2, 0.8, 0.2, 1) 80ms forwards',
          transformOrigin: '42px 42px',
          transform: 'rotate(-90deg)',
        }} />
      {/* Check stroke */}
      <path d="M 28 42 L 38 52 L 56 34"
        fill="none" stroke="url(#checkG)"
        strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset="100"
        style={{
          animation: 'checkDraw 420ms cubic-bezier(0.2, 0.8, 0.2, 1) 520ms forwards',
        }} />
    </svg>
  </div>
);

const DownArrow = () => (
  <div style={{
    margin: '14px auto',
    display: 'flex', justifyContent: 'center',
    opacity: 0,
    animation: 'fadeIn 320ms ease 1100ms forwards',
  }}>
    <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
      <path d="M10 2 L10 22 M3 16 L10 23 L17 16"
        stroke="rgba(167,139,250,0.45)"
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

/* Count-up animation for the trend number */
const useCountUp = ({ from, to, duration = 900, delay = 1300 }) => {
  const [v, setV] = useState(from);
  useEffect(() => {
    let raf;
    const start = performance.now() + delay;
    const tick = (now) => {
      if (now < start) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setV(from + (to - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return v;
};

const TrendNumber = ({ value }) => {
  const v = useCountUp({ from: value + 0.6, to: value, duration: 950, delay: 1200 });
  const display = v.toFixed(1);
  return (
    <span className="num" style={{
      fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
      fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em',
      lineHeight: 1, color: 'var(--text-primary)',
    }}>
      {display}
    </span>
  );
};

/* Auto-dismiss progress ring around the Done button */
const AutoDismissDone = ({ duration = 5000 }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const startAt = performance.now() + 1600; // wait for content to settle
    let raf;
    const tick = (now) => {
      if (now < startAt) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (now - startAt) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const R = 22;
  const C = 2 * Math.PI * R;

  return (
    <button style={{
      position: 'relative',
      height: 56, padding: '0 32px 0 24px',
      border: 'none',
      borderRadius: 999,
      background: 'transparent',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
      cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', gap: 14,
    }}>
      <span style={{
        position: 'relative', width: 24, height: 24,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="24" height="24" viewBox="0 0 48 48" style={{
          position: 'absolute', inset: 0,
          transform: 'rotate(-90deg)',
        }}>
          <circle cx="24" cy="24" r={R} fill="none"
            stroke="rgba(255,255,255,0.10)" strokeWidth="2" />
          <circle cx="24" cy="24" r={R} fill="none"
            stroke="url(#doneG)" strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)} />
          <defs>
            <linearGradient id="doneG" x1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#818cf8" />
              <stop offset="1" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
        }} />
      </span>
      Done
    </button>
  );
};

const Confirmation = () => {
  const logged = '85.1';
  const trend = 84.3;

  return (
    <div data-theme="dark" data-screen-label="Log confirmation" style={{
      width: 412, height: 892,
      background: 'var(--bg)', color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      borderRadius: 44, overflow: 'hidden',
      border: '8px solid #2a2c33',
      boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
      display: 'flex', flexDirection: 'column', position: 'relative',
    }}>
      {/* ambient bloom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 40%, rgba(167,139,250,0.10) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <style>{`
        @keyframes ringDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes checkDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes haloPulse {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50%      { opacity: 1;   transform: scale(1.08); }
        }
      `}</style>

      <StatusBar />

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 32px',
        position: 'relative', zIndex: 1,
      }}>
        <CheckMark />

        {/* Logged value */}
        <div style={{
          marginTop: 36,
          textAlign: 'center',
          opacity: 0,
          animation: 'fadeUp 480ms ease 700ms forwards',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 500, marginBottom: 8,
          }}>
            Logged
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, justifyContent: 'center' }}>
            <span className="num" style={{
              fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
              fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em',
              color: 'var(--text-secondary)',
            }}>
              {logged}
            </span>
            <span style={{
              fontSize: 13, color: 'var(--text-muted)',
              fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase',
            }}>
              kg
            </span>
          </div>
        </div>

        <DownArrow />

        {/* Trend value — the real number */}
        <div style={{
          textAlign: 'center',
          opacity: 0,
          animation: 'fadeUp 520ms ease 1200ms forwards',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            fontWeight: 500, marginBottom: 10,
            background: 'linear-gradient(90deg, #818cf8, #a78bfa)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Trend weight
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, justifyContent: 'center' }}>
            <TrendNumber value={trend} />
            <span style={{
              fontSize: 16, color: 'var(--text-secondary)', fontWeight: 500,
            }}>
              kg
            </span>
          </div>
        </div>

        {/* Contextual message */}
        <div style={{
          marginTop: 24,
          textAlign: 'center',
          fontSize: 14, lineHeight: 1.5,
          color: 'var(--text-muted)',
          maxWidth: 280,
          opacity: 0,
          animation: 'fadeUp 480ms ease 1700ms forwards',
        }}>
          Trend is moving steadily. Keep it up.
        </div>
      </div>

      {/* Done — auto-dismiss timer */}
      <div style={{
        display: 'flex', justifyContent: 'center',
        padding: '0 24px 16px',
        opacity: 0,
        animation: 'fadeIn 400ms ease 2100ms forwards',
      }}>
        <AutoDismissDone />
      </div>

      <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 108, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
      </div>
    </div>
  );
};

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <Confirmation />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
