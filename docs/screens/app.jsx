/* global React, DCSection, DCArtboard, SkalioIcon */
const { useState } = React;

/* =============================================================
   Reusable bits
   ============================================================= */

const Frame = ({ theme = 'dark', children, padding = 24, style = {} }) => (
  <div
    data-theme={theme}
    style={{
      background: 'var(--bg)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      width: '100%',
      height: '100%',
      padding,
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
);

const SectionLabel = ({ children }) => (
  <div
    style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 16,
    }}
  >
    {children}
  </div>
);

const Divider = ({ theme = 'dark' }) => (
  <div
    data-theme={theme}
    style={{ height: 1, background: 'var(--divider)', width: '100%' }}
  />
);

/* =============================================================
   COLORS
   ============================================================= */

const Swatch = ({ name, varName, hex, theme, big = false }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div
      style={{
        width: '100%',
        height: big ? 96 : 72,
        borderRadius: 'var(--radius-md)',
        background: hex,
        border: '1px solid var(--border)',
        boxShadow: 'var(--elev-1)',
      }}
    />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{name}</div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--text-muted)',
          letterSpacing: '0.02em',
        }}
      >
        {varName}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--text-secondary)',
        }}
      >
        {hex}
      </div>
    </div>
  </div>
);

const GradientSwatch = ({ theme }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, gridColumn: 'span 2' }}>
    <div
      style={{
        width: '100%',
        height: 96,
        borderRadius: 'var(--radius-md)',
        background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
      }}
    />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{ fontSize: 13, fontWeight: 500 }}>Accent · Gradient</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
        --accent-gradient
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>
        #818cf8 → #a78bfa · 135°
      </div>
    </div>
  </div>
);

const ColorBoard = ({ theme }) => {
  const isDark = theme === 'dark';
  const tokens = isDark
    ? [
        ['Background',   '--bg',           '#0e0f13'],
        ['Surface',      '--surface',      '#16181f'],
        ['Surface High', '--surface-high', '#1d2029'],
        ['Border',       '--border',       '#232631'],
        ['Text Primary',   '--text-primary',   '#ececef'],
        ['Text Secondary', '--text-secondary', '#a4a7b3'],
        ['Text Muted',     '--text-muted',     '#6b6e7a'],
        ['Divider',        '--divider',        '#1c1e26'],
        ['Success', '--success', '#6dd29c'],
        ['Error',   '--error',   '#e88a72'],
        ['Accent Solid', '--accent-solid', '#8b8ff5'],
      ]
    : [
        ['Background',   '--bg',           '#fafaf7'],
        ['Surface',      '--surface',      '#ffffff'],
        ['Surface High', '--surface-high', '#f3f3ee'],
        ['Border',       '--border',       '#ececea'],
        ['Text Primary',   '--text-primary',   '#1a1b1f'],
        ['Text Secondary', '--text-secondary', '#4d4f57'],
        ['Text Muted',     '--text-muted',     '#8b8d96'],
        ['Divider',        '--divider',        '#f1f1ee'],
        ['Success', '--success', '#2e8a5c'],
        ['Error',   '--error',   '#c2543d'],
        ['Accent Solid', '--accent-solid', '#8b8ff5'],
      ];

  return (
    <Frame theme={theme} padding={32}>
      <SectionLabel>{isDark ? 'Dark theme · system' : 'Light theme · system'}</SectionLabel>

      {/* Hero — gradient + sample card */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
        <div
          style={{
            height: 168,
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            color: '#fff',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.75 }}>
            Accent
          </div>
          <div style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>Indigo → Violet</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, opacity: 0.85, marginTop: 2 }}>
            #818cf8 → #a78bfa
          </div>
        </div>
        <div
          style={{
            height: 168,
            borderRadius: 'var(--radius-lg)',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            7-day trend
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span className="num" style={{ fontFamily: 'var(--font-mono)', fontSize: 56, fontWeight: 500, letterSpacing: '-0.02em' }}>
              74.2
            </span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>kg</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--success)' }}>
            <span style={{ fontFamily: 'var(--font-mono)' }}>↓ 0.3</span>
            <span style={{ color: 'var(--text-muted)' }}>· last 7 days</span>
          </div>
        </div>
      </div>

      {/* Token grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
      >
        {tokens.map(([name, v, hex]) => (
          <Swatch key={v} name={name} varName={v} hex={hex} theme={theme} />
        ))}
      </div>
    </Frame>
  );
};

/* =============================================================
   TYPE SCALE
   ============================================================= */

const TypeRow = ({ label, sample, font, size, weight, lineHeight, tracking, mono = false, usage }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '180px 1fr 220px',
      alignItems: 'baseline',
      gap: 24,
      padding: '20px 0',
      borderBottom: '1px solid var(--divider)',
    }}
  >
    <div>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
        {font} · {size}/{lineHeight} · {weight}
      </div>
    </div>
    <div
      style={{
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)',
        fontSize: size,
        fontWeight: weight,
        lineHeight: typeof lineHeight === 'number' ? `${lineHeight}px` : lineHeight,
        letterSpacing: tracking,
        color: 'var(--text-primary)',
        fontVariantNumeric: mono ? 'tabular-nums' : 'normal',
      }}
    >
      {sample}
    </div>
    <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{usage}</div>
  </div>
);

