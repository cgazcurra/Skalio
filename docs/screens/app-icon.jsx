/* Skalio app icon — abstract trend line metaphor.
   Jagged daily reading + smooth running average cutting through. */

const SkalioIcon = ({ size = 192, radius, theme = 'gradient', glyph = true }) => {
  const r = radius ?? size * 0.22;          // ~22% — Android adaptive-icon safe
  const id = React.useId().replace(/:/g, '');

  // Path geometry on a 100×100 viewBox
  // Jagged daily readings — slightly noisy descent
  const jagged = "M 14 38 L 24 44 L 32 34 L 41 50 L 49 42 L 57 56 L 66 48 L 75 62 L 86 56";
  // Smooth average — gentle descending curve through the middle
  const smooth = "M 14 44 C 32 50, 50 54, 86 60";

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', borderRadius: r }}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id={`gd-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a1b2e" />
          <stop offset="100%" stopColor="#0e0f13" />
        </linearGradient>
      </defs>

      {/* Background tile */}
      {theme === 'gradient' && <rect width="100" height="100" fill={`url(#g-${id})`} />}
      {theme === 'light'    && <rect width="100" height="100" fill="#ffffff" />}
      {theme === 'dark'     && <rect width="100" height="100" fill={`url(#gd-${id})`} />}

      {glyph && (
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Jagged daily readings */}
          <path
            d={jagged}
            stroke={theme === 'light' ? '#a78bfa' : 'rgba(255,255,255,0.42)'}
            strokeWidth="3"
          />
          {/* Smooth trend cutting through */}
          <path
            d={smooth}
            stroke={theme === 'light' ? '#818cf8' : '#ffffff'}
            strokeWidth="5"
          />
          {/* Endpoint dot — "today" */}
          <circle
            cx="86" cy="60" r="3.6"
            fill={theme === 'light' ? '#818cf8' : '#ffffff'}
          />
        </g>
      )}
    </svg>
  );
};

window.SkalioIcon = SkalioIcon;
