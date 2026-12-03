/* global React */
const { useState } = React;

/* ────────────────────────────────────────────────────────────
   Skalio · Data management — Android Material 3, dark theme
   Accessed from Settings → Data
   ──────────────────────────────────────────────────────────── */

// ── Status bar ────────────────────────────────────────────────
const DStatusBar = () => (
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

// ── Top app bar: back + Data title ────────────────────────────
const DTopBar = () => (
  <div style={{
    height: 64, padding: '0 4px',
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
      Data
    </div>
  </div>
);

// ── Eyebrow (mono uppercase) ─────────────────────────────────
const DEyebrow = ({ children, style }) => (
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

// ── Pro badge ────────────────────────────────────────────────
const DProBadge = () => (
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

// ── Status dot ───────────────────────────────────────────────
const DStatusDot = ({ connected }) => (
  <span style={{
    display: 'inline-block',
    width: 9, height: 9, borderRadius: 5,
    background: connected ? 'var(--success)' : 'var(--text-muted)',
    boxShadow: connected
      ? '0 0 0 3px rgba(109,210,156,0.14)'
      : '0 0 0 3px rgba(107,110,122,0.12)',
    flexShrink: 0,
  }} />
);

// ── Section card ─────────────────────────────────────────────
const Card = ({ children, dim = false }) => (
  <div style={{
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    overflow: 'hidden',
    opacity: dim ? 0.7 : 1,
  }}>
    {children}
  </div>
);

const Section = ({ label, children }) => (
  <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
    <DEyebrow>{label}</DEyebrow>
    {children}
  </div>
);

// ── Original "health data" mark (NOT Google's logo) ──────────
// A simple, recognizable rounded-square emblem with a pulse glyph.
const HealthDataMark = () => (
  <div style={{
    width: 36, height: 36, borderRadius: 10,
    background: 'linear-gradient(135deg, #2d8f6a 0%, #1f6f54 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
    flexShrink: 0,
  }}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 13h4l2-5 3 8 2-4 2 2h5"
        stroke="#e8fff3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const CsvMark = () => (
  <div style={{
    width: 36, height: 36, borderRadius: 10,
    background: 'var(--accent-tint)',
    border: '1px solid rgba(167,139,250,0.18)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--accent-text)', flexShrink: 0,
  }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 3.5h8L18.5 8v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M13.5 3.5V8h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 16.5h2M11 16.5h2M14.5 16.5h2"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  </div>
);

const ExportMark = () => (
  <div style={{
    width: 36, height: 36, borderRadius: 10,
    background: 'rgba(107,110,122,0.12)',
    border: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--text-muted)', flexShrink: 0,
  }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 14V3.5M12 3.5l-3.5 3.5M12 3.5l3.5 3.5"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 14v4.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  </div>
);

// ── Buttons (Material 3) ─────────────────────────────────────
const FilledButton = ({ children, danger = false, disabled = false }) => (
  <button disabled={disabled} style={{
    height: 44, padding: '0 20px',
    border: 'none', cursor: disabled ? 'default' : 'pointer',
    borderRadius: 22,
    background: disabled
      ? 'rgba(107,110,122,0.18)'
      : danger
        ? 'rgba(232,138,114,0.14)'
        : 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
    color: disabled
      ? 'var(--text-muted)'
      : danger ? 'var(--error)' : '#fff',
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
    letterSpacing: '0.01em',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  }}>
    {children}
  </button>
);

const OutlinedButton = ({ children, disabled = false }) => (
  <button disabled={disabled} style={{
    height: 44, padding: '0 18px',
    background: 'transparent',
    border: `1px solid ${disabled ? 'var(--divider)' : 'rgba(255,255,255,0.14)'}`,
    cursor: disabled ? 'default' : 'pointer',
    borderRadius: 22,
    color: disabled ? 'var(--text-muted)' : 'var(--text-primary)',
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
    letterSpacing: '0.01em',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  }}>
    {children}
  </button>
);

// ── Health Connect section ───────────────────────────────────
const HealthConnectSection = ({ connected }) => (
  <Section label="Health Connect">
    <Card>
      {/* Header row: mark + name */}
      <div style={{
        padding: '16px 16px 12px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <HealthDataMark />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
            color: 'var(--text-primary)', letterSpacing: '-0.005em',
          }}>
            Health Connect
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12.5,
            color: 'var(--text-muted)',
          }}>
            System health-data hub on your device
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--divider)' }} />

      {/* Status row */}
      <div style={{
        padding: '14px 16px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <DStatusDot connected={connected} />
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
          color: 'var(--text-primary)',
        }}>
          {connected ? 'Connected' : 'Not connected'}
        </div>
        {connected && (
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-muted)',
          }}>
            — reading weight data
          </div>
        )}
      </div>

      {/* What we read */}
      <div style={{
        padding: '0 16px 14px',
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 10,
          letterSpacing: '0.18em', textTransform: 'uppercase',
          color: 'var(--text-muted)', fontWeight: 500,
        }}>
          What Skalio reads
        </div>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 13,
          color: 'var(--text-secondary)', lineHeight: 1.5,
        }}>
          Weight measurements only. Nothing else.
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--divider)' }} />

      {/* Action */}
      <div style={{ padding: '16px' }}>
        {connected ? (
          <OutlinedButton>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M10 4.5h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-6"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M7 8l-4 4 4 4M3 12h11" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Disconnect
          </OutlinedButton>
        ) : (
          <FilledButton>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Connect Health Connect
          </FilledButton>
        )}
      </div>
    </Card>

    {/* Brief explanation, outside card — house style */}
    <div style={{
      padding: '2px 14px 0',
      fontFamily: 'var(--font-sans)', fontSize: 12.5,
      color: 'var(--text-muted)', lineHeight: 1.55,
    }}>
      Weight logged in other apps will automatically appear in Skalio.
    </div>
  </Section>
);

