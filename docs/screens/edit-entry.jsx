/* global React */
const { useState, useRef, useEffect, useCallback, useMemo } = React;

/* ────────────────────────────────────────────────────────────
   Skalio Edit Entry — Android Material 3, dark theme
   ──────────────────────────────────────────────────────────── */

// ── Status bar (M3 Android, dark) ─────────────────────────────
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

// ── Top app bar: Cancel · Edit entry · Save ───────────────────
const EditTopBar = ({ dirty = true }) => (
  <div style={{
    height: 64, padding: '0 8px',
    display: 'grid', gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center', flexShrink: 0,
  }}>
    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
      <button style={{
        height: 40, padding: '0 14px',
        border: 'none', background: 'transparent', cursor: 'pointer',
        borderRadius: 20,
        fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 500,
        color: 'var(--text-secondary)', letterSpacing: '0.005em',
      }}>
        Cancel
      </button>
    </div>
    <div style={{
      fontSize: 18, fontWeight: 500,
      color: 'var(--text-primary)', letterSpacing: '-0.005em',
      textAlign: 'center',
    }}>
      Edit entry
    </div>
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <button style={{
        height: 40, padding: '0 16px',
        border: 'none', background: 'transparent', cursor: 'pointer',
        borderRadius: 20,
        fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600,
        color: dirty ? 'var(--accent-text)' : 'var(--text-muted)',
        letterSpacing: '0.005em',
      }}>
        Save
      </button>
    </div>
  </div>
);

// ── Section eyebrow label (uppercase mono, used everywhere) ──
const Eyebrow = ({ children, style }) => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 10.5,
    letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--text-muted)', fontWeight: 500,
    ...style,
  }}>
    {children}
  </div>
);

// ── Date row ─────────────────────────────────────────────────
const DateRow = ({ dateLabel = 'Thursday, May 7', sub = '2026', onTap }) => (
  <div style={{ padding: '0 20px' }}>
    <button
      onClick={onTap}
      style={{
        all: 'unset', boxSizing: 'border-box',
        width: '100%', cursor: 'pointer',
        padding: '14px 16px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        display: 'grid', gridTemplateColumns: 'auto 1fr auto', alignItems: 'center', gap: 14,
      }}
    >
      {/* Calendar glyph in tinted square */}
      <div style={{
        width: 40, height: 40, borderRadius: 12,
        background: 'var(--accent-tint)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--accent-text)',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Eyebrow>Date</Eyebrow>
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 6,
          fontFamily: 'var(--font-sans)',
        }}>
          <span style={{
            fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)',
            letterSpacing: '-0.005em',
          }}>
            {dateLabel}
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
            fontSize: 13, color: 'var(--text-muted)',
          }}>
            {sub}
          </span>
        </div>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--text-muted)' }}>
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  </div>
);

// ── Drum picker (kg, decimal) ─ adapted from Log Weight ──────
const ROW_H = 52;

const DrumColumn = ({ values, value, setValue, align = 'center', mono = false, height }) => {
  const ref = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const settleRef = useRef(null);

  useEffect(() => {
    const idx = values.indexOf(value);
    if (idx < 0 || !ref.current) return;
    ref.current.scrollTop = idx * ROW_H;
    setScrollY(idx * ROW_H);
  }, []);

  const onScroll = useCallback(() => {
    if (!ref.current) return;
    const y = ref.current.scrollTop;
    setScrollY(y);
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(() => {
      const idx = Math.round(y / ROW_H);
      const clamped = Math.max(0, Math.min(values.length - 1, idx));
      const target = clamped * ROW_H;
      if (Math.abs(target - y) > 0.5 && ref.current) {
        ref.current.scrollTo({ top: target, behavior: 'smooth' });
      }
      setValue(values[clamped]);
    }, 90);
  }, [values, setValue]);

  const visibleH = height;
  const padding = ROW_H * 2;

  return (
    <div style={{ position: 'relative', height: visibleH, flex: align === 'center' ? 1 : 'none' }}>
      <div
        ref={ref}
        onScroll={onScroll}
        className="drum-scroll"
        style={{
          height: visibleH,
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <style>{`.drum-scroll::-webkit-scrollbar { display: none; }`}</style>
        <div style={{ height: padding }} />
        {values.map((v, i) => {
          const center = scrollY + ROW_H * 2;
          const rowCenter = i * ROW_H + padding - ROW_H / 2;
          const dist = Math.abs(rowCenter - center) / ROW_H;
          const opacity = Math.max(0.18, 1 - dist * 0.42);
          const scale = Math.max(0.78, 1 - dist * 0.1);
          const isSelected = dist < 0.5;
          return (
            <div
              key={v}
              style={{
                height: ROW_H,
                scrollSnapAlign: 'center',
                display: 'flex', alignItems: 'center',
                justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
                paddingLeft: align === 'left' ? 8 : 0,
                paddingRight: align === 'right' ? 8 : 0,
                fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)',
                fontSize: isSelected ? 40 : 30,
                fontWeight: isSelected ? 500 : 400,
                letterSpacing: '-0.02em',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                opacity,
                transform: `scale(${scale})`,
                transition: 'font-size 140ms ease, font-weight 140ms ease, color 140ms ease',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {v}
            </div>
          );
        })}
        <div style={{ height: padding }} />
      </div>
    </div>
  );
};

const DrumPicker = ({ whole, decimal, setWhole, setDecimal, unit = 'kg' }) => {
  const wholes = useMemo(() => Array.from({ length: 220 }, (_, i) => 30 + i), []);
  const decimals = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);
  const height = ROW_H * 5;

  return (
    <div style={{ position: 'relative', padding: '0 28px' }}>
      <div style={{
        position: 'absolute', left: 28, right: 28,
        top: '50%', transform: 'translateY(-50%)',
        height: ROW_H,
        borderRadius: 14,
        background: 'rgba(129,140,248,0.06)',
        border: '1px solid rgba(167,139,250,0.18)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, top: 0, height: ROW_H * 2,
        background: 'linear-gradient(to bottom, var(--bg) 0%, rgba(14,15,19,0) 100%)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: ROW_H * 2,
        background: 'linear-gradient(to top, var(--bg) 0%, rgba(14,15,19,0) 100%)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
        <DrumColumn
          values={wholes} value={whole} setValue={setWhole}
          align="right" mono height={height}
        />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 40, fontWeight: 500,
          color: 'var(--text-primary)', padding: '0 4px',
          alignSelf: 'center',
        }}>
          .
        </div>
        <DrumColumn
          values={decimals} value={decimal} setValue={setDecimal}
          align="left" mono height={height}
        />
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 500,
          color: 'var(--text-muted)', paddingLeft: 18, paddingRight: 4,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          alignSelf: 'center',
          marginTop: 6,
        }}>
          {unit}
        </div>
      </div>
    </div>
  );
};

