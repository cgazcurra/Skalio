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

const TopBar = () => (
  <div style={{
    height: 56, padding: '0 8px 0 4px',
    display: 'grid', gridTemplateColumns: '48px 1fr auto',
    alignItems: 'center',
    flexShrink: 0,
  }}>
    <button style={{
      width: 44, height: 44, border: 'none', background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', borderRadius: 22,
      marginLeft: 4,
    }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M15 18l-6-6 6-6" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
    <div style={{
      textAlign: 'center', fontSize: 17, fontWeight: 500,
      color: 'var(--text-primary)', letterSpacing: '-0.005em',
    }}>
      Log weight
    </div>
    <div style={{
      paddingRight: 16,
      fontFamily: 'var(--font-mono)', fontSize: 12,
      letterSpacing: '0.10em', textTransform: 'uppercase',
      color: 'var(--text-muted)', fontWeight: 500,
    }}>
      Tue, May 7
    </div>
  </div>
);

const ReferenceRow = () => (
  <div style={{
    display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8,
    padding: '4px 24px 0',
  }}>
    <div style={{
      width: 5, height: 5, borderRadius: '50%',
      background: 'rgba(167,139,250,0.55)',
    }} />
    <div style={{
      fontFamily: 'var(--font-sans)', fontSize: 13,
      color: 'var(--text-muted)',
    }}>
      Yesterday
      <span style={{
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-secondary)',
        fontVariantNumeric: 'tabular-nums',
        marginLeft: 8,
      }}>85.4 kg</span>
    </div>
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
          height: visibleH,
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          scrollbarWidth: 'none',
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
        height: ROW_H,
        borderRadius: 16,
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

      <div style={{ display: 'flex', alignItems: 'center', gap: 0, position: 'relative' }}>
        <DrumColumn
          values={wholes} value={whole} setValue={setWhole}
          align="right" mono format={(v) => v}
        />
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 44, fontWeight: 500,
          color: 'var(--text-primary)', padding: '0 4px',
          alignSelf: 'center',
        }}>
          .
        </div>
        <DrumColumn
          values={decimals} value={decimal} setValue={setDecimal}
          align="left" mono format={(v) => v}
        />
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500,
          color: 'var(--text-muted)', paddingLeft: 22, paddingRight: 4,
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

const NoteField = () => {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  if (!open) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 24px' }}>
        <button
          onClick={() => setOpen(true)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 14px',
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.025)',
            borderRadius: 999,
            color: 'var(--text-muted)',
            fontSize: 13, fontFamily: 'var(--font-sans)',
            cursor: 'pointer',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          Add note
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '0 24px' }}>
      <div style={{
        padding: '12px 14px',
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(167,139,250,0.22)',
        borderRadius: 16,
      }}>
        <input
          ref={inputRef}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Salty food, travel, time of month…"
          style={{
            width: '100%', border: 'none', background: 'transparent',
            outline: 'none',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)', fontSize: 14,
          }}
        />
      </div>
    </div>
  );
};

const LogButton = () => (
  <button style={{
    height: 56, width: '100%',
    border: 'none', borderRadius: 18,
    background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
    color: '#fff',
    fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
    letterSpacing: '0.005em', cursor: 'pointer',
    boxShadow: '0 12px 36px -10px rgba(129,140,248,0.7), 0 2px 6px rgba(0,0,0,0.3)',
  }}>
    Log weight
  </button>
);

const LogScreen = () => {
  const [whole, setWhole] = useState(85);
  const [decimal, setDecimal] = useState(0);

  return (
    <div data-theme="dark" data-screen-label="Log weight" style={{
      width: 412, height: 892,
      background: 'var(--bg)', color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      borderRadius: 44, overflow: 'hidden',
      border: '8px solid #2a2c33',
      boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
      display: 'flex', flexDirection: 'column', position: 'relative',
    }}>
      <StatusBar />
      <TopBar />
      <ReferenceRow />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', justifyContent: 'center' }}>
        <DrumPicker
          whole={whole} decimal={decimal} unit="kg"
          setWhole={setWhole} setDecimal={setDecimal}
        />
      </div>

      <div style={{ padding: '0 20px 12px' }}>
        <LogButton />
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
    <LogScreen />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
