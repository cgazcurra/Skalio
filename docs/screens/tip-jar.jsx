/* global React */
const { useState } = React;

/* ────────────────────────────────────────────────────────────
   Skalio · Support (Tip Jar) — Android Material 3, dark theme
   Warm, low-pressure. NOT a paywall.
   ──────────────────────────────────────────────────────────── */

/* ── Phone shell (same chrome as Settings / Edit Entry) ──── */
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

const TopBar = ({ title = 'Support Skalio' }) => (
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
      {title}
    </div>
  </div>
);

const GestureBar = () => (
  <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <div style={{ width: 108, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.55)' }} />
  </div>
);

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

/* ── Warm tone tokens (only used on this screen) ─────────── */
/*  Slightly warmer than --surface (#16181f). Adds a peach/amber
    cast without breaking from the cool-neutral base palette.    */
const WARM = {
  card:        '#221c1a',
  cardHi:      '#2a2320',
  border:      '#322a26',
  warmText:    '#e8d7c8',
  warmMuted:   '#a59387',
};

/* ── Developer avatar (placeholder illustration) ─────────── */
/*  Geometric placeholder — soft warm gradient circle with a
    simple silhouette. Reads as "developer photo goes here"
    without pretending to be a real person.                    */
const Avatar = () => (
  <div style={{
    width: 72, height: 72, borderRadius: '50%',
    position: 'relative', flexShrink: 0,
    background: 'radial-gradient(circle at 30% 25%, #e8b893 0%, #c88161 55%, #8a4b35 100%)',
    boxShadow:
      '0 0 0 1px rgba(255,255,255,0.06), ' +
      '0 0 0 4px rgba(34,28,26,1), ' +
      '0 0 0 5px rgba(232,184,147,0.18), ' +
      '0 12px 28px -10px rgba(0,0,0,0.55)',
    overflow: 'hidden',
  }}>
    {/* simple geometric silhouette — head + shoulders */}
    <svg viewBox="0 0 72 72" width="72" height="72" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="silG" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a3324" stopOpacity="0.55"/>
          <stop offset="1" stopColor="#3d2118" stopOpacity="0.85"/>
        </linearGradient>
      </defs>
      <circle cx="36" cy="29" r="11" fill="url(#silG)"/>
      <path d="M12 72 C 14 54 24 46 36 46 C 48 46 58 54 60 72 Z" fill="url(#silG)"/>
    </svg>
    {/* tiny "photo" corner mark, mono — signals "placeholder" */}
    <div style={{
      position: 'absolute', right: 4, bottom: 4,
      width: 16, height: 16, borderRadius: 4,
      background: 'rgba(0,0,0,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-mono)', fontSize: 8, fontWeight: 500,
      color: 'rgba(255,255,255,0.7)', letterSpacing: '0.06em',
    }}>
      JS
    </div>
  </div>
);

/* ── Developer message card ──────────────────────────────── */
const MessageCard = () => (
  <div style={{
    margin: '0 20px',
    padding: '20px 20px 22px',
    borderRadius: 22,
    background: `linear-gradient(160deg, ${WARM.cardHi} 0%, ${WARM.card} 100%)`,
    border: `1px solid ${WARM.border}`,
    boxShadow:
      '0 0 0 1px rgba(232,184,147,0.04), ' +
      '0 18px 40px -22px rgba(0,0,0,0.6)',
    position: 'relative', overflow: 'hidden',
  }}>
    {/* subtle warm glow in top-right corner */}
    <div style={{
      position: 'absolute', right: -60, top: -80,
      width: 200, height: 200, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(232,184,147,0.12) 0%, transparent 70%)',
      pointerEvents: 'none',
    }} />

    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
      <Avatar />
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: 15.5, fontWeight: 600, letterSpacing: '-0.01em',
          color: WARM.warmText,
        }}>
          Jamie Sutter
        </div>
        <div style={{
          marginTop: 3,
          fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 500,
          letterSpacing: '0.18em', textTransform: 'uppercase',
          color: WARM.warmMuted,
        }}>
          Solo developer · Skalio
        </div>
      </div>
    </div>

    <p style={{
      margin: 0, fontSize: 14.5, lineHeight: 1.6,
      color: WARM.warmText, opacity: 0.92,
      letterSpacing: '-0.003em', textWrap: 'pretty',
    }}>
      Hi — I'm Jamie, the solo developer behind Skalio. I built this because I was
      frustrated with apps that made me anxious about the scale.
      <br/><br/>
      If Skalio has helped you, a coffee means a lot. No pressure — the app is
      fully free either way.
    </p>
  </div>
);

