import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function GlassCard({
  as = 'div',
  className = '',
  reveal = true,
  style,
  onMouseMove,
  children,
  ...rest
}) {
  const [ref, isVisible] = useScrollReveal(reveal);
  const [spot, setSpot] = useState(null);
  const Component = as;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: Math.round(event.clientX - rect.left),
      y: Math.round(event.clientY - rect.top),
    });
    if (onMouseMove) onMouseMove(event);
  };

  const classes = [
    'glass-card',
    reveal ? 'reveal' : '',
    reveal && isVisible ? 'visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle = spot
    ? {
        ...style,
        '--mouse-x': `${spot.x}px`,
        '--mouse-y': `${spot.y}px`,
      }
    : style;

  return (
    <Component
      ref={ref}
      className={classes}
      style={mergedStyle}
      onMouseMove={handleMouseMove}
      {...rest}
    >
      {children}
    </Component>
  );
}