const TypeBoard = () => (
  <Frame theme="dark" padding={40}>
    <SectionLabel>Type · DM Sans + DM Mono</SectionLabel>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 }}>
      <div
        style={{
          padding: 28,
          borderRadius: 'var(--radius-lg)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
          DM Sans · UI text
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 64, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
          Aa Bb Cc
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
          {[400, 500, 600, 700].map(w => (
            <span key={w} style={{ fontWeight: w, fontSize: 14, color: 'var(--text-secondary)' }}>
              {w} {w === 400 ? 'Regular' : w === 500 ? 'Medium' : w === 600 ? 'SemiBold' : 'Bold'}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: 28,
          borderRadius: 'var(--radius-lg)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
          DM Mono · Numerics, tabular
        </div>
        <div className="num" style={{ fontFamily: 'var(--font-mono)', fontSize: 64, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
          74.2 kg
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 16, fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-secondary)' }}>
          <div>0123456789</div>
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>tabular-nums · feature "tnum" 1</div>
        </div>
      </div>
    </div>

    <div>
      <TypeRow
        label="Display"
        sample="74.2"
        font="DM Mono"
        size={72}
        weight={500}
        lineHeight={76}
        tracking="-0.025em"
        mono
        usage="The trend weight number. Hero metric, one per screen max."
      />
      <TypeRow
        label="Headline"
        sample="This week feels stable"
        font="DM Sans"
        size={28}
        weight={500}
        lineHeight={34}
        tracking="-0.015em"
        usage="Screen title, gentle observation copy."
      />
      <TypeRow
        label="Title"
        sample="History"
        font="DM Sans"
        size={20}
        weight={500}
        lineHeight={26}
        tracking="-0.01em"
        usage="Section heads, dialog titles, sheet headers."
      />
      <TypeRow
        label="Body"
        sample="Logged in the morning, fasted."
        font="DM Sans"
        size={15}
        weight={400}
        lineHeight={22}
        tracking="0"
        usage="Default reading text, list rows, descriptions."
      />
      <TypeRow
        label="Body Number"
        sample="74.4 kg"
        font="DM Mono"
        size={15}
        weight={500}
        lineHeight={22}
        tracking="0"
        mono
        usage="Inline measurements in lists and rows."
      />
      <TypeRow
        label="Label"
        sample="Add today's weight"
        font="DM Sans"
        size={14}
        weight={500}
        lineHeight={20}
        tracking="0"
        usage="Buttons, chips, nav labels."
      />
      <TypeRow
        label="Caption"
        sample="MON · 06 MAY"
        font="DM Mono"
        size={11}
        weight={500}
        lineHeight={16}
        tracking="0.12em"
        mono
        usage="Timestamps, axis labels, metadata. UPPERCASE."
      />
    </div>
  </Frame>
);

/* =============================================================
   SPACING + RADIUS
   ============================================================= */

const SpacingBoard = () => {
  const spacing = [
    ['1', 4],  ['2', 8],  ['3', 12], ['4', 16],
    ['5', 20], ['6', 24], ['8', 32], ['10', 40],
    ['12', 48], ['16', 64],
  ];
  const radii = [
    ['xs',   6,   'inline tags'],
    ['sm',   10,  'chips, pills'],
    ['md',   16,  'cards, list rows'],
    ['lg',   24,  'large cards, dialogs'],
    ['xl',   28,  'bottom sheets'],
    ['pill', 999, 'capsule buttons'],
  ];
  return (
    <Frame theme="dark" padding={40}>
      <SectionLabel>Spacing · 4pt base</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
        {spacing.map(([n, v]) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '80px 80px 1fr', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>--space-{n}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{v}px</div>
            <div style={{ height: 18, width: v, background: 'linear-gradient(135deg, #818cf8, #a78bfa)', borderRadius: 3 }} />
          </div>
        ))}
      </div>

      <SectionLabel>Radius</SectionLabel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {radii.map(([name, v, use]) => (
          <div
            key={name}
            style={{
              padding: 20,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                background: 'var(--surface-high)',
                border: '1px solid var(--border)',
                borderRadius: v,
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>radius-{name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                {v === 999 ? 'pill' : `${v}px`}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{use}</div>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
};

/* =============================================================
   BOTTOM NAV
   ============================================================= */

// Material Symbols-style line icons, hand-drawn to match
const NavIcon = ({ name, filled = false, color = 'currentColor', size = 24 }) => {
  const stroke = { fill: 'none', stroke: color, strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const fill   = { fill: color, stroke: 'none' };

  switch (name) {
    case 'home': // material: cottage / home
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          {filled ? (
            <path {...fill} d="M12 3.2 3.5 10v9.4c0 .9.7 1.6 1.6 1.6H9v-6.6h6V21h3.9c.9 0 1.6-.7 1.6-1.6V10L12 3.2z" />
          ) : (
            <path {...stroke} d="M3.6 10.2 12 3.5l8.4 6.7v9c0 .8-.7 1.4-1.5 1.4H15v-7H9v7H5.1c-.8 0-1.5-.6-1.5-1.4v-9z" />
          )}
        </svg>
      );
    case 'history': // material: timeline
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <path {...stroke} d="M3 17l4-5 4 3 4-7 6 4" />
          {filled && <>
            <circle {...fill} cx="3" cy="17" r="1.6" />
            <circle {...fill} cx="7" cy="12" r="1.6" />
            <circle {...fill} cx="11" cy="15" r="1.6" />
            <circle {...fill} cx="15" cy="8" r="1.6" />
            <circle {...fill} cx="21" cy="12" r="1.6" />
          </>}
        </svg>
      );
    case 'logbook': // material: edit_note / list_alt
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          {filled ? (
            <>
              <path {...fill} d="M5 3.5h11l3.5 3.5v12.5c0 .8-.7 1.5-1.5 1.5h-13c-.8 0-1.5-.7-1.5-1.5v-15c0-.8.7-1.5 1.5-1.5z" opacity="0.18" />
              <path {...stroke} d="M4 4.5v15c0 .8.7 1.5 1.5 1.5h13c.8 0 1.5-.7 1.5-1.5V7.5L16 4H5.5C4.7 4 4 3.7 4 4.5z" />
              <path {...stroke} d="M8 11h8M8 15h5" />
            </>
          ) : (
            <>
              <path {...stroke} d="M4 4.5v15c0 .8.7 1.5 1.5 1.5h13c.8 0 1.5-.7 1.5-1.5V7.5L16 4H5.5C4.7 4 4 3.7 4 4.5z" />
              <path {...stroke} d="M8 11h8M8 15h5" />
            </>
          )}
        </svg>
      );
    case 'settings': // material: tune
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <path {...stroke} d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h5M13 12h7" />
          {filled ? (
            <>
              <circle {...fill} cx="15" cy="7" r="2" />
              <circle {...fill} cx="9" cy="17" r="2" />
              <circle {...fill} cx="11" cy="12" r="2" />
            </>
          ) : (
            <>
              <circle {...stroke} cx="15" cy="7" r="2" />
              <circle {...stroke} cx="9" cy="17" r="2" />
              <circle {...stroke} cx="11" cy="12" r="2" />
            </>
          )}
        </svg>
      );
    default: return null;
  }
};

const BottomNav = ({ theme = 'dark', active = 'home' }) => {
  const items = [
    { id: 'home',     label: 'Home' },
    { id: 'history',  label: 'History' },
    { id: 'logbook',  label: 'Logbook' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <Frame theme={theme} padding={0} style={{ display: 'flex', flexDirection: 'column' }}>
      {/* fake screen content above */}
      <div style={{ flex: 1, padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <SectionLabel>{theme === 'dark' ? 'Bottom nav · dark' : 'Bottom nav · light'}</SectionLabel>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span className="num" style={{ fontFamily: 'var(--font-mono)', fontSize: 56, fontWeight: 500, letterSpacing: '-0.02em' }}>
            74.2
          </span>
          <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>kg trend</span>
        </div>
        <div
          style={{
            height: 140,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <svg viewBox="0 0 300 140" preserveAspectRatio="none" width="100%" height="100%">
            <path d="M 10 60 L 40 70 L 60 50 L 90 90 L 120 70 L 150 100 L 180 80 L 220 105 L 260 95 L 290 110"
              fill="none" stroke={theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'} strokeWidth="1.5" />
            <path d="M 10 70 C 60 80, 120 92, 290 105"
              fill="none" stroke="url(#navGrad)" strokeWidth="2.5" strokeLinecap="round" />
            <defs>
              <linearGradient id="navGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#818cf8" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Nav bar */}
      <div
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          paddingTop: 8,
          paddingBottom: 28, // gesture nav safe area
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {items.map(it => {
            const isActive = it.id === active;
            return (
              <div
                key={it.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  padding: '8px 0 6px',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    height: 32,
                    width: 64,
                    borderRadius: 'var(--radius-pill)',
                    background: isActive ? 'var(--accent-tint)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 200ms ease',
                  }}
                >
                  {isActive ? (
                    <span style={{ display: 'inline-flex', position: 'relative' }}>
                      <NavIcon
                        name={it.id}
                        filled
                        size={22}
                        color="url(#activeGrad)"
                      />
                      {/* gradient stroke trick */}
                      <svg width="0" height="0" style={{ position: 'absolute' }}>
                        <defs>
                          <linearGradient id="activeGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stopColor="#818cf8" />
                            <stop offset="1" stopColor="#a78bfa" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </span>
                  ) : (
                    <NavIcon name={it.id} size={22} color="var(--text-muted)" />
                  )}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                    letterSpacing: '0.01em',
                  }}
                >
                  {it.label}
                </div>
              </div>
            );
          })}
        </div>
        {/* gesture handle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <div style={{ width: 108, height: 4, borderRadius: 2, background: theme === 'dark' ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.45)' }} />
        </div>
      </div>
    </Frame>
  );
};

/* =============================================================
   APP ICON BOARD
   ============================================================= */

const IconBoard = () => (
  <Frame theme="dark" padding={40}>
    <SectionLabel>App icon · trend line motif</SectionLabel>

    {/* Hero icon */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 32,
        alignItems: 'center',
        marginBottom: 40,
        padding: 32,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ filter: 'drop-shadow(0 18px 40px rgba(129,140,248,0.35))' }}>
          <SkalioIcon size={280} radius={68} />
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Concept
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, marginTop: 8, lineHeight: 1.3 }}>
          Two lines: the noise of daily readings, and the truth running through them.
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 16, lineHeight: 1.55 }}>
          A jagged path traces what the scale says each morning. A confident line cuts beneath it — the trend, what's actually happening. A single endpoint dot anchors the present moment.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>
          <div>· No literal scales, dumbbells, or food</div>
          <div>· Adaptive-icon safe zone respected (66/108)</div>
          <div>· Reads at 48px and 512px</div>
        </div>
      </div>
    </div>

    {/* Size matrix */}
    <SectionLabel>Size matrix</SectionLabel>
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 32,
        marginBottom: 40,
        padding: '32px 24px',
        background: 'var(--surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
      }}
    >
      {[
        { label: '512', size: 192 },
        { label: '192', size: 96 },
        { label: '96',  size: 64 },
        { label: '48',  size: 48 },
        { label: '24',  size: 24, glyphOnly: true },
      ].map(({ label, size, glyphOnly }) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <SkalioIcon size={size} radius={size * 0.22} />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{label}px</div>
        </div>
      ))}
    </div>

    {/* Variants */}
    <SectionLabel>Variants</SectionLabel>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {[
        { theme: 'gradient', label: 'Primary · gradient' },
        { theme: 'dark',     label: 'Dark · monochrome' },
        { theme: 'light',    label: 'Light · monochrome' },
      ].map(v => (
        <div
          key={v.theme}
          style={{
            padding: 24,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <SkalioIcon size={120} radius={28} theme={v.theme} />
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{v.label}</div>
        </div>
      ))}
    </div>
  </Frame>
);

/* =============================================================
   COVER
   ============================================================= */

const Cover = () => (
  <Frame theme="dark" padding={48} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <SkalioIcon size={56} radius={14} />
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Design system v0.1
        </div>
        <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.01em' }}>Skalio</div>
      </div>
    </div>

    <div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 500,
          letterSpacing: '-0.025em',
          lineHeight: 1.05,
          maxWidth: 720,
        }}
      >
        A calm, honest companion for what your weight is{' '}
        <span
          style={{
            background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          actually
        </span>{' '}
        doing.
      </div>
      <div style={{ fontSize: 16, color: 'var(--text-secondary)', marginTop: 24, maxWidth: 600, lineHeight: 1.55 }}>
        Foundation tokens, type, spacing, navigation, and identity for an Android weight-trend tracker. Material 3, dark- and light-themed, designed to disappear into a daily ritual.
      </div>
    </div>

    <div style={{ display: 'flex', gap: 32, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
      <div>01 · Color</div>
      <div>02 · Type</div>
      <div>03 · Spacing</div>
      <div>04 · Navigation</div>
      <div>05 · Identity</div>
    </div>
  </Frame>
);

/* =============================================================
   APP
   ============================================================= */

const App = () => (
  <>
    <DCSection id="overview" title="Skalio · Design System">
      <DCArtboard id="cover" label="Cover" width={1200} height={720}>
        <Cover />
      </DCArtboard>
    </DCSection>

    <DCSection id="color" title="01 · Color tokens">
      <DCArtboard id="color-dark" label="Dark theme" width={900} height={780}>
        <ColorBoard theme="dark" />
      </DCArtboard>
      <DCArtboard id="color-light" label="Light theme" width={900} height={780}>
        <ColorBoard theme="light" />
      </DCArtboard>
    </DCSection>

    <DCSection id="type" title="02 · Type scale">
      <DCArtboard id="type" label="DM Sans + DM Mono" width={1200} height={1100}>
        <TypeBoard />
      </DCArtboard>
    </DCSection>

    <DCSection id="spacing" title="03 · Spacing & radius">
      <DCArtboard id="spacing" label="Spacing & radius tokens" width={900} height={1000}>
        <SpacingBoard />
      </DCArtboard>
    </DCSection>

    <DCSection id="nav" title="04 · Bottom navigation">
      <DCArtboard id="nav-dark"  label="Dark · Home active"     width={420} height={780}>
        <BottomNav theme="dark" active="home" />
      </DCArtboard>
      <DCArtboard id="nav-light" label="Light · History active" width={420} height={780}>
        <BottomNav theme="light" active="history" />
      </DCArtboard>
      <DCArtboard id="nav-dark2" label="Dark · Logbook active"  width={420} height={780}>
        <BottomNav theme="dark" active="logbook" />
      </DCArtboard>
    </DCSection>

    <DCSection id="icon" title="05 · App icon">
      <DCArtboard id="icon" label="Trend line motif" width={1100} height={1100}>
        <IconBoard />
      </DCArtboard>
    </DCSection>
  </>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
