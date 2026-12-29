import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Precision cinema cursor matching the attached video:
 * crisp small warm-white glowing dot gliding with gentle spring follow,
 * morphing into a clean subtle circle when hovering links or buttons.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-on');

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const t = e.target;
      const isInteractive =
        t instanceof Element &&
        Boolean(t.closest('a, button, input, textarea, [role="button"]'));
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-on');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`video-cursor ${hovering ? 'is-hover' : ''}`}
      style={{ x, y, opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    />
  );
}
