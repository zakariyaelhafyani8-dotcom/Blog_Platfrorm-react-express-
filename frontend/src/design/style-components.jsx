import React from 'react';

/* ═══════════════════════════════════════════════════════════
   VERBA DESIGN SYSTEM - REACT COMPONENTS
   Reusable styled components extracted from the blog platform
   ═══════════════════════════════════════════════════════════ */

// ─────────── BUTTONS ───────────

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  icon, 
  iconPosition = 'right',
  ...props 
}) => {
  const baseStyles = {
    border: 'none',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    cursor: 'pointer',
    letterSpacing: '-0.01em',
    transition: 'all var(--transition-base)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    borderRadius: 'var(--radius-full)',
  };

  const variants = {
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
    outline: {
      background: 'transparent',
      border: '1px solid var(--accent)',
      color: 'var(--accent)',
    },
  };

  const sizes = {
    sm: { fontSize: 13, padding: '6px 16px' },
    md: { fontSize: 14, padding: '9px 20px' },
    lg: { fontSize: 15, padding: '12px 28px' },
  };

  const handleHover = (e, isEntering) => {
    if (variant === 'primary') {
      e.target.style.transform = isEntering ? 'translateY(-1px)' : 'none';
      e.target.style.boxShadow = isEntering ? 'var(--shadow-accent)' : 'none';
    } else if (variant === 'ghost') {
      e.target.style.borderColor = isEntering ? 'var(--accent)' : 'var(--border)';
      e.target.style.color = isEntering ? 'var(--accent)' : 'var(--text-muted)';
    } else if (variant === 'secondary') {
      e.target.style.opacity = isEntering ? 0.85 : 1;
    }
  };

  return (
    <button
      style={{ ...baseStyles, ...variants[variant], ...sizes[size] }}
      onMouseEnter={(e) => handleHover(e, true)}
      onMouseLeave={(e) => handleHover(e, false)}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
};

// ─────────── CARD ───────────

export const Card = ({ 
  children, 
  hoverable = true, 
  className = '', 
  style = {},
  ...props 
}) => {
  const [hovered, setHovered] = React.useState(false);

  const baseStyles = {
    background: hovered && hoverable ? 'var(--surface2)' : 'var(--surface)',
    border: `1px solid ${hovered && hoverable ? 'var(--border2)' : 'var(--border)'}`,
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--space-lg)',
    transition: 'all var(--transition-smooth)',
    transform: hovered && hoverable ? 'translateY(-4px)' : 'none',
    boxShadow: hovered && hoverable ? 'var(--shadow-lg)' : 'none',
  };

  return (
    <div
      className={className}
      style={{ ...baseStyles, ...style }}
      onMouseEnter={() => hoverable && setHovered(true)}
      onMouseLeave={() => hoverable && setHovered(false)}
      {...props}
    >
      {children}
    </div>
  );
};

// ─────────── INPUT ───────────

export const Input = ({ 
  placeholder, 
  icon, 
  iconPosition = 'left',
  style = {},
  ...props 
}) => {
  const [focused, setFocused] = React.useState(false);

  const containerStyles = {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--surface)',
    border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius: 8,
    padding: '10px 14px',
    gap: 10,
    transition: 'border-color var(--transition-base)',
  };

  const inputStyles = {
    background: 'none',
    border: 'none',
    outline: 'none',
    color: 'var(--text)',
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    flex: 1,
    width: '100%',
  };

  return (
    <div style={{ ...containerStyles, ...style }}>
      {icon && iconPosition === 'left' && icon}
      <input
        placeholder={placeholder}
        style={inputStyles}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {icon && iconPosition === 'right' && icon}
    </div>
  );
};

// ─────────── BADGE ───────────