// ── Import section ───────────────────────────────────────────
const ImportSection = ({ hasLastImport }) => (
  <Section label="Import">
    <Card>
      <div style={{
        padding: '16px 16px 12px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <CsvMark />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
            color: 'var(--text-primary)', letterSpacing: '-0.005em',
          }}>
            Import from CSV
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12.5,
            color: 'var(--text-muted)', lineHeight: 1.45,
          }}>
            Import your history from Libra, WeightFit, or any app that exports CSV.
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--divider)', margin: '4px 0 0' }} />

      {/* Format chip */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 10px',
          background: 'var(--surface-high)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          fontFamily: 'var(--font-mono)', fontSize: 11.5,
          color: 'var(--text-secondary)',
        }}>
          <span style={{ color: 'var(--text-muted)' }}>format</span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span>date, weight</span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span>kg or lbs</span>
        </div>
        <div style={{
          marginTop: 8,
          fontFamily: 'var(--font-sans)', fontSize: 12.5,
          color: 'var(--text-muted)', lineHeight: 1.5,
        }}>
          One entry per row. ISO date preferred.
        </div>
      </div>

      {/* Last import — only if present */}
      {hasLastImport && (
        <div style={{
          margin: '14px 16px 0',
          padding: '10px 12px',
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'rgba(109,210,156,0.06)',
          border: '1px solid rgba(109,210,156,0.18)',
          borderRadius: 10,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--success)' }}>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-secondary)', flex: 1,
          }}>
            Last import
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 12,
            color: 'var(--text-primary)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            47 entries · 3 May 2026
          </div>
        </div>
      )}

      {/* Action */}
      <div style={{ padding: '16px' }}>
        <OutlinedButton>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 3.5v11M12 14.5l-3.5-3.5M12 14.5l3.5-3.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5 14.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4.5"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          Import CSV file
        </OutlinedButton>
      </div>
    </Card>
  </Section>
);

// ── Export (pro-locked) section ──────────────────────────────
const ExportSection = () => (
  <Section label="Export">
    <Card dim>
      <div style={{
        padding: '16px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <ExportMark />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1, minWidth: 0 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
            color: 'var(--text-muted)', letterSpacing: '-0.005em',
          }}>
            Export data
            <DProBadge />
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12.5,
            color: 'var(--text-muted)', lineHeight: 1.45,
          }}>
            Export your full history as CSV.
          </div>
        </div>
        {/* Lock glyph */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--text-muted)' }}>
          <rect x="5" y="10.5" width="14" height="9.5" rx="2" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6"/>
        </svg>
      </div>
    </Card>

    {/* Upgrade nudge — text link */}
    <div style={{
      padding: '2px 14px 0',
      display: 'flex', alignItems: 'center', gap: 6,
      fontFamily: 'var(--font-sans)', fontSize: 12.5,
      color: 'var(--accent-text)', fontWeight: 500,
    }}>
      Upgrade to Pro to export
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  </Section>
);

// ── Gesture bar ──────────────────────────────────────────────
const DGestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