// ── Note section ─────────────────────────────────────────────
const NoteSection = ({ value = '', placeholder = 'Add a short note (optional)' }) => {
  const filled = value && value.length > 0;
  return (
    <div style={{ padding: '0 20px' }}>
      <Eyebrow style={{ marginBottom: 10, paddingLeft: 4 }}>Note</Eyebrow>
      <div style={{
        padding: '14px 16px',
        background: 'var(--surface)',
        border: filled ? '1px solid rgba(167,139,250,0.32)' : '1px solid var(--border)',
        borderRadius: 16,
        display: 'flex', alignItems: 'center', gap: 12,
        minHeight: 52,
      }}>
        <div style={{ flex: 1 }}>
          {filled ? (
            <span style={{
              fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 400,
              color: 'var(--text-primary)', lineHeight: 1.4,
            }}>
              {value}
            </span>
          ) : (
            <span style={{
              fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 400,
              color: 'var(--text-muted)', lineHeight: 1.4,
            }}>
              {placeholder}
            </span>
          )}
        </div>
        {filled && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
            <path d="M4 16.5V20h3.5L18 9.5 14.5 6 4 16.5zM15.7 4.8l3.5 3.5"
              stroke="currentColor" strokeWidth="1.6" fill="none"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
};

// ── Delete entry text link (low-prominence, muted red) ───────
const DeleteLink = ({ onTap }) => (
  <div style={{
    display: 'flex', justifyContent: 'center',
    padding: '8px 24px 4px',
  }}>
    <button
      onClick={onTap}
      style={{
        all: 'unset', cursor: 'pointer',
        padding: '12px 16px',
        fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 500,
        color: 'var(--error)', opacity: 0.78,
        letterSpacing: '0.005em',
        borderRadius: 10,
      }}
    >
      Delete this entry
    </button>
  </div>
);

// ── Gesture bar ──────────────────────────────────────────────
const GestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

// ── Phone shell ──────────────────────────────────────────────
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

/* ────────────────────────────────────────────────────────────
   Overlays: Date picker + Delete confirmation
   ──────────────────────────────────────────────────────────── */

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// Build May 2026 grid — starts on a Friday (May 1, 2026)
const buildMonth = (year, month) => {
  const first = new Date(year, month, 1);
  const startDay = first.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
};

const M3DatePicker = ({ selected = 7 }) => {
  const cells = buildMonth(2026, 4); // May 2026
  return (
    <>
      {/* Scrim */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 20,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(2px)',
      }} />
      {/* Dialog */}
      <div style={{
        position: 'absolute', zIndex: 21,
        left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
        width: 348,
        background: '#1c1f29',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: 28,
        boxShadow: '0 24px 64px -16px rgba(0,0,0,0.7)',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px 12px' }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 500,
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
            marginBottom: 8,
          }}>
            Select date
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 28, fontWeight: 500,
              color: 'var(--text-primary)', letterSpacing: '-0.01em',
            }}>
              Thu, May 7
            </div>
            <button style={{
              width: 40, height: 40, border: 'none', background: 'transparent',
              borderRadius: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 16.5V20h3.5L18 9.5 14.5 6 4 16.5zM15.7 4.8l3.5 3.5"
                  stroke="currentColor" strokeWidth="1.6" fill="none"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />

        {/* Month nav */}
        <div style={{
          padding: '8px 16px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <button style={{
            all: 'unset', cursor: 'pointer',
            padding: '6px 8px', borderRadius: 10,
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            May 2026
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={{
              width: 40, height: 40, border: 'none', background: 'transparent',
              borderRadius: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button style={{
              width: 40, height: 40, border: 'none', background: 'transparent',
              borderRadius: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Day labels */}
        <div style={{
          padding: '6px 12px 4px',
          display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
        }}>
          {DAY_LABELS.map((d, i) => (
            <div key={i} style={{
              textAlign: 'center',
              fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 500,
              color: 'var(--text-muted)',
              padding: '8px 0',
            }}>
              {d}
            </div>
          ))}
        </div>

        {/* Calendar cells */}
        <div style={{
          padding: '0 12px 8px',
          display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 2,
        }}>
          {cells.map((d, i) => {
            const isSelected = d === selected;
            const isToday = d === 12;
            return (
              <div key={i} style={{
                aspectRatio: '1 / 1',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {d != null && (
                  <div style={{
                    width: 38, height: 38, borderRadius: 19,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
                    fontSize: 14, fontWeight: 500,
                    background: isSelected
                      ? 'linear-gradient(135deg, #818cf8, #a78bfa)'
                      : 'transparent',
                    border: isToday && !isSelected ? '1px solid var(--accent-text)' : '1px solid transparent',
                    color: isSelected ? '#fff' : isToday ? 'var(--accent-text)' : 'var(--text-primary)',
                  }}>
                    {d}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{
          padding: '8px 12px 16px',
          display: 'flex', justifyContent: 'flex-end', gap: 4,
        }}>
          <button style={{
            height: 40, padding: '0 14px',
            border: 'none', background: 'transparent', cursor: 'pointer',
            borderRadius: 20,
            fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
            color: 'var(--accent-text)', letterSpacing: '0.005em',
          }}>
            Cancel
          </button>
          <button style={{
            height: 40, padding: '0 14px',
            border: 'none', background: 'transparent', cursor: 'pointer',
            borderRadius: 20,
            fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
            color: 'var(--accent-text)', letterSpacing: '0.005em',
          }}>
            OK
          </button>
        </div>
      </div>
    </>
  );
};

const DeleteDialog = () => (
  <>
    <div style={{
      position: 'absolute', inset: 0, zIndex: 20,
      background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
    }} />
    <div style={{
      position: 'absolute', zIndex: 21,
      left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
      width: 320,
      padding: '24px 24px 16px',
      background: '#1c1f29',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: 28,
      boxShadow: '0 24px 64px -16px rgba(0,0,0,0.7)',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 22,
        background: 'rgba(232,138,114,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--error)',
        marginBottom: 16,
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 12.2a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{
        fontSize: 20, fontWeight: 500, color: 'var(--text-primary)',
        letterSpacing: '-0.01em', marginBottom: 10,
      }}>
        Delete this entry?
      </div>
      <div style={{
        fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5,
        marginBottom: 8,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', color: 'var(--text-primary)',
          fontVariantNumeric: 'tabular-nums',
        }}>85.4 kg</span>
        {' '}from Thu, May 7 will be removed. Your trend will recalculate.
      </div>
      <div style={{
        marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 4,
      }}>
        <button style={{
          height: 40, padding: '0 14px',
          border: 'none', background: 'transparent', cursor: 'pointer',
          borderRadius: 20,
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          color: 'var(--text-secondary)',
        }}>
          Cancel
        </button>
        <button style={{
          height: 40, padding: '0 14px',
          border: 'none', background: 'transparent', cursor: 'pointer',
          borderRadius: 20,
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          color: 'var(--error)',
        }}>
          Delete
        </button>
      </div>
    </div>
  </>
);

/* ────────────────────────────────────────────────────────────
   The Edit Entry screen
   ──────────────────────────────────────────────────────────── */
const EditEntry = ({ initialState = 'default', label = 'Edit entry', noteText }) => {
  // Pre-populated from the Logbook tap — Thu May 7, 85.4 kg
  const [whole, setWhole] = useState(85);
  const [decimal, setDecimal] = useState(4);
  const defaultNote = noteText !== undefined
    ? noteText
    : (initialState === 'no-note' ? '' : 'Travel day — late dinner');

  return (
    <Phone label={label}>
      <StatusBar />
      <EditTopBar dirty />

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        gap: 20, paddingTop: 4, overflow: 'hidden',
      }}>
        <DateRow />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 0 }}>
          <DrumPicker
            whole={whole} decimal={decimal}
            setWhole={setWhole} setDecimal={setDecimal}
            unit="kg"
          />
        </div>

        <NoteSection value={defaultNote} />

        <DeleteLink />
      </div>

      {initialState === 'datepicker' && <M3DatePicker selected={7} />}
      {initialState === 'delete' && <DeleteDialog />}

      <GestureBar />
    </Phone>
  );
};

Object.assign(window, { EditEntry });