/* ── Tip card ────────────────────────────────────────────── */
const TipCard = ({ emoji, label, price, selected, onClick }) => (
  <button
    onClick={onClick}
    style={{
      flex: 1, minWidth: 0,
      background: selected ? WARM.cardHi : WARM.card,
      border: `1.5px solid ${selected ? 'transparent' : WARM.border}`,
      borderRadius: 20,
      padding: '20px 12px 16px',
      cursor: 'pointer',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      position: 'relative',
      transition: 'background 160ms ease, transform 160ms ease',
      transform: selected ? 'translateY(-2px)' : 'none',
      fontFamily: 'var(--font-sans)',
      // selected: soft glow border via outer box-shadow
      boxShadow: selected
        ? '0 0 0 1.5px rgba(167,139,250,0.85), ' +
          '0 0 0 5px rgba(129,140,248,0.18), ' +
          '0 16px 32px -12px rgba(129,140,248,0.55)'
        : '0 6px 18px -10px rgba(0,0,0,0.5)',
    }}
  >
    {/* selected check pip, top-right */}
    {selected && (
      <div style={{
        position: 'absolute', top: 10, right: 10,
        width: 20, height: 20, borderRadius: 10,
        background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 2px 6px rgba(129,140,248,0.5)',
      }}>
        <svg width="11" height="11" viewBox="0 0 12 12">
          <path d="M2.5 6.2 L5 8.5 L9.5 3.5" fill="none" stroke="#fff"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    )}

    <div style={{
      fontSize: 44, lineHeight: 1, marginTop: 4, marginBottom: 2,
      // emoji benefit from a tiny drop-shadow on dark
      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.35))',
    }}>
      {emoji}
    </div>
    <div style={{
      fontSize: 13.5, fontWeight: 500,
      color: 'var(--text-primary)',
      letterSpacing: '-0.005em',
    }}>
      {label}
    </div>
    <div style={{
      fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
      color: selected ? 'var(--accent-text)' : 'var(--text-muted)',
      letterSpacing: '0.02em',
      fontVariantNumeric: 'tabular-nums',
    }}>
      ${price}
    </div>
  </button>
);

/* ── Tip button (full width, indigo gradient) ────────────── */
const TipButton = ({ enabled, amount }) => (
  <button
    disabled={!enabled}
    style={{
      height: 56, width: '100%',
      border: 'none', borderRadius: 18,
      background: enabled
        ? 'linear-gradient(135deg, #818cf8, #a78bfa)'
        : 'rgba(255,255,255,0.05)',
      color: enabled ? '#fff' : 'var(--text-muted)',
      fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
      letterSpacing: '0.005em',
      cursor: enabled ? 'pointer' : 'default',
      boxShadow: enabled
        ? '0 12px 36px -10px rgba(129,140,248,0.7), 0 2px 6px rgba(0,0,0,0.3)'
        : 'none',
      border: enabled ? 'none' : '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      transition: 'background 180ms ease, color 180ms ease',
    }}
  >
    {enabled
      ? <>
          <span>Send tip</span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 500,
            opacity: 0.85, padding: '2px 8px', borderRadius: 8,
            background: 'rgba(255,255,255,0.16)',
          }}>${amount}</span>
        </>
      : <span>Choose a tip</span>}
  </button>
);

/* ── The default support screen ──────────────────────────── */
const Support = ({
  selected = null,        // null | 'coffee' | 'pizza' | 'celebrate'
  label = 'Support',
}) => {
  const tips = [
    { id: 'coffee',    emoji: '☕', name: 'Coffee',    price: '1.99' },
    { id: 'pizza',     emoji: '🍕', name: 'Pizza',     price: '4.99' },
    { id: 'celebrate', emoji: '🎉', name: 'Celebrate', price: '9.99' },
  ];
  const current = tips.find(t => t.id === selected);
  return (
    <Phone label={label}>
      <StatusBar />
      <TopBar />

      <div style={{
        flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column',
        gap: 24, paddingTop: 4, paddingBottom: 16,
      }}>
        <MessageCard />

        {/* tips row */}
        <div style={{ padding: '0 20px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 500,
            paddingLeft: 4, marginBottom: 12,
          }}>
            Pick a tip
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {tips.map(t => (
              <TipCard
                key={t.id}
                emoji={t.emoji}
                label={t.name}
                price={t.price}
                selected={selected === t.id}
              />
            ))}
          </div>
        </div>

        <div style={{ flex: 1, minHeight: 8 }} />

        {/* button + disclaimer */}
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TipButton enabled={!!current} amount={current?.price} />
          <p style={{
            margin: 0, fontSize: 12.5, lineHeight: 1.55,
            color: 'var(--text-muted)',
            textAlign: 'center', textWrap: 'pretty',
            padding: '0 12px',
          }}>
            No features are locked behind tips. This is purely optional.
          </p>
        </div>
      </div>

      <GestureBar />
    </Phone>
  );
};

