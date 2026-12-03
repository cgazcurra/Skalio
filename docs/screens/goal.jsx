/* global React, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakSlider, TweakColor */
const { useState } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "defaultGoal": "lose",
  "defaultUnit": "kg",
  "showProgress": true,
  "showSubtext": true,
  "cardStyle": "elevated",
  "selectedGlow": 1
}/*EDITMODE-END*/;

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

const Progress = ({ step = 2, total = 6 }) => (
  <div style={{
    display: 'flex', justifyContent: 'center', gap: 6,
    padding: '14px 0 8px',
  }}>
    {Array.from({ length: total }).map((_, i) => {
      const active = i + 1 === step;
      const past = i + 1 < step;
      return (
        <div key={i} style={{
          width: active ? 22 : 4,
          height: 4,
          borderRadius: 2,
          background: active
            ? 'linear-gradient(90deg, #818cf8, #a78bfa)'
            : past
              ? 'rgba(167,139,250,0.45)'
              : 'rgba(255,255,255,0.14)',
          transition: 'width 220ms ease',
        }} />
      );
    })}
  </div>
);

const SectionLabel = ({ children }) => (
  <div style={{ padding: '0 24px', marginBottom: 14 }}>
    <div style={{
      fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em',
      color: 'var(--text-primary)',
    }}>
      {children}
    </div>
  </div>
);

