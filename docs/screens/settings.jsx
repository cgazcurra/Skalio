/* global React */
const { useState } = React;

/* ────────────────────────────────────────────────────────────
   Skalio Settings — Android Material 3, dark theme
   ──────────────────────────────────────────────────────────── */

// ── Status bar (matches Edit Entry) ───────────────────────────
const StatusBar = () => (
  <div style={{
    height: 36, padding: '0 16px 0 20px', display: 'flex', alignItems: 'center',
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

// ── Top app bar: back + Settings title ────────────────────────
const TopBar = () => (
  <div style={{
    height: 64, padding: '0 4px 0 4px',
    display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0,
  }}>
    <button style={{
      width: 48, height: 48, border: 'none', background: 'transparent',
      borderRadius: 24, cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--text-primary)',
    }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
    <div style={{
      fontFamily: 'var(--font-sans)', fontSize: 22, fontWeight: 500,
      color: 'var(--text-primary)', letterSpacing: '-0.01em',
    }}>
      Settings
    </div>
  </div>
);

// ── Section eyebrow (mono uppercase — house style) ────────────
const Eyebrow = ({ children, style }) => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 10.5,
    letterSpacing: '0.22em', textTransform: 'uppercase',
    color: 'var(--text-muted)', fontWeight: 500,
    paddingLeft: 8,
    ...style,
  }}>
    {children}
  </div>
);

// ── Pro badge (subtle, mono) ──────────────────────────────────
const ProBadge = () => (
  <span style={{
    display: 'inline-flex', alignItems: 'center',
    height: 18, padding: '0 6px',
    fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 500,
    letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'var(--accent-text)',
    background: 'var(--accent-tint)',
    border: '1px solid rgba(167,139,250,0.18)',
    borderRadius: 6,
  }}>
    Pro
  </span>
);

// ── Status indicator dot (with subtle ring) ───────────────────
const StatusDot = ({ connected }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 10, height: 10, borderRadius: 5,
    background: connected ? 'var(--success)' : 'var(--text-muted)',
    boxShadow: connected
      ? '0 0 0 3px rgba(109,210,156,0.14)'
      : '0 0 0 3px rgba(107,110,122,0.14)',
    flexShrink: 0,
  }} />
);

// ── Settings row (atomic) ─────────────────────────────────────
const Row = ({
  icon, title, value, valueMono, chevron = true,
  muted = false, danger = false, pro = false,
  trailing, leadingDot,
  isLast = false,
}) => {
  const titleColor = danger ? 'var(--error)' : muted && !value ? 'var(--text-muted)' : 'var(--text-primary)';
  const titleOpacity = danger ? 0.82 : 1;
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: icon ? '40px 1fr auto' : '1fr auto',
      alignItems: 'center', gap: 14,
      padding: '14px 16px',
      borderBottom: isLast ? 'none' : '1px solid var(--divider)',
      cursor: muted && !value ? 'default' : 'pointer',
    }}>
      {icon && (
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: danger ? 'rgba(232,138,114,0.08)' : 'var(--accent-tint)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: danger ? 'var(--error)' : 'var(--accent-text)',
          opacity: danger ? 0.78 : 1,
        }}>
          {icon}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500,
          color: titleColor, opacity: titleOpacity,
          letterSpacing: '-0.005em',
        }}>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {title}
          </span>
          {pro && <ProBadge />}
        </div>
        {value && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: valueMono ? 'var(--font-mono)' : 'var(--font-sans)',
            fontVariantNumeric: 'tabular-nums',
            fontSize: 13, fontWeight: 400,
            color: 'var(--text-muted)',
            letterSpacing: valueMono ? '0' : '0.005em',
          }}>
            {leadingDot && <StatusDot connected={leadingDot === 'connected'} />}
            <span>{value}</span>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {trailing}
        {chevron && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               style={{ color: 'var(--text-muted)' }}>
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </div>
  );
};

