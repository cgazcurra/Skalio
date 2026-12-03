/* global React */
const { useState } = React;

/* ────────────────────────────────────────────────────────────
   Skalio Account — Android Material 3, dark theme
   Accessed from Settings → Account
   ──────────────────────────────────────────────────────────── */

// ── Status bar ────────────────────────────────────────────────
const AcctStatusBar = () => (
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

// ── Top app bar: back + Account title ─────────────────────────
const AcctTopBar = () => (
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
      Account
    </div>
  </div>
);

// ── Section eyebrow (mono uppercase) ──────────────────────────
const AcctEyebrow = ({ children, tone = 'muted', style }) => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 10.5,
    letterSpacing: '0.22em', textTransform: 'uppercase',
    color: tone === 'danger' ? 'var(--error)' : 'var(--text-muted)',
    fontWeight: 500, opacity: tone === 'danger' ? 0.78 : 1,
    paddingLeft: 8,
    ...style,
  }}>
    {children}
  </div>
);

/* ── Icons (24px stroke) ──────────────────────────────────── */
const Icons = {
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
  warning: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 3.5 21 19.5H3L12 3.5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
      <path d="M12 10v4.5M12 17v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  externalLink: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M14 4.5h5.5V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M19 5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M19 14.5V18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  check: (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// ── Generic group wrapper (matches Settings) ──────────────────
const AcctGroup = ({ label, labelTone = 'muted', danger = false, children, style }) => (
  <div style={{ padding: '0 20px', ...style }}>
    {label && <AcctEyebrow tone={labelTone} style={{ marginBottom: 10 }}>{label}</AcctEyebrow>}
    <div style={{
      background: danger ? 'rgba(232,138,114,0.04)' : 'var(--surface)',
      border: danger
        ? '1px solid rgba(232,138,114,0.20)'
        : '1px solid var(--border)',
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      {children}
    </div>
  </div>
);

// ── Standard list row ─────────────────────────────────────────
const AcctRow = ({ icon, title, subtitle, danger = false, chevron = true, isLast = false }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '40px 1fr auto',
    alignItems: 'center', gap: 14,
    padding: '14px 16px',
    borderBottom: isLast ? 'none' : `1px solid ${danger ? 'rgba(232,138,114,0.12)' : 'var(--divider)'}`,
    cursor: 'pointer',
  }}>
    <div style={{
      width: 40, height: 40, borderRadius: 12,
      background: danger ? 'rgba(232,138,114,0.10)' : 'var(--accent-tint)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: danger ? 'var(--error)' : 'var(--accent-text)',
      opacity: danger ? 0.88 : 1,
    }}>
      {icon}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500,
        color: danger ? 'var(--error)' : 'var(--text-primary)',
        letterSpacing: '-0.005em',
        opacity: danger ? 0.92 : 1,
      }}>
        {title}
      </div>
      {subtitle && (
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 13,
          color: 'var(--text-muted)',
        }}>
          {subtitle}
        </div>
      )}
    </div>
    {chevron && (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
           style={{ color: danger ? 'rgba(232,138,114,0.55)' : 'var(--text-muted)' }}>
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )}
  </div>
);

// ── Identity card (avatar + name + email + signed-in label) ───
const IdentityCard = ({ initials = 'AM', name = 'Alex Morgan', email = 'alex.morgan@gmail.com' }) => (
  <div style={{ padding: '0 20px' }}>
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 20,
      padding: '22px 20px 18px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 14,
    }}>
      {/* Avatar — gradient ring + initials placeholder for Google photo */}
      <div style={{
        width: 84, height: 84, borderRadius: '50%',
        padding: 2.5,
        background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 8px 24px -8px rgba(129,140,248,0.4)',
      }}>
        <div style={{
          width: '100%', height: '100%', borderRadius: '50%',
          background: 'linear-gradient(160deg, #3a3f52 0%, #232631 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-sans)', fontSize: 28, fontWeight: 500,
          color: 'var(--text-primary)', letterSpacing: '-0.01em',
        }}>
          {initials}
        </div>
      </div>

      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      }}>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 19, fontWeight: 500,
          color: 'var(--text-primary)', letterSpacing: '-0.01em',
        }}>
          {name}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 13,
          color: 'var(--text-secondary)',
        }}>
          {email}
        </div>
      </div>

      <div style={{
        marginTop: 4,
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 12px',
        background: 'var(--surface-high)',
        border: '1px solid var(--border)',
        borderRadius: 999,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: 3,
          background: 'var(--success)',
          boxShadow: '0 0 0 3px rgba(109,210,156,0.14)',
        }} />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 10.5,
          letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'var(--text-muted)', fontWeight: 500,
        }}>
          Signed in with Google
        </span>
      </div>
    </div>
  </div>
);

