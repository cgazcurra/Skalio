/* global React */
const { useState, useMemo, useRef, useEffect } = React;

/* ────────────────────────────────────────────────────────────
   Skalio Logbook — Android Material 3, dark theme
   ──────────────────────────────────────────────────────────── */

// ── Status bar (Android M3, dark) ─────────────────────────────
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

// ── Top app bar (M3 small) ────────────────────────────────────
const TopBar = ({ count }) => (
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
      flex: 1, marginLeft: 4, display: 'flex', alignItems: 'baseline', gap: 10,
    }}>
      <span style={{
        fontSize: 22, fontWeight: 500,
        color: 'var(--text-primary)', lineHeight: '28px',
      }}>
        Logbook
      </span>
      {count != null && (
        <span style={{
          fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
          fontSize: 12.5, color: 'var(--text-muted)',
          letterSpacing: '0.02em',
        }}>
          {count} {count === 1 ? 'entry' : 'entries'}
        </span>
      )}
    </div>
    {/* Search */}
    <button style={{
      width: 48, height: 48, border: 'none', background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', borderRadius: 24,
      color: 'var(--text-secondary)',
    }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    </button>
    {/* Overflow */}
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

// ── Data ──────────────────────────────────────────────────────
const TODAY = new Date(2026, 4, 12); // May 12, 2026
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const generateEntries = (n = 47) => {
  // Skip some days to feel real (people miss the scale)
  const out = [];
  let trend = 87.6;
  let scale = 87.4;
  let skips = new Set([3, 9, 14, 22, 28, 33, 41]); // missed-day offsets
  let offset = 0;
  let dayCursor = 0;
  while (out.length < n) {
    if (!skips.has(dayCursor)) {
      const d = new Date(TODAY);
      d.setDate(TODAY.getDate() - offset);
      // wiggle
      const noise =
        Math.sin(offset * 0.7) * 0.45 +
        Math.cos(offset * 1.3) * 0.30 +
        Math.sin(offset * 0.31) * 0.18;
      const dayScale = +(scale + noise).toFixed(1);
      const dayTrend = +trend.toFixed(1);
      out.push({
        date: d,
        scale: dayScale,
        trend: dayTrend,
      });
      offset += 1;
    } else {
      offset += 1;
    }
    dayCursor += 1;
    // Reverse drift backwards in time (older = heavier)
    trend += 0.045;
    scale += 0.045;
  }
  // Most recent first
  return out;
};

const groupByMonth = (entries) => {
  const groups = [];
  let cur = null;
  entries.forEach(e => {
    const key = `${e.date.getFullYear()}-${e.date.getMonth()}`;
    if (!cur || cur.key !== key) {
      cur = {
        key,
        label: `${MONTHS_FULL[e.date.getMonth()]} ${e.date.getFullYear()}`,
        rows: [],
      };
      groups.push(cur);
    }
    cur.rows.push(e);
  });
  return groups;
};

const fmtDate = (d) => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;

// ── Row ───────────────────────────────────────────────────────
const TrendArrow = ({ dir }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
    {dir === 'down' ? (
      <path d="M5 1.5v6.2M2.5 5.2L5 7.7l2.5-2.5"
        stroke="currentColor" strokeWidth="1.4" fill="none"
        strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M5 8.5V2.3M2.5 4.8L5 2.3l2.5 2.5"
        stroke="currentColor" strokeWidth="1.4" fill="none"
        strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

const Row = ({ entry, prevTrend, swiped = false, pressed = false, onSwipe, onPress }) => {
  const dir = prevTrend != null
    ? (entry.trend < prevTrend ? 'down' : entry.trend > prevTrend ? 'up' : 'flat')
    : 'down';

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Reveal layer: Delete action */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', justifyContent: 'flex-end', alignItems: 'stretch',
        background: 'var(--error)',
      }}>
        <div style={{
          width: 96, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 4,
          color: '#fff',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 12.2a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7"
              stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.02em' }}>Delete</span>
        </div>
      </div>

      {/* Foreground row */}
      <button
        onClick={onPress}
        onContextMenu={(e) => { e.preventDefault(); onPress?.(); }}
        style={{
          all: 'unset', boxSizing: 'border-box',
          position: 'relative', display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center', gap: 16,
          width: '100%', padding: '14px 20px',
          background: pressed ? 'var(--surface-high)' : 'var(--bg)',
          transform: `translateX(${swiped ? -96 : 0}px)`,
          transition: 'transform 220ms cubic-bezier(.2,.7,.3,1), background 140ms ease',
          cursor: 'pointer',
        }}
      >
        {/* Date */}
        <div style={{
          fontSize: 14, fontWeight: 500, color: 'var(--text-primary)',
          letterSpacing: '-0.005em',
        }}>
          {fmtDate(entry.date)}
        </div>

        {/* Scale weight — primary */}
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 3,
          justifySelf: 'center',
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
            fontSize: 17, fontWeight: 500, color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}>
            {entry.scale.toFixed(1)}
          </span>
          <span style={{
            fontSize: 11, color: 'var(--text-muted)', fontWeight: 500,
          }}>
            kg
          </span>
        </div>

        {/* Trend */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
          gap: 2, justifySelf: 'end',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            color: dir === 'down' ? 'var(--success)' : dir === 'up' ? 'var(--error)' : 'var(--text-secondary)',
          }}>
            <TrendArrow dir={dir} />
            <span style={{
              fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
              fontSize: 14, fontWeight: 500, letterSpacing: '-0.005em',
            }}>
              {entry.trend.toFixed(1)}
            </span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>kg</span>
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 9,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 500,
          }}>
            trend
          </div>
        </div>
      </button>
    </div>
  );
};

