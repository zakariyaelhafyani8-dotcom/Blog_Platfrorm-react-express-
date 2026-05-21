/* ═══════════════════════════════════════════════════════════
   VERBA DESIGN TOKENS & THEME CONFIGURATION
   Use this file to maintain consistent design values across your app
   ═══════════════════════════════════════════════════════════ */

export const designTokens = {
  // ─────────── COLORS ───────────
  colors: {
    // Dark Theme (default)
    dark: {
      bg: '#0a0a0f',
      surface: '#111118',
      surface2: '#1a1a24',
      border: 'rgba(255, 255, 255, 0.07)',
      border2: 'rgba(255, 255, 255, 0.12)',
      text: '#f0eeea',
      textMuted: '#7a7890',
      textSubtle: '#4a4860',
      
      // Accents
      accent: '#e8c547',      // Gold/Yellow
      accent2: '#7c6fff',     // Purple
      accent3: '#ff6b6b',     // Red/Coral
      accent4: '#4ecdc4',     // Teal
      accent5: '#a8ff78',     // Green
      accentGlow: 'rgba(232, 197, 71, 0.15)',
    },
    
    // Light Theme (optional)
    light: {
      bg: '#fafafa',
      surface: '#ffffff',
      surface2: '#f5f5f5',
      border: 'rgba(0, 0, 0, 0.08)',
      border2: 'rgba(0, 0, 0, 0.12)',
      text: '#0a0a0f',
      textMuted: '#6b6b7f',
      textSubtle: '#9b9baf',
      
      // Accents (same as dark)
      accent: '#e8c547',
      accent2: '#7c6fff',
      accent3: '#ff6b6b',
      accent4: '#4ecdc4',
      accent5: '#a8ff78',
      accentGlow: 'rgba(232, 197, 71, 0.2)',
    },
    
    // Semantic colors
    success: '#4ade80',
    warning: '#fbbf24',
    error: '#ef4444',
    info: '#3b82f6',
  },

  // ─────────── TYPOGRAPHY ───────────
  typography: {
    fonts: {
      display: "'Playfair Display', Georgia, serif",
      body: "'DM Sans', system-ui, sans-serif",
      mono: "'DM Mono', 'Courier New', monospace",
    },
    
    fontSizes: {
      xs: '11px',
      sm: '13px',
      base: '15px',
      md: '16px',
      lg: '18px',
      xl: '22px',
      '2xl': '26px',
      '3xl': '32px',
      '4xl': '42px',
      '5xl': '54px',
    },
    
    fontWeights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      black: 900,
    },
    
    lineHeights: {
      tight: 1.1,
      snug: 1.3,
      normal: 1.6,
      relaxed: 1.7,
    },
    
    letterSpacing: {
      tight: '-0.03em',
      normal: '-0.01em',
      wide: '0.05em',
      wider: '0.08em',
      widest: '0.15em',
    },
  },

  // ─────────── SPACING ───────────
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
    '4xl': '80px',
    '5xl': '120px',
  },

  // ─────────── BORDER RADIUS ───────────
  radius: {
    none: '0',
    sm: '2px',
    base: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '100px',
    circle: '50%',
  },

  // ─────────── SHADOWS ───────────
  shadows: {
    sm: '0 2px 8px rgba(0, 0, 0, 0.2)',
    base: '0 4px 16px rgba(0, 0, 0, 0.25)',
    md: '0 8px 24px rgba(0, 0, 0, 0.3)',
    lg: '0 20px 60px rgba(0, 0, 0, 0.4)',
    xl: '0 32px 80px rgba(0, 0, 0, 0.5)',
    accent: '0 8px 24px rgba(232, 197, 71, 0.15)',
    inner: 'inset 0 2px 8px rgba(0, 0, 0, 0.2)',
    none: 'none',
  },

  // ─────────── TRANSITIONS ───────────
  transitions: {
    fast: '0.15s ease',
    base: '0.2s ease',
    smooth: '0.3s cubic-bezier(0.22, 1, 0.36, 1)',
    bounce: '0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    slow: '0.5s ease',
  },

  // ─────────── Z-INDEX ───────────
  zIndex: {
    base: 1,
    dropdown: 10,
    sticky: 20,
    fixed: 30,
    modalBackdrop: 40,
    modal: 50,
    popover: 60,
    tooltip: 70,
  },

  // ─────────── BREAKPOINTS ───────────
  breakpoints: {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // ─────────── GRADIENTS ───────────
  gradients: {
    purple: 'linear-gradient(135deg, #7c6fff, #e8c547)',
    blue: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    dark: 'linear-gradient(135deg, #0d1117 0%, #1c2333 50%, #21262d 100%)',
    red: 'linear-gradient(135deg, #1a0a0a 0%, #2d1515 50%, #1a0a1a 100%)',
    teal: 'linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%)',
    green: 'linear-gradient(135deg, #0a1a0a 0%, #1a2d1a 50%, #0a1a0a 100%)',
    mesh: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(124, 111, 255, 0.08) 0%, transparent 60%)',
    shimmer: 'linear-gradient(90deg, var(--surface) 0%, var(--surface2) 50%, var(--surface) 100%)',
  },
};

// ─────────── THEME HELPERS ───────────