// ── Gesture bar ───────────────────────────────────────────────
const AcctGestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

// ── Phone shell ───────────────────────────────────────────────
const AcctPhone = ({ label, children }) => (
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

/* ── Delete-account bottom sheet (M3 modal) ───────────────── */
const DeleteSheet = () => (
  <>
    {/* Scrim */}
    <div style={{
      position: 'absolute', inset: 0, zIndex: 20,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(2px)',
    }} />
    {/* Sheet */}
    <div style={{
      position: 'absolute', zIndex: 21, left: 0, right: 0, bottom: 0,
      background: '#1c1f29',
      borderTopLeftRadius: 28, borderTopRightRadius: 28,
      border: '1px solid rgba(255,255,255,0.05)',
      borderBottom: 'none',
      boxShadow: '0 -16px 48px -8px rgba(0,0,0,0.55)',
      paddingBottom: 28,
    }}>
      {/* Drag handle */}
      <div style={{
        height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
      </div>

      {/* Warning icon */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 28,
          background: 'rgba(232,138,114,0.12)',
          border: '1px solid rgba(232,138,114,0.22)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--error)',
        }}>
          {Icons.warning}
        </div>
      </div>

      {/* Title */}
      <div style={{
        padding: '18px 28px 8px',
        fontFamily: 'var(--font-sans)', fontSize: 22, fontWeight: 500,
        color: 'var(--text-primary)', letterSpacing: '-0.015em',
        textAlign: 'center',
      }}>
        Are you sure?
      </div>

      {/* Body copy */}
      <div style={{
        padding: '0 28px',
        fontFamily: 'var(--font-sans)', fontSize: 14.5,
        color: 'var(--text-secondary)', lineHeight: 1.55,
        textAlign: 'center',
      }}>
        This permanently deletes your account and all weight history.{' '}
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
          This cannot be undone.
        </span>
      </div>

      {/* Export reminder — quiet info row */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px',
          background: 'rgba(165,172,255,0.06)',
          border: '1px solid rgba(165,172,255,0.16)',
          borderRadius: 14,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'rgba(165,172,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--accent-text)', flexShrink: 0,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 14V3.5M12 3.5l-3.5 3.5M12 3.5l3.5 3.5"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 14v4.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 500,
              color: 'var(--text-primary)', marginBottom: 1,
            }}>
              Export your data first
            </div>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 12,
              color: 'var(--text-muted)',
            }}>
              Download a CSV of your weight history
            </div>
          </div>
          <div style={{ color: 'var(--accent-text)', display: 'flex', flexShrink: 0 }}>
            {Icons.externalLink}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{
        padding: '22px 24px 0',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        <button style={{
          height: 52, border: 'none', cursor: 'pointer',
          borderRadius: 26, padding: '0 20px',
          background: 'var(--error)',
          color: '#1a0f0b',
          fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600,
          letterSpacing: '-0.005em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: '0 8px 20px -8px rgba(232,138,114,0.4)',
        }}>
          Delete permanently
        </button>
        <button style={{
          height: 52, cursor: 'pointer',
          borderRadius: 26, padding: '0 20px',
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.10)',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
          letterSpacing: '-0.005em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          Cancel
        </button>
      </div>
    </div>
  </>
);

/* ── Pressed-state of Delete row (subtle ripple) ─────────── */
const PressedHint = () => null; // reserved

/* ────────────────────────────────────────────────────────────
   Account screen
   ──────────────────────────────────────────────────────────── */
const Account = ({ overlay, label = 'Account' }) => (
  <AcctPhone label={label}>
    <AcctStatusBar />
    <AcctTopBar />

    <div style={{
      flex: 1, overflow: 'auto', paddingTop: 8, paddingBottom: 20,
      display: 'flex', flexDirection: 'column', gap: 24,
    }}>

      <IdentityCard />

      <AcctGroup label="Session">
        <AcctRow icon={Icons.logout} title="Log out" isLast />
      </AcctGroup>

      <AcctGroup label="Danger zone" labelTone="danger" danger>
        <AcctRow icon={Icons.trash} title="Delete account" danger isLast />
      </AcctGroup>

      {/* Footnote */}
      <div style={{
        padding: '4px 28px 0',
        fontFamily: 'var(--font-sans)', fontSize: 12.5,
        color: 'var(--text-muted)', lineHeight: 1.5,
        textAlign: 'center',
      }}>
        Deleting your account removes all data from Skalio's servers.
        Local device data is also wiped on next launch.
      </div>

      <div style={{ height: 4 }} />
    </div>

    {overlay === 'delete' && <DeleteSheet />}

    <AcctGestureBar />
  </AcctPhone>
);

Object.assign(window, { Account });