const GoalIcon = ({ kind, selected }) => {
  const stroke = selected ? '#a78bfa' : 'rgba(255,255,255,0.55)';
  const muted = selected ? 'rgba(167,139,250,0.4)' : 'rgba(255,255,255,0.22)';
  const paths = {
    lose: {
      jagged: 'M 4 12 L 10 16 L 16 10 L 22 20 L 28 14 L 34 24 L 40 22 L 44 28',
      smooth: 'M 4 14 C 14 18, 28 24, 44 30',
    },
    gain: {
      jagged: 'M 4 28 L 10 22 L 16 30 L 22 18 L 28 22 L 34 12 L 40 16 L 44 8',
      smooth: 'M 4 26 C 14 22, 28 14, 44 10',
    },
    maintain: {
      jagged: 'M 4 18 L 10 22 L 16 16 L 22 24 L 28 18 L 34 22 L 40 16 L 44 22',
      smooth: 'M 4 20 C 14 19, 28 21, 44 19',
    },
  }[kind];
  return (
    <svg width="48" height="40" viewBox="0 0 48 40" style={{ display: 'block' }}>
      <defs>
        {selected && (
          <linearGradient id={`gi-${kind}`} x1="0" x2="1">
            <stop offset="0" stopColor="#818cf8" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        )}
      </defs>
      <path d={paths.jagged} fill="none" stroke={muted} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <path d={paths.smooth} fill="none"
        stroke={selected ? `url(#gi-${kind})` : stroke}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const GoalCard = ({ kind, title, sub, selected, onClick, showSub, cardStyle, glow }) => {
  const elevated = cardStyle === 'elevated';
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 18,
        width: '100%',
        padding: '20px 22px',
        background: selected ? `rgba(129,140,248,${0.06 + glow * 0.04})` : (elevated ? 'var(--surface)' : 'transparent'),
        border: `1.5px solid ${selected ? `rgba(167,139,250,${0.4 + glow * 0.2})` : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 180ms ease',
        transform: selected ? 'translateY(-1px)' : 'translateY(0)',
        boxShadow: selected
          ? `0 0 0 ${2 + glow * 2}px rgba(129,140,248,${0.05 + glow * 0.06}), 0 8px 28px -16px rgba(167,139,250,${0.3 + glow * 0.3})`
          : (elevated ? '0 1px 2px rgba(0,0,0,0.2)' : 'none'),
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-primary)',
      }}
    >
      <div style={{
        width: 56, height: 56, borderRadius: 14,
        background: selected ? 'rgba(167,139,250,0.12)' : 'var(--surface-high)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <GoalIcon kind={kind} selected={selected} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.005em' }}>
          {title}
        </div>
        {showSub && (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {sub}
          </div>
        )}
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        border: `1.5px solid ${selected ? 'transparent' : 'var(--border)'}`,
        background: selected ? 'linear-gradient(135deg, #818cf8, #a78bfa)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {selected && (
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path d="M2.5 6.2 L5 8.5 L9.5 3.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
};

const UnitToggle = ({ unit, setUnit }) => (
  <div style={{
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
    padding: 4,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-pill)',
  }}>
    {['kg', 'lbs'].map(u => {
      const active = unit === u;
      return (
        <button
          key={u}
          onClick={() => setUnit(u)}
          style={{
            height: 48, border: 'none',
            borderRadius: 'var(--radius-pill)',
            background: active ? 'linear-gradient(135deg, #818cf8, #a78bfa)' : 'transparent',
            color: active ? '#fff' : 'var(--text-secondary)',
            fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600,
            letterSpacing: '0.01em', cursor: 'pointer', transition: 'all 180ms ease',
            boxShadow: active ? '0 4px 14px -4px rgba(129,140,248,0.5)' : 'none',
          }}
        >
          {u}
        </button>
      );
    })}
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
      letterSpacing: '0.005em', cursor: enabled ? 'pointer' : 'not-allowed',
      boxShadow: enabled
        ? '0 10px 32px -10px rgba(129,140,248,0.65), 0 2px 6px rgba(0,0,0,0.3)'
        : 'none',
      transition: 'all 200ms ease',
    }}
  >
    Continue
  </button>
);

const GoalScreen = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [goal, setGoal] = useState(t.defaultGoal);
  const [unit, setUnit] = useState(t.defaultUnit);

  // sync when tweaks change
  React.useEffect(() => { setGoal(t.defaultGoal); }, [t.defaultGoal]);
  React.useEffect(() => { setUnit(t.defaultUnit); }, [t.defaultUnit]);

  return (
    <>
      <div data-theme="dark" data-screen-label="02 Goal" style={{
        width: 412, height: 892,
        background: 'var(--bg)', color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
        borderRadius: 44, overflow: 'hidden',
        border: '8px solid #2a2c33',
        boxShadow: '0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
        display: 'flex', flexDirection: 'column', position: 'relative',
      }}>
        <StatusBar />
        {t.showProgress && <Progress step={2} total={6} />}

        <div style={{ flex: 1, overflow: 'auto', paddingTop: 20, paddingBottom: 24 }}>
          <SectionLabel>What's your goal?</SectionLabel>
          <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <GoalCard kind="lose"     title="Lose weight" sub="Trend downward, gradually"
              selected={goal === 'lose'}     onClick={() => setGoal('lose')}
              showSub={t.showSubtext} cardStyle={t.cardStyle} glow={t.selectedGlow} />
            <GoalCard kind="gain"     title="Gain weight" sub="Trend upward, gradually"
              selected={goal === 'gain'}     onClick={() => setGoal('gain')}
              showSub={t.showSubtext} cardStyle={t.cardStyle} glow={t.selectedGlow} />
            <GoalCard kind="maintain" title="Maintain"    sub="Stay where you are"
              selected={goal === 'maintain'} onClick={() => setGoal('maintain')}
              showSub={t.showSubtext} cardStyle={t.cardStyle} glow={t.selectedGlow} />
          </div>

          <div style={{ height: 32 }} />

          <SectionLabel>Which unit?</SectionLabel>
          <div style={{ padding: '0 20px' }}>
            <UnitToggle unit={unit} setUnit={setUnit} />
          </div>
        </div>

        <div style={{
          padding: '16px 20px 12px',
          background: 'linear-gradient(to bottom, rgba(14,15,19,0) 0%, rgba(14,15,19,0.9) 30%, var(--bg) 60%)',
        }}>
          <Continue enabled={!!goal} />
        </div>

        <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 108, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Defaults" />
        <TweakRadio label="Goal" value={t.defaultGoal}
          options={['lose', 'gain', 'maintain']}
          onChange={(v) => setTweak('defaultGoal', v)} />
        <TweakRadio label="Unit" value={t.defaultUnit}
          options={['kg', 'lbs']}
          onChange={(v) => setTweak('defaultUnit', v)} />

        <TweakSection label="Layout" />
        <TweakToggle label="Progress dots" value={t.showProgress}
          onChange={(v) => setTweak('showProgress', v)} />
        <TweakToggle label="Card subtitles" value={t.showSubtext}
          onChange={(v) => setTweak('showSubtext', v)} />
        <TweakRadio label="Card style" value={t.cardStyle}
          options={['elevated', 'flat']}
          onChange={(v) => setTweak('cardStyle', v)} />

        <TweakSection label="Selection" />
        <TweakSlider label="Glow intensity" value={t.selectedGlow}
          min={0} max={2} step={0.1}
          onChange={(v) => setTweak('selectedGlow', v)} />
      </TweaksPanel>
    </>
  );
};

const App = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 48, background: 'radial-gradient(ellipse at top, #16172220 0%, #08090c 60%)',
  }}>
    <GoalScreen />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