// ── Phone shell ──────────────────────────────────────────────
const DPhone = ({ label, children }) => (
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

/* ── Overlays: file picker + import progress + success ───── */

const SheetWrap = ({ children, height }) => (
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
      minHeight: height,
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

// File preview sheet — shown after picking a CSV
const FilePreviewSheet = () => (
  <SheetWrap>
    <div style={{
      padding: '4px 24px 8px',
      fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 500,
      color: 'var(--text-primary)', letterSpacing: '-0.005em',
    }}>
      Import preview
    </div>
    <div style={{
      padding: '0 24px 16px',
      fontFamily: 'var(--font-sans)', fontSize: 13,
      color: 'var(--text-muted)',
    }}>
      Review before adding to your history.
    </div>

    {/* File chip */}
    <div style={{ padding: '0 20px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 14px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'var(--accent-tint)',
          border: '1px solid rgba(167,139,250,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent-text)',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 3.5h8L18.5 8v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z"
              stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
            <path d="M13.5 3.5V8h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 13,
            color: 'var(--text-primary)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            libra-export-2026.csv
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--text-muted)',
          }}>
            12.4 kB · 213 rows
          </div>
        </div>
      </div>
    </div>

    {/* Parse summary */}
    <div style={{ padding: '14px 20px 0' }}>
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-secondary)',
          }}>
            Rows parsed
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 13,
            color: 'var(--text-primary)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            213
          </div>
        </div>
        <div style={{
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-secondary)',
          }}>
            New entries
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 13,
            color: 'var(--success)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            +198
          </div>
        </div>
        <div style={{
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-secondary)',
          }}>
            Duplicates (skipped)
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 13,
            color: 'var(--text-muted)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            15
          </div>
        </div>
        <div style={{
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            color: 'var(--text-secondary)',
          }}>
            Date range
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 12.5,
            color: 'var(--text-primary)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            2 Jan 2024 → 2 May 2026
          </div>
        </div>
      </div>
    </div>

    {/* Unit hint */}
    <div style={{
      padding: '12px 20px 0',
      fontFamily: 'var(--font-sans)', fontSize: 12,
      color: 'var(--text-muted)', lineHeight: 1.5,
    }}>
      Detected units: <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>kg</span>. Skalio will keep these as-is.
    </div>

    {/* Actions */}
    <div style={{
      padding: '18px 20px 4px',
      display: 'flex', gap: 8, justifyContent: 'flex-end',
    }}>
      <button style={{
        height: 44, padding: '0 18px', border: 'none', background: 'transparent',
        borderRadius: 22, cursor: 'pointer',
        fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
        color: 'var(--text-secondary)',
      }}>
        Cancel
      </button>
      <FilledButton>Import 198 entries</FilledButton>
    </div>
  </SheetWrap>
);

// Progress sheet — actively importing
const ImportingSheet = () => (
  <SheetWrap>
    <div style={{
      padding: '4px 24px 22px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
    }}>
      {/* Spinner */}
      <div style={{
        width: 56, height: 56, borderRadius: 28,
        border: '3px solid rgba(255,255,255,0.08)',
        borderTopColor: 'var(--accent-text)',
        animation: 'skalio-spin 1s linear infinite',
      }} />
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 500,
        color: 'var(--text-primary)', letterSpacing: '-0.005em',
      }}>
        Importing…
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 12.5,
        color: 'var(--text-muted)',
      }}>
        142 / 198 entries
      </div>

      {/* Progress bar */}
      <div style={{
        width: '100%', height: 4, borderRadius: 2,
        background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}>
        <div style={{
          width: '72%', height: '100%',
          background: 'linear-gradient(90deg, #818cf8, #a78bfa)',
          borderRadius: 2,
        }} />
      </div>
    </div>
    <style>{`@keyframes skalio-spin { to { transform: rotate(360deg); } }`}</style>
  </SheetWrap>
);

// Success snackbar
const SuccessSnackbar = () => (
  <div style={{
    position: 'absolute', zIndex: 25, left: 16, right: 16, bottom: 36,
    padding: '12px 16px',
    display: 'flex', alignItems: 'center', gap: 12,
    background: '#22252f',
    border: '1px solid rgba(109,210,156,0.22)',
    borderRadius: 12,
    boxShadow: '0 18px 36px -16px rgba(0,0,0,0.6)',
  }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--success)' }}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
    }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
        Import complete
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
        198 new entries added · 15 duplicates skipped
      </div>
    </div>
    <button style={{
      height: 32, padding: '0 12px', border: 'none', background: 'transparent',
      borderRadius: 16, cursor: 'pointer',
      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
      color: 'var(--accent-text)',
    }}>
      View
    </button>
  </div>
);

/* ────────────────────────────────────────────────────────────
   The Data screen
   ──────────────────────────────────────────────────────────── */
const DataScreen = ({
  overlay,
  healthState = 'connected',
  hasLastImport = true,
  showSnackbar = false,
  label = 'Data',
}) => {
  const healthConnected = healthState === 'connected';
  return (
    <DPhone label={label}>
      <DStatusBar />
      <DTopBar />

      <div style={{
        flex: 1, overflow: 'auto', paddingTop: 4, paddingBottom: 28,
        display: 'flex', flexDirection: 'column', gap: 22,
      }}>
        <HealthConnectSection connected={healthConnected} />
        <ImportSection hasLastImport={hasLastImport} />
        <ExportSection />

        {/* Trailing footnote — house style */}
        <div style={{
          padding: '4px 28px 0',
          fontFamily: 'var(--font-mono)', fontSize: 10.5,
          letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'var(--text-muted)', textAlign: 'center',
        }}>
          your data · your device
        </div>
      </div>

      {overlay === 'preview'   && <FilePreviewSheet />}
      {overlay === 'importing' && <ImportingSheet />}
      {showSnackbar            && <SuccessSnackbar />}

      <DGestureBar />
    </DPhone>
  );
};

Object.assign(window, { DataScreen });
