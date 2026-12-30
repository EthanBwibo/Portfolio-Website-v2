'use client';

import { useEffect, useState } from 'react';
import { m as motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  // Only mouse users get the custom cursor (globals.css hides the native one under the same query).
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Motion values update the DOM directly, so mouse movement doesn't re-render React.
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 500, damping: 28 });
  const dotY = useSpring(y, { stiffness: 500, damping: 28 });

  useEffect(() => {
    setEnabled(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e) => {
      const el = e.target;
      const clickable =
        el.closest('button, a, [role="button"], input, textarea, select') ||
        window.getComputedStyle(el).cursor === 'pointer';
      setHovering(!!clickable);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="fixed z-[9999] pointer-events-none rounded-full"
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 1.6 : 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.5 }}
        style={{
          x: ringX,
          y: ringY,
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          border: '1.5px solid #FFD700',
          boxShadow: hovering ? '0 0 16px rgba(255,215,0,0.6)' : '0 0 8px rgba(255,215,0,0.3)',
        }}
      />
      <motion.div
        className="fixed z-[9999] pointer-events-none rounded-full bg-gold"
        animate={{ opacity: visible ? 1 : 0 }}
        style={{
          x: dotX,
          y: dotY,
          left: -3,
          top: -3,
          width: 6,
          height: 6,
          boxShadow: '0 0 6px rgba(255,215,0,0.9)',
        }}
      />
    </>
  );
}