export const Badge = ({ children, variant = 'accent', ...props }) => {
  const variants = {
    accent: { background: 'var(--accent)', color: '#000' },
    accent2: { background: 'var(--accent2)', color: '#fff' },
    accent3: { background: 'var(--accent3)', color: '#fff' },
    accent4: { background: 'var(--accent4)', color: '#000' },
    accent5: { background: 'var(--accent5)', color: '#000' },
  };

  const baseStyles = {
    display: 'inline-block',
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    fontWeight: 600,
    padding: '3px 10px',
    borderRadius: 3,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    ...variants[variant],
  };

  return <span style={baseStyles} {...props}>{children}</span>;
};

// ─────────── TAG ───────────

export const Tag = ({ children, active = false, onClick, ...props }) => {
  const [hovered, setHovered] = React.useState(false);

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: active ? 'var(--accent)' : 'transparent',
    color: active ? '#000' : hovered ? 'var(--text)' : 'var(--text-muted)',
    border: `1px solid ${active ? 'var(--accent)' : hovered ? 'var(--border2)' : 'transparent'}`,
    fontFamily: 'var(--font-body)',
    fontWeight: active ? 600 : 400,
    fontSize: 13,
    padding: '5px 16px',
    borderRadius: 'var(--radius-full)',
    cursor: 'pointer',
    transition: 'all var(--transition-base)',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.01em',
  };

  return (
    <button
      style={baseStyles}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

// ─────────── AVATAR ───────────

export const Avatar = ({ 
  initials, 
  size = 'md', 
  color = 'var(--accent)', 
  image,
  ...props 
}) => {
  const sizes = {
    sm: { width: 32, height: 32, fontSize: 11 },
    md: { width: 40, height: 40, fontSize: 13 },
    lg: { width: 56, height: 56, fontSize: 16 },
  };

  const baseStyles = {
    ...sizes[size],
    borderRadius: '50%',
    background: image ? 'none' : color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    color: '#000',
    flexShrink: 0,
    backgroundImage: image ? `url(${image})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <div style={baseStyles} {...props}>
      {!image && initials}
    </div>
  );
};

// ─────────── LIVE DOT ───────────

export const LiveDot = ({ label = 'LIVE' }) => {
  return (
    <span style={{ 
      position: 'relative', 
      display: 'inline-flex', 
      alignItems: 'center', 
      gap: 6 
    }}>
      <span style={{
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: '#4ade80',
        display: 'block',
        position: 'relative',
      }}>
        <span style={{
          position: 'absolute',
          inset: -2,
          borderRadius: '50%',
          border: '2px solid #4ade80',
          animation: 'pulse-ring 1.5s ease-out infinite',
        }} />
      </span>
      <span style={{ 
        fontSize: 11, 
        color: '#4ade80', 
        fontFamily: 'var(--font-mono)', 
        letterSpacing: '0.05em' 
      }}>
        {label}
      </span>
    </span>
  );
};

// ─────────── GLASS CONTAINER ───────────

export const GlassContainer = ({ children, style = {}, ...props }) => {
  const baseStyles = {
    background: 'rgba(17, 17, 24, 0.75)',
    backdropFilter: 'blur(20px)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--space-lg)',
  };

  return (
    <div style={{ ...baseStyles, ...style }} {...props}>
      {children}
    </div>
  );
};

// ─────────── STAT DISPLAY ───────────

export const StatDisplay = ({ label, value, icon }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      {icon && <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 28,
        fontWeight: 900,
        letterSpacing: '-0.03em',
        color: 'var(--text)',
        marginBottom: 4,
      }}>
        {value}
      </div>
      <div style={{
        color: 'var(--text-muted)',
        fontSize: 12,
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.06em',
      }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
};

// ─────────── ICON BUTTON ───────────

export const IconButton = ({ icon, variant = 'default', size = 'md', ...props }) => {
  const [hovered, setHovered] = React.useState(false);

  const sizes = {
    sm: { width: 28, height: 28 },
    md: { width: 36, height: 36 },
    lg: { width: 44, height: 44 },
  };

  const variants = {
    default: {
      background: hovered ? 'var(--surface2)' : 'transparent',
      border: '1px solid var(--border)',
      color: 'var(--text-muted)',
    },
    accent: {
      background: 'var(--accent)',
      color: '#000',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-muted)',
    },
  };

  const baseStyles = {
    ...sizes[size],
    ...variants[variant],
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all var(--transition-base)',
    border: variants[variant].border || 'none',
  };

  return (
    <button
      style={baseStyles}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {icon}
    </button>
  );
};

// ─────────── SKELETON LOADER ───────────

export const Skeleton = ({ width = '100%', height = 20, borderRadius = 4 }) => {
  const baseStyles = {
    width,
    height,
    borderRadius,
    background: 'linear-gradient(90deg, var(--surface) 0%, var(--surface2) 50%, var(--surface) 100%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 2s ease-in-out infinite',
  };

  return <div style={baseStyles} />;
};

// ─────────── DIVIDER ───────────

export const Divider = ({ orientation = 'horizontal', style = {} }) => {
  const baseStyles = orientation === 'horizontal'
    ? { width: '100%', height: 1, background: 'var(--border)' }
    : { width: 1, height: '100%', background: 'var(--border)' };

  return <div style={{ ...baseStyles, ...style }} />;
};

// ─────────── TOOLTIP ───────────

export const Tooltip = ({ children, content, position = 'top' }) => {
  const [visible, setVisible] = React.useState(false);

  const positions = {
    top: { bottom: '100%', left: '50%', transform: 'translateX(-50%) translateY(-8px)' },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%) translateY(8px)' },
    left: { right: '100%', top: '50%', transform: 'translateY(-50%) translateX(-8px)' },
    right: { left: '100%', top: '50%', transform: 'translateY(-50%) translateX(8px)' },
  };

  const tooltipStyles = {
    position: 'absolute',
    ...positions[position],
    background: 'var(--surface2)',
    border: '1px solid var(--border2)',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: 12,
    color: 'var(--text)',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    opacity: visible ? 1 : 0,
    transition: 'opacity var(--transition-base)',
    zIndex: 1000,
  };

  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <div style={tooltipStyles}>{content}</div>
    </div>
  );
};

// ─────────── ANIMATED CONTAINER ───────────

export const AnimatedContainer = ({ 
  children, 
  animation = 'fadeUp', 
  delay = 0,
  ...props 
}) => {
  const animations = {
    fadeUp: 'fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
    fadeIn: 'fadeIn 0.4s ease both',
    slideIn: 'slideIn 0.4s ease both',
    slideInRight: 'slideInRight 0.4s ease both',
    scaleIn: 'scaleIn 0.3s ease both',
  };

  const baseStyles = {
    animation: animations[animation],
    animationDelay: `${delay}s`,
  };

  return (
    <div style={baseStyles} {...props}>
      {children}
    </div>
  );
};

// ─────────── PROGRESS BAR ───────────

export const ProgressBar = ({ value = 0, max = 100, color = 'var(--accent)' }) => {
  const percentage = (value / max) * 100;

  return (
    <div style={{
      width: '100%',
      height: 6,
      background: 'var(--surface2)',
      borderRadius: 3,
      overflow: 'hidden',
    }}>
      <div style={{
        width: `${percentage}%`,
        height: '100%',
        background: color,
        transition: 'width 0.3s ease',
        borderRadius: 3,
      }} />
    </div>
  );
};

// ─────────── GRID LAYOUT ───────────

export const Grid = ({ 
  children, 
  columns = 3, 
  gap = 'var(--space-md)', 
  style = {},
  ...props 
}) => {
  const baseStyles = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap,
  };

  return (
    <div style={{ ...baseStyles, ...style }} {...props}>
      {children}
    </div>
  );
};

// ─────────── STACK LAYOUT ───────────

export const Stack = ({ 
  children, 
  gap = 'var(--space-md)', 
  direction = 'column',
  align = 'stretch',
  style = {},
  ...props 
}) => {
  const baseStyles = {
    display: 'flex',
    flexDirection: direction,
    gap,
    alignItems: align,
  };

  return (
    <div style={{ ...baseStyles, ...style }} {...props}>
      {children}
    </div>
  );
};