/**
 * Generate CSS variables from design tokens
 * Usage: Add this to your root CSS or inject via JS
 */
export function generateCSSVariables(theme = 'dark') {
  const colors = designTokens.colors[theme];
  const { typography, spacing, radius, shadows, transitions } = designTokens;

  return `
    /* Colors */
    --bg: ${colors.bg};
    --surface: ${colors.surface};
    --surface2: ${colors.surface2};
    --border: ${colors.border};
    --border2: ${colors.border2};
    --text: ${colors.text};
    --text-muted: ${colors.textMuted};
    --text-subtle: ${colors.textSubtle};
    --accent: ${colors.accent};
    --accent2: ${colors.accent2};
    --accent3: ${colors.accent3};
    --accent4: ${colors.accent4};
    --accent5: ${colors.accent5};
    --accent-glow: ${colors.accentGlow};

    /* Typography */
    --font-display: ${typography.fonts.display};
    --font-body: ${typography.fonts.body};
    --font-mono: ${typography.fonts.mono};

    /* Spacing */
    --space-xs: ${spacing.xs};
    --space-sm: ${spacing.sm};
    --space-md: ${spacing.md};
    --space-lg: ${spacing.lg};
    --space-xl: ${spacing.xl};
    --space-2xl: ${spacing['2xl']};
    --space-3xl: ${spacing['3xl']};

    /* Radius */
    --radius: ${radius.sm};
    --radius-md: ${radius.md};
    --radius-lg: ${radius.lg};
    --radius-xl: ${radius.xl};
    --radius-full: ${radius.full};

    /* Shadows */
    --shadow-sm: ${shadows.sm};
    --shadow-md: ${shadows.md};
    --shadow-lg: ${shadows.lg};
    --shadow-accent: ${shadows.accent};

    /* Transitions */
    --transition-fast: ${transitions.fast};
    --transition-base: ${transitions.base};
    --transition-smooth: ${transitions.smooth};
    --transition-bounce: ${transitions.bounce};
  `;
}

/**
 * React Hook to access design tokens
 * Usage: const { colors, spacing } = useDesignTokens('dark');
 */
export function useDesignTokens(theme = 'dark') {
  return {
    colors: designTokens.colors[theme],
    ...designTokens,
  };
}

/**
 * Utility to create responsive values
 * Usage: responsive({ base: '16px', md: '24px', lg: '32px' })
 */
export function responsive(values) {
  const { breakpoints } = designTokens;
  let styles = values.base || values;

  if (typeof values === 'object') {
    Object.keys(values).forEach(key => {
      if (key !== 'base' && breakpoints[key]) {
        styles += `
          @media (min-width: ${breakpoints[key]}) {
            ${values[key]}
          }
        `;
      }
    });
  }

  return styles;
}

/**
 * Get color with opacity
 * Usage: getColorWithOpacity('#e8c547', 0.5) -> rgba(232, 197, 71, 0.5)
 */
export function getColorWithOpacity(hex, opacity) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// ─────────── COMPONENT STYLE PRESETS ───────────

export const componentStyles = {
  // Card styles
  card: {
    base: {
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-lg)',
      transition: 'all var(--transition-smooth)',
    },
    hoverable: {
      ':hover': {
        background: 'var(--surface2)',
        borderColor: 'var(--border2)',
        transform: 'translateY(-4px)',
        boxShadow: 'var(--shadow-lg)',
      },
    },
  },

  // Button styles
  button: {
    base: {
      border: 'none',
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '14px',
      padding: '9px 20px',
      borderRadius: 'var(--radius-full)',
      cursor: 'pointer',
      transition: 'all var(--transition-base)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
    },
    primary: {
      background: 'var(--accent)',
      color: '#000',
    },
    secondary: {
      background: 'var(--accent2)',
      color: '#fff',
    },
    ghost: {
      background: 'transparent',
      border: '1px solid var(--border)',
      color: 'var(--text-muted)',
    },
  },

  // Input styles
  input: {
    base: {
      width: '100%',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '10px 14px',
      color: 'var(--text)',
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      outline: 'none',
      transition: 'border-color var(--transition-base)',
    },
    focused: {
      borderColor: 'var(--accent)',
    },
  },

  // Glass effect
  glass: {
    background: 'rgba(17, 17, 24, 0.75)',
    backdropFilter: 'blur(20px)',
    border: '1px solid var(--border)',
  },
};

// ─────────── ANIMATION PRESETS ───────────

export const animations = {
  fadeUp: 'fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
  fadeIn: 'fadeIn 0.4s ease both',
  slideIn: 'slideIn 0.4s ease both',
  slideInRight: 'slideInRight 0.4s ease both',
  scaleIn: 'scaleIn 0.3s ease both',
  float: 'float 3s ease-in-out infinite',
  spin: 'spin 2s linear infinite',
  shimmer: 'shimmer 2s ease-in-out infinite',
  pulseRing: 'pulse-ring 1.5s ease-out infinite',
  glowPulse: 'glowPulse 2s ease-in-out infinite',
};

// ─────────── EXPORT ALL ───────────

export default {
  tokens: designTokens,
  generateCSSVariables,
  useDesignTokens,
  responsive,
  getColorWithOpacity,
  componentStyles,
  animations,
};