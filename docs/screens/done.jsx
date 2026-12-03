/* global React */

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

const Progress = () => (
  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '14px 0 8px' }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} style={{
        width: 22, height: 4, borderRadius: 2,
        background: 'linear-gradient(90deg, #818cf8, #a78bfa)',
        opacity: 0.55 + (i === 5 ? 0.45 : 0),
      }} />
    ))}
  </div>
);

const CompletionMark = () => (
  <div style={{
    width: 108, height: 108, margin: '0 auto', position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <div style={{
      position: 'absolute', inset: -36,
      background: 'radial-gradient(circle, rgba(167,139,250,0.30) 0%, rgba(129,140,248,0.08) 50%, transparent 75%)',
      filter: 'blur(2px)',
    }} />
    <svg width="108" height="108" viewBox="0 0 108 108" style={{ position: 'relative' }}>
      <defs>
        <linearGradient id="ringG" x1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <circle cx="54" cy="54" r="48" fill="none" stroke="url(#ringG)" strokeWidth="2" opacity="0.4" />
      <circle cx="54" cy="54" r="40" fill="rgba(167,139,250,0.10)" stroke="url(#ringG)" strokeWidth="1.5" />
      <path d="M 38 54 L 50 65 L 72 42" fill="none" stroke="url(#ringG)"
        strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const features = [
  { title: 'Goal date predictions', sub: 'Forecast when you\'ll reach your target' },
  { title: 'Trend color feedback', sub: 'Visual cues aligned to your goal' },
  { title: 'Caloric deficit / surplus', sub: 'Estimated from your trend' },
  { title: 'Full history & extended charts', sub: 'Months and years of context' },
];

const ProCard = () => (
  <div style={{
    margin: '0 24px',
    padding: '20px 20px 18px',
    borderRadius: 22,
    background: 'linear-gradient(135deg, rgba(129,140,248,0.10) 0%, rgba(167,139,250,0.06) 100%)',
    border: '1px solid rgba(167,139,250,0.20)',
    boxShadow: '0 0 0 1px rgba(167,139,250,0.04), 0 16px 40px -20px rgba(167,139,250,0.45)',
  }}>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14,
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24">
        <defs>
          <linearGradient id="prosp" x1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#818cf8" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <path d="M12 3 L13.6 9.4 L20 11 L13.6 12.6 L12 19 L10.4 12.6 L4 11 L10.4 9.4 Z" fill="url(#prosp)" />
      </svg>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 11,
        letterSpacing: '0.16em', textTransform: 'uppercase',
        color: 'var(--accent-text)', fontWeight: 500,
      }}>
        Coming soon with Pro
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            border: '1px dashed rgba(167,139,250,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, marginTop: 1,
          }}>
            <div style={{
              width: 4, height: 4, borderRadius: '50%',
              background: 'rgba(167,139,250,0.55)',
            }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', letterSpacing: '-0.005em' }}>
              {f.title}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1, lineHeight: 1.45 }}>
              {f.sub}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const NotifyToggle = () => {
  const [on, setOn] = React.useState(false);
  return (
    <div
      onClick={() => setOn(v => !v)}
      style={{
        margin: '0 24px',
        padding: '14px 18px',
        borderRadius: 18,
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 16,
        cursor: 'pointer',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14.5, fontWeight: 500,
          color: 'var(--text-primary)', letterSpacing: '-0.005em',
        }}>
          Notify me when Pro launches
        </div>
        <div style={{
          fontSize: 12.5, color: 'var(--text-muted)',
          marginTop: 2, lineHeight: 1.4,
        }}>
          We'll send you one email. No spam.
        </div>
      </div>
      <div style={{
        width: 44, height: 26, borderRadius: 13,
        background: on ? 'linear-gradient(135deg, #818cf8, #a78bfa)' : 'rgba(255,255,255,0.10)',
        border: on ? '1px solid transparent' : '1px solid rgba(255,255,255,0.14)',
        position: 'relative',
        transition: 'background 180ms ease, border-color 180ms ease',
        flexShrink: 0,
      }}>
        <div style={{
          position: 'absolute', top: 2,
          left: on ? 20 : 2,
          width: 20, height: 20, borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
          transition: 'left 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }} />
      </div>
    </div>
  );
};

const StartButton = () => (
  <button style={{
    height: 56, width: '100%',
    border: 'none', borderRadius: 18,
    background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
    color: '#fff',
    fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
    letterSpacing: '0.005em', cursor: 'pointer',
    boxShadow: '0 12px 36px -10px rgba(129,140,248,0.7), 0 2px 6px rgba(0,0,0,0.3)',
  }}>
    Start tracking
  </button>
);

const Done = () => (
  <div data-theme="dark" data-screen-label="06 Done" style={{
    width: 412, height: 892,
    background: 'var(--bg)', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    borderRadius: 44, overflow: 'hidden',
    border: '8px solid #2a2c33',
    boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
    display: 'flex', flexDirection: 'column', position: 'relative',
  }}>
    <StatusBar />
    <Progress />

    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ marginTop: 28 }}>
        <CompletionMark />
      </div>

      <div style={{ padding: '24px 28px 0', textAlign: 'center' }}>
        <h1 style={{
          margin: 0, fontSize: 34, fontWeight: 600, letterSpacing: '-0.03em',
          lineHeight: 1.1, color: 'var(--text-primary)',
        }}>
          You're ready.
        </h1>
        <p style={{
          marginTop: 12, marginBottom: 0,
          fontSize: 15, lineHeight: 1.55,
          color: 'var(--text-muted)',
          maxWidth: 320, marginLeft: 'auto', marginRight: 'auto',
          textWrap: 'pretty',
        }}>
          Skalio will show you your true weight trend from day one.
        </p>
      </div>

      <div style={{ height: 28 }} />

      <ProCard />

      <div style={{ height: 14 }} />

      <NotifyToggle />

      <div style={{ flex: 1, minHeight: 16 }} />

      <div style={{ padding: '0 20px 12px' }}>
        <StartButton />
      </div>
    </div>

    <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 108, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
    </div>
  </div>
);

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <Done />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