// ── Month header ──────────────────────────────────────────────
const MonthHeader = ({ label, count, avg }) => (
  <div style={{
    position: 'sticky', top: 0, zIndex: 2,
    background: 'var(--bg)',
    padding: '18px 20px 10px',
    borderBottom: '1px solid var(--divider)',
    display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    backdropFilter: 'blur(8px)',
  }}>
    <div style={{
      fontFamily: 'var(--font-mono)', fontSize: 11,
      letterSpacing: '0.18em', textTransform: 'uppercase',
      color: 'var(--text-secondary)', fontWeight: 500,
    }}>
      {label}
    </div>
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 10,
      color: 'var(--text-muted)', fontSize: 11,
    }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}>
        {count}
      </span>
      <span style={{ width: 1, height: 9, background: 'var(--border)' }} />
      <span style={{
        fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
        letterSpacing: '0.04em',
      }}>
        avg {avg.toFixed(1)} kg
      </span>
    </div>
  </div>
);

// ── Long-press popover (Material 3 menu) ──────────────────────
const LongPressMenu = ({ onClose, anchorRect }) => {
  // We anchor visually near the pressed row's right side
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 10,
        background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(2px)',
      }} />
      <div style={{
        position: 'absolute', zIndex: 11,
        top: anchorRect.top + 8,
        right: 20,
        minWidth: 188, padding: 6,
        background: '#1f2230',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        boxShadow: '0 18px 48px -8px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.02) inset',
      }}>
        {[
          { id: 'edit', label: 'Edit entry', icon: (
              <path d="M4 16.5V20h3.5L18 9.5 14.5 6 4 16.5zM15.7 4.8l3.5 3.5"
                stroke="currentColor" strokeWidth="1.6" fill="none"
                strokeLinecap="round" strokeLinejoin="round" />
            ),
            danger: false,
          },
          { id: 'note', label: 'Add note', icon: (
              <path d="M5 4h11l3 3v13H5V4zM8 11h8M8 15h5"
                stroke="currentColor" strokeWidth="1.6" fill="none"
                strokeLinecap="round" strokeLinejoin="round" />
            ),
            danger: false,
          },
          { id: 'delete', label: 'Delete entry', icon: (
              <path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 12.2a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7"
                stroke="currentColor" strokeWidth="1.6" fill="none"
                strokeLinecap="round" strokeLinejoin="round" />
            ),
            danger: true,
          },
        ].map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '11px 12px', borderRadius: 10, cursor: 'pointer',
            color: item.danger ? 'var(--error)' : 'var(--text-primary)',
            fontSize: 14, fontWeight: 500,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24">{item.icon}</svg>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </>
  );
};

