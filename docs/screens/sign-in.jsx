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

const Progress = ({ step = 5, total = 6 }) => (
  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '14px 0 8px' }}>
    {Array.from({ length: total }).map((_, i) => {
      const active = i + 1 === step;
      const past = i + 1 < step;
      return (
        <div key={i} style={{
          width: active ? 22 : 4, height: 4, borderRadius: 2,
          background: active
            ? 'linear-gradient(90deg, #818cf8, #a78bfa)'
            : past ? 'rgba(167,139,250,0.45)' : 'rgba(255,255,255,0.14)',
        }} />
      );
    })}
  </div>
);

// Abstract shield/data illustration — trend line resting inside a soft shield
const SafetyMark = () => (
  <div style={{
    width: 132, height: 132,
    margin: '0 auto',
    position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* Ambient halo */}
    <div style={{
      position: 'absolute', inset: -32,
      background: 'radial-gradient(circle, rgba(167,139,250,0.20) 0%, rgba(129,140,248,0.06) 45%, transparent 70%)',
      filter: 'blur(4px)',
    }} />
    <svg width="132" height="132" viewBox="0 0 132 132" style={{ position: 'relative' }}>
      <defs>
        <linearGradient id="shieldStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="shieldFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {/* Soft shield silhouette */}
      <path
        d="M 66 16 L 108 30 L 108 70 C 108 92 90 110 66 118 C 42 110 24 92 24 70 L 24 30 Z"
        fill="url(#shieldFill)"
        stroke="url(#shieldStroke)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Trend line resting inside */}
      <g transform="translate(36, 56)">
        <path d="M 0 18 L 12 22 L 22 14 L 34 26 L 46 18 L 60 24"
          fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 0 22 C 14 24, 30 22, 60 22"
          fill="none" stroke="url(#shieldStroke)" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="60" cy="22" r="3" fill="#a78bfa" />
      </g>
    </svg>
  </div>
);

const BenefitIcon = ({ kind }) => {
  const c = 'rgba(167,139,250,0.85)';
  const s = { fill: 'none', stroke: c, strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (kind) {
    case 'cloud':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path {...s} d="M7 17.5h10.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.7-1A4 4 0 0 0 7 17.5z" />
          <path {...s} d="M12 14.5v-5M9.5 11.5l2.5-2.5 2.5 2.5" />
        </svg>
      );
    case 'devices':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24">
          <rect {...s} x="3" y="6" width="11" height="8" rx="1.5" />
          <rect {...s} x="15" y="9" width="6" height="11" rx="1.2" />
          <path {...s} d="M6 18h6M9 14v4" />
        </svg>
      );
    case 'export':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path {...s} d="M12 4v11M8 8l4-4 4 4" />
          <path {...s} d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
        </svg>
      );
    default: return null;
  }
};

const BenefitRow = ({ kind, children }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
    <div style={{
      width: 36, height: 36, borderRadius: 10,
      background: 'rgba(167,139,250,0.10)',
      border: '1px solid rgba(167,139,250,0.16)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <BenefitIcon kind={kind} />
    </div>
    <div style={{
      fontSize: 14.5, lineHeight: 1.5,
      color: 'var(--text-secondary)',
      paddingTop: 7,
      textWrap: 'pretty',
    }}>
      {children}
    </div>
  </div>
);

const GoogleLogo = () => (
  <svg width="20" height="20" viewBox="0 0 48 48">
    <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/>
    <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/>
    <path fill="#FBBC05" d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/>
    <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7C13.42 14.62 18.27 10.75 24 10.75z"/>
  </svg>
);

const GoogleButton = () => (
  <button style={{
    height: 56, width: '100%',
    border: 'none', borderRadius: 18,
    background: '#ffffff',
    color: '#1f1f1f',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
    fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600,
    letterSpacing: '0.005em',
    cursor: 'pointer',
    boxShadow: '0 8px 28px -10px rgba(255,255,255,0.18), 0 2px 6px rgba(0,0,0,0.3)',
  }}>
    <GoogleLogo />
    <span>Continue with Google</span>
  </button>
);

const SignIn = () => (
  <div data-theme="dark" data-screen-label="05 Sign in" style={{
    width: 412, height: 892,
    background: 'var(--bg)', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    borderRadius: 44, overflow: 'hidden',
    border: '8px solid #2a2c33',
    boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
    display: 'flex', flexDirection: 'column', position: 'relative',
  }}>
    <StatusBar />
    <Progress step={5} total={6} />

    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Mark */}
      <div style={{ marginTop: 32 }}>
        <SafetyMark />
      </div>

      {/* Headline */}
      <div style={{ padding: '28px 28px 0', textAlign: 'center' }}>
        <h1 style={{
          margin: 0, fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em',
          lineHeight: 1.12, color: 'var(--text-primary)',
        }}>
          Keep your data safe
        </h1>
      </div>

      {/* Benefits */}
      <div style={{
        padding: '32px 28px 0',
        display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <BenefitRow kind="cloud">
          <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Automatic cloud backup</strong>
          {' — never lose your history.'}
        </BenefitRow>
        <BenefitRow kind="devices">
          <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Access from any device</strong>
          {' — phone, tablet, or web.'}
        </BenefitRow>
        <BenefitRow kind="export">
          <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Your data belongs to you</strong>
          {' — export anytime, in any format.'}
        </BenefitRow>
      </div>

      <div style={{ flex: 1 }} />

      {/* CTA + privacy */}
      <div style={{ padding: '0 20px 12px' }}>
        <GoogleButton />
        <p style={{
          marginTop: 14, marginBottom: 4,
          textAlign: 'center',
          fontSize: 12, lineHeight: 1.5,
          color: 'var(--text-muted)',
          padding: '0 8px',
          textWrap: 'pretty',
        }}>
          We only store your email for account recovery. We never sell your data.
        </p>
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
    <SignIn />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