// ── Group card (wraps a section's rows) ───────────────────────
const Group = ({ label, children }) => (
  <div style={{ padding: '0 20px' }}>
    <Eyebrow style={{ marginBottom: 10 }}>{label}</Eyebrow>
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      {children}
    </div>
  </div>
);

/* ── Inline SVG icons (24px) ───────────────────────────────── */
const I = {
  target: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6"/>
      <circle cx="12" cy="12" r="1.2" fill="currentColor"/>
    </svg>
  ),
  scale: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M8 5.5V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M9 13l3-4 3 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ruler: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 14.5 14.5 3 21 9.5 9.5 21 3 14.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M6 13l1.5 1.5M9 10l2.5 2.5M12 7l1.5 1.5M15 13l1.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  theme: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" opacity="0.85"/>
    </svg>
  ),
  health: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M9 11h2l1-2 1.5 3 1-1h1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  csv: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6 3.5h8L18.5 8v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M13.5 3.5V8h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M8 14h1.5M11 14h1.5M14 14h1.5M8 17h1.5M11 17h1.5M14 17h1.5"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  export: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 14V3.5M12 3.5l-3.5 3.5M12 3.5l3.5 3.5"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 14v4.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  mail: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  logout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 4.5h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M10 8l-4 4 4 4M6 12h10" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trash: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 12.2a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  coffee: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M7 4.5c0 1 1 1.2 1 2.3M10 4.5c0 1 1 1.2 1 2.3M13 4.5c0 1 1 1.2 1 2.3"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  shield: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3.5l7 2.5v6c0 4.5-3.2 7.7-7 9-3.8-1.3-7-4.5-7-9V6l7-2.5z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M9 12.5l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M12 11v5M12 8v0.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
};

// ── Gesture bar ───────────────────────────────────────────────
const GestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

// ── Phone shell (shared with Edit Entry) ──────────────────────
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

/* ── Overlays ─────────────────────────────────────────────── */