// ── List ──────────────────────────────────────────────────────
const List = ({ entries, swipedId = null, pressedId = null, onSwipe = () => {}, onPress = () => {} }) => {
  const groups = useMemo(() => groupByMonth(entries), [entries]);
  return (
    <div style={{ position: 'relative' }}>
      {groups.map(g => {
        const avg = g.rows.reduce((s, r) => s + r.trend, 0) / g.rows.length;
        return (
          <div key={g.key}>
            <MonthHeader label={g.label} count={g.rows.length} avg={avg} />
            <div>
              {g.rows.map((entry, i) => {
                // For trend arrow direction within month
                const idxInAll = entries.indexOf(entry);
                const prev = entries[idxInAll + 1]?.trend;
                const id = `${g.key}-${i}`;
                return (
                  <div key={id} style={{
                    borderBottom: '1px solid var(--divider)',
                  }}>
                    <Row
                      entry={entry}
                      prevTrend={prev}
                      swiped={swipedId === id}
                      pressed={pressedId === id}
                      onSwipe={() => onSwipe(id)}
                      onPress={() => onPress(id)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ── Empty state ───────────────────────────────────────────────
const EmptyState = () => (
  <div style={{
    flex: 1, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '0 32px 40px',
    textAlign: 'center',
  }}>
    {/* Abstract trend-line illustration */}
    <div style={{
      width: 168, height: 168, position: 'relative',
      marginBottom: 28,
    }}>
      <svg width="168" height="168" viewBox="0 0 168 168" fill="none">
        <defs>
          <linearGradient id="emptyStroke" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="emptyArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Background grid */}
        {[0, 1, 2, 3].map(i => (
          <line key={`h${i}`}
            x1="16" x2="152"
            y1={36 + i * 28} y2={36 + i * 28}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        {/* Empty dashed scale outline */}
        <g transform="translate(50, 30)">
          <rect x="0" y="0" width="68" height="68" rx="14"
            stroke="rgba(255,255,255,0.10)" strokeWidth="1.4"
            strokeDasharray="3 5" fill="none" />
          <circle cx="34" cy="34" r="14"
            stroke="rgba(255,255,255,0.12)" strokeWidth="1.4"
            strokeDasharray="3 5" fill="none" />
          <line x1="34" y1="28" x2="34" y2="40"
            stroke="rgba(255,255,255,0.16)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        {/* Hint trend curve */}
        <path d="M16 128 Q 50 116 80 110 T 152 78"
          stroke="url(#emptyStroke)" strokeWidth="2.2"
          fill="none" strokeLinecap="round"
          strokeDasharray="2 4" />
        <circle cx="152" cy="78" r="4" fill="#a78bfa" />
        <circle cx="152" cy="78" r="9" fill="#a78bfa" opacity="0.18" />
      </svg>
    </div>

    <div style={{
      fontSize: 20, fontWeight: 500, color: 'var(--text-primary)',
      letterSpacing: '-0.01em', marginBottom: 8,
    }}>
      No entries yet
    </div>
    <div style={{
      fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.5,
      maxWidth: 260, marginBottom: 28,
    }}>
      Log your first weight to start building a trend you can trust.
    </div>

    <button style={{
      height: 48, padding: '0 22px',
      display: 'inline-flex', alignItems: 'center', gap: 10,
      background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
      color: '#fff', border: 'none', borderRadius: 16,
      fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
      boxShadow: '0 8px 24px -6px rgba(129,140,248,0.55), 0 2px 6px rgba(0,0,0,0.3)',
      cursor: 'pointer', letterSpacing: '0.005em',
    }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      Log first weight
    </button>
  </div>
);

// ── Gesture bar ───────────────────────────────────────────────
const GestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

// ── Phone shell ───────────────────────────────────────────────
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

// ── Logbook screen (filled) ───────────────────────────────────
const Logbook = ({ initialState = 'default', label = 'Logbook' }) => {
  const entries = useMemo(() => generateEntries(47), []);
  const [swipedId, setSwipedId] = useState(initialState === 'swiped' ? '2026-4-2' : null);
  const [pressedId, setPressedId] = useState(initialState === 'pressed' ? '2026-4-2' : null);
  const showScrim = pressedId != null;

  return (
    <Phone label={label}>
      <StatusBar />
      <TopBar count={entries.length} />

      <div style={{
        flex: 1, overflow: 'auto', position: 'relative',
        scrollbarWidth: 'none',
      }}>
        <List
          entries={entries}
          swipedId={swipedId}
          pressedId={pressedId}
          onSwipe={(id) => setSwipedId(curr => curr === id ? null : id)}
          onPress={(id) => setPressedId(curr => curr === id ? null : id)}
        />
        <div style={{ height: 40 }} />
      </div>

      {showScrim && (
        <LongPressMenu
          onClose={() => setPressedId(null)}
          anchorRect={{ top: 188 }}
        />
      )}

      <GestureBar />
    </Phone>
  );
};

// ── Empty state screen ────────────────────────────────────────
const LogbookEmpty = ({ label = 'Logbook · Empty' }) => (
  <Phone label={label}>
    <StatusBar />
    <TopBar count={0} />
    <EmptyState />
    <GestureBar />
  </Phone>
);

Object.assign(window, { Logbook, LogbookEmpty });