/* ── Thank-you state ─────────────────────────────────────── */
const HeartMark = () => (
  <div style={{
    width: 132, height: 132, margin: '0 auto', position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    {/* warm halo */}
    <div style={{
      position: 'absolute', inset: -30,
      background:
        'radial-gradient(circle, rgba(232,184,147,0.28) 0%, ' +
        'rgba(167,139,250,0.14) 40%, transparent 75%)',
      filter: 'blur(2px)',
      animation: 'pulse 2.4s ease-in-out infinite',
    }} />
    {/* expanding rings */}
    <div style={{
      position: 'absolute', width: 132, height: 132, borderRadius: '50%',
      border: '1px solid rgba(232,184,147,0.25)',
      animation: 'ringExpand 2.4s ease-out infinite',
    }} />
    <div style={{
      position: 'absolute', width: 132, height: 132, borderRadius: '50%',
      border: '1px solid rgba(167,139,250,0.20)',
      animation: 'ringExpand 2.4s ease-out 0.8s infinite',
    }} />

    {/* heart emoji — big, with shadow */}
    <div style={{
      fontSize: 92, lineHeight: 1, position: 'relative',
      filter: 'drop-shadow(0 8px 24px rgba(232,184,147,0.45))',
      animation: 'beat 1.6s ease-in-out infinite',
    }}>
      💛
    </div>

    <style>{`
      @keyframes beat {
        0%, 100% { transform: scale(1); }
        12%      { transform: scale(1.12); }
        24%      { transform: scale(1); }
        36%      { transform: scale(1.08); }
        48%      { transform: scale(1); }
      }
      @keyframes pulse {
        0%, 100% { opacity: 0.7; transform: scale(1); }
        50%      { opacity: 1;   transform: scale(1.08); }
      }
      @keyframes ringExpand {
        0%   { transform: scale(0.75); opacity: 0.8; }
        100% { transform: scale(1.35); opacity: 0; }
      }
    `}</style>
  </div>
);

const ThankYou = ({ amount = '1.99', tipName = 'Coffee', tipEmoji = '☕', label = 'Thank you' }) => (
  <Phone label={label}>
    <StatusBar />
    <TopBar title="" />

    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      padding: '0 28px',
    }}>
      <div style={{ flex: 0.4 }} />

      <HeartMark />

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <h1 style={{
          margin: 0, fontSize: 30, fontWeight: 600,
          letterSpacing: '-0.025em', lineHeight: 1.15,
          color: 'var(--text-primary)',
        }}>
          Thank you so much.
        </h1>
        <p style={{
          marginTop: 12, marginBottom: 0,
          fontSize: 15.5, lineHeight: 1.55,
          color: 'var(--text-secondary)',
          textWrap: 'pretty',
          maxWidth: 300, marginLeft: 'auto', marginRight: 'auto',
        }}>
          It genuinely helps. Every tip lets me spend another evening making
          Skalio a little better.
        </p>
      </div>

      {/* tiny receipt — quiet, warm */}
      <div style={{
        marginTop: 28,
        alignSelf: 'center',
        display: 'inline-flex', alignItems: 'center', gap: 10,
        padding: '10px 16px',
        background: WARM.card,
        border: `1px solid ${WARM.border}`,
        borderRadius: 999,
      }}>
        <span style={{ fontSize: 18, lineHeight: 1 }}>{tipEmoji}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 12.5,
          letterSpacing: '0.04em',
          color: WARM.warmText,
        }}>
          {tipName} · ${amount}
        </span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Back button */}
      <div style={{ paddingBottom: 16 }}>
        <button style={{
          height: 56, width: '100%',
          border: '1px solid var(--border)',
          borderRadius: 18,
          background: 'transparent',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
          letterSpacing: '0.005em', cursor: 'pointer',
        }}>
          Back to Skalio
        </button>
      </div>
    </div>

    <GestureBar />
  </Phone>
);

Object.assign(window, { Support, ThankYou });