const SheetShell = ({ children }) => (
  <>
    <div style={{
      position: 'absolute', inset: 0, zIndex: 20,
      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
    }} />
    <div style={{
      position: 'absolute', zIndex: 21, left: 0, right: 0, bottom: 0,
      background: '#1c1f29',
      borderTopLeftRadius: 28, borderTopRightRadius: 28,
      border: '1px solid rgba(255,255,255,0.05)',
      borderBottom: 'none',
      boxShadow: '0 -16px 48px -8px rgba(0,0,0,0.55)',
      paddingBottom: 24,
    }}>
      <div style={{
        height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
      </div>
      {children}
    </div>
  </>
);

const SheetTitle = ({ children }) => (
  <div style={{
    padding: '4px 24px 14px',
    fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 500,
    color: 'var(--text-primary)', letterSpacing: '-0.005em',
  }}>
    {children}
  </div>
);

const RadioRow = ({ label, sub, selected, isLast }) => (
  <div style={{
    display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 12,
    padding: '14px 24px',
    borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.05)',
    cursor: 'pointer',
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500,
        color: 'var(--text-primary)',
      }}>
        {label}
      </div>
      {sub && (
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 13,
          color: 'var(--text-muted)',
        }}>
          {sub}
        </div>
      )}
    </div>
    <div style={{
      width: 22, height: 22, borderRadius: 11,
      border: `1.5px solid ${selected ? 'transparent' : 'rgba(255,255,255,0.16)'}`,
      background: selected ? 'linear-gradient(135deg, #818cf8, #a78bfa)' : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {selected && (
        <svg width="12" height="12" viewBox="0 0 12 12">
          <path d="M2.5 6.2 L5 8.5 L9.5 3.5" fill="none" stroke="#fff" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  </div>
);

const GoalSheet = () => (
  <SheetShell>
    <SheetTitle>Goal</SheetTitle>
    <RadioRow label="Lose weight" sub="Trend downward, gradually" selected />
    <RadioRow label="Maintain" sub="Stay where you are" />
    <RadioRow label="Gain weight" sub="Trend upward, gradually" isLast />
  </SheetShell>
);

const ThemeSheet = () => (
  <SheetShell>
    <SheetTitle>App theme</SheetTitle>
    <RadioRow label="Light" />
    <RadioRow label="Dark" />
    <RadioRow label="System default" sub="Follow your device" selected isLast />
  </SheetShell>
);

const LogoutDialog = () => (
  <>
    <div style={{
      position: 'absolute', inset: 0, zIndex: 20,
      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
    }} />
    <div style={{
      position: 'absolute', zIndex: 21,
      left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
      width: 320, padding: '24px 24px 16px',
      background: '#1c1f29',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: 28,
      boxShadow: '0 24px 64px -16px rgba(0,0,0,0.7)',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 22,
        background: 'var(--accent-tint)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--accent-text)', marginBottom: 16,
      }}>
        {I.logout}
      </div>
      <div style={{
        fontSize: 20, fontWeight: 500, color: 'var(--text-primary)',
        letterSpacing: '-0.01em', marginBottom: 10,
      }}>
        Log out of Skalio?
      </div>
      <div style={{
        fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5,
      }}>
        Your local data stays on this device. You can sign back in anytime
        with <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>user@gmail.com</span>.
      </div>
      <div style={{
        marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 4,
      }}>
        <button style={{
          height: 40, padding: '0 14px', border: 'none', background: 'transparent',
          cursor: 'pointer', borderRadius: 20,
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          color: 'var(--text-secondary)',
        }}>
          Cancel
        </button>
        <button style={{
          height: 40, padding: '0 14px', border: 'none', background: 'transparent',
          cursor: 'pointer', borderRadius: 20,
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          color: 'var(--accent-text)',
        }}>
          Log out
        </button>
      </div>
    </div>
  </>
);

/* ────────────────────────────────────────────────────────────
   The Settings screen
   ──────────────────────────────────────────────────────────── */
const Settings = ({ overlay, healthState = 'connected', label = 'Settings' }) => {
  const healthConnected = healthState === 'connected';
  return (
    <Phone label={label}>
      <StatusBar />
      <TopBar />

      <div style={{
        flex: 1, overflow: 'auto', paddingTop: 4, paddingBottom: 20,
        display: 'flex', flexDirection: 'column', gap: 24,
      }}>

        <Group label="Profile">
          <Row icon={I.target} title="Goal" value="Lose weight" />
          <Row icon={I.scale}  title="Target weight" value="75 kg" valueMono />
          <Row icon={I.ruler}  title="Unit system" value="Metric (kg)" />
          <Row icon={I.theme}  title="App theme" value="System default" isLast />
        </Group>

        <Group label="Data">
          <Row
            icon={I.health}
            title="Health Connect"
            value={healthConnected ? 'Connected' : 'Not connected'}
            leadingDot={healthConnected ? 'connected' : 'disconnected'}
          />
          <Row icon={I.csv}    title="Import CSV" pro />
          <Row icon={I.export} title="Export data" pro isLast />
        </Group>

        <Group label="Account">
          <Row
            icon={I.mail}
            title="Account email"
            value="user@gmail.com"
            valueMono
            chevron={false}
            muted
          />
          <Row icon={I.logout} title="Log out" />
          <Row icon={I.trash}  title="Delete account" danger isLast />
        </Group>

        <Group label="Support">
          <Row icon={I.coffee} title="Support Skalio" value="Buy me a coffee" />
          <Row icon={I.shield} title="Privacy policy" />
          <Row
            icon={I.info}
            title="Version"
            value="1.0.0"
            valueMono
            chevron={false}
            muted
            isLast
          />
        </Group>

        <div style={{ height: 4 }} />
      </div>

      {overlay === 'goal'   && <GoalSheet />}
      {overlay === 'theme'  && <ThemeSheet />}
      {overlay === 'logout' && <LogoutDialog />}

      <GestureBar />
    </Phone>
  );
};

Object.assign(window, { Settings });
