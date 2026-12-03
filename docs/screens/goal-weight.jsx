/* global React */
const { useState, useRef, useEffect, useCallback } = React;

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

const Progress = ({ step = 4, total = 6 }) => (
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

const ROW_H = 56;

const DrumColumn = ({ values, value, setValue, format, align = 'center', mono = false }) => {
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

  const visibleH = ROW_H * 5;
  const padding = ROW_H * 2;

  return (
    <div style={{ position: 'relative', height: visibleH, flex: align === 'center' ? 1 : 'none' }}>
      <div
        ref={ref}
        onScroll={onScroll}
        style={{
          height: visibleH, overflowY: 'scroll',
          scrollSnapType: 'y mandatory', scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
        className="drum-scroll"
      >
        <style>{`.drum-scroll::-webkit-scrollbar { display: none; }`}</style>
        <div style={{ height: padding }} />
        {values.map((v, i) => {
          const center = scrollY + ROW_H * 2;
          const rowCenter = i * ROW_H + ROW_H / 2 + padding - ROW_H / 2;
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
                fontSize: isSelected ? 44 : 32,
                fontWeight: isSelected ? 500 : 400,
                letterSpacing: '-0.02em',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                opacity,
                transform: `scale(${scale})`,
                transition: 'font-size 140ms ease, font-weight 140ms ease, color 140ms ease',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {format ? format(v) : v}
            </div>
          );
        })}
        <div style={{ height: padding }} />
      </div>
    </div>
  );
};

const DrumPicker = ({ whole, decimal, unit, setWhole, setDecimal }) => {
  const wholes = Array.from({ length: 220 }, (_, i) => 30 + i);
  const decimals = Array.from({ length: 10 }, (_, i) => i);

  return (
    <div style={{ position: 'relative', padding: '0 28px' }}>
      <div style={{
        position: 'absolute', left: 28, right: 28,
        top: '50%', transform: 'translateY(-50%)',
        height: ROW_H, borderRadius: 16,
        background: 'rgba(129,140,248,0.06)',
        border: '1px solid rgba(167,139,250,0.18)',
        pointerEvents: 'none', zIndex: 1,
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

      <div style={{ display: 'flex', alignItems: 'center', gap: 0, position: 'relative' }}>
        <DrumColumn values={wholes} value={whole} setValue={setWhole}
          align="right" mono format={(v) => v} />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 44, fontWeight: 500,
          color: 'var(--text-primary)', padding: '0 4px',
          alignSelf: 'center',
        }}>.</div>
        <DrumColumn values={decimals} value={decimal} setValue={setDecimal}
          align="left" mono format={(v) => v} />
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500,
          color: 'var(--text-muted)', paddingLeft: 22, paddingRight: 4,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          alignSelf: 'center', marginTop: 6,
        }}>
          {unit}
        </div>
      </div>
    </div>
  );
};

const SparkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="sparkG" x1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#818cf8" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
    <path d="M12 3 L13.6 9.4 L20 11 L13.6 12.6 L12 19 L10.4 12.6 L4 11 L10.4 9.4 Z"
      fill="url(#sparkG)" />
  </svg>
);

const UnlockChip = () => (
  <div style={{
    margin: '0 24px',
    padding: '14px 16px',
    borderRadius: 16,
    background: 'linear-gradient(135deg, rgba(129,140,248,0.10) 0%, rgba(167,139,250,0.06) 100%)',
    border: '1px solid rgba(167,139,250,0.18)',
    display: 'flex', alignItems: 'flex-start', gap: 12,
    boxShadow: '0 0 0 1px rgba(167,139,250,0.05), 0 8px 24px -16px rgba(167,139,250,0.4)',
  }}>
    <div style={{ flexShrink: 0, marginTop: 1 }}>
      <SparkIcon />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500,
        letterSpacing: '0.16em', textTransform: 'uppercase',
        color: 'var(--accent-text)', marginBottom: 4,
      }}>
        Unlocks
      </div>
      <div style={{
        fontSize: 13, lineHeight: 1.5,
        color: 'var(--text-secondary)',
      }}>
        Goal date predictions, progress percentage, and trend colors.
      </div>
    </div>
  </div>
);

const Continue = ({ enabled }) => (
  <button
    disabled={!enabled}
    style={{
      height: 56, width: '100%', border: 'none', borderRadius: 18,
      background: enabled ? 'linear-gradient(135deg, #818cf8, #a78bfa)' : 'var(--surface-high)',
      color: enabled ? '#fff' : 'var(--text-muted)',
      fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
      cursor: enabled ? 'pointer' : 'not-allowed',
      boxShadow: enabled
        ? '0 10px 32px -10px rgba(129,140,248,0.65), 0 2px 6px rgba(0,0,0,0.3)'
        : 'none',
    }}
  >
    Continue
  </button>
);

const SkipLink = () => (
  <button style={{
    background: 'transparent', border: 'none',
    width: '100%', padding: '14px 0 4px',
    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
    color: 'var(--text-secondary)', cursor: 'pointer',
    letterSpacing: '0.005em',
  }}>
    Skip for now
  </button>
);

const GoalWeight = () => {
  const [whole, setWhole] = useState(70);
  const [decimal, setDecimal] = useState(0);
  const unit = 'kg';

  return (
    <div data-theme="dark" data-screen-label="04 Goal weight" style={{
      width: 412, height: 892,
      background: 'var(--bg)', color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      borderRadius: 44, overflow: 'hidden',
      border: '8px solid #2a2c33',
      boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
      display: 'flex', flexDirection: 'column', position: 'relative',
    }}>
      <StatusBar />
      <Progress step={4} total={6} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '20px 28px 0' }}>
          <h1 style={{
            margin: 0, fontSize: 32, fontWeight: 600, letterSpacing: '-0.025em',
            lineHeight: 1.12, color: 'var(--text-primary)',
          }}>
            Set a goal weight
          </h1>
          <p style={{
            marginTop: 14, marginBottom: 18,
            fontSize: 15, lineHeight: 1.55,
            color: 'var(--text-muted)',
            maxWidth: 340,
            textWrap: 'pretty',
          }}>
            Optional — you can always set this later. Used for predictions and progress tracking.
          </p>
        </div>

        <UnlockChip />

        <div style={{ height: 4 }} />

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '100%' }}>
            <DrumPicker
              whole={whole} decimal={decimal} unit={unit}
              setWhole={setWhole} setDecimal={setDecimal}
            />
            <div style={{
              marginTop: 20, textAlign: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 12,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}>
              Goal weight · <span style={{ color: 'var(--accent-text)' }}>{whole}.{decimal} {unit}</span>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ padding: '8px 20px 4px' }}>
          <Continue enabled />
          <SkipLink />
        </div>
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
    <GoalWeight />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
