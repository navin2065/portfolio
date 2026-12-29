import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Rotate3D } from 'lucide-react';
import { assetUrl } from '../../utils/assets';
import { PROFILE } from '../../data/profile';

/**
 * Interactive 3D portrait stage:
 * - Seamless transparent cutout (no heavy rectangular frame/border)
 * - Mouse hover gently tilts portrait in 3D perspective with depth parallax
 * - Click & drag (or touch drag) rotates freely up to ±38° Y / ±16° X
 * - "360° Rotate" subtle button triggers a full smooth 360° spin around Y-axis
 *   with a clean matte dark developer card on the reverse side (no mirrored face)
 */
export function Portrait3D({
  src = 'images/navin-cutout.png',
  alt = 'Navin V — Java Full Stack Developer',
  interactive = true,
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseY: 0, baseX: 0 });

  const [dragging, setDragging] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spinOffset = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.65 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothSpin = useSpring(spinOffset, { stiffness: 90, damping: 20, mass: 0.9 });

  const totalRotateY = useTransform(
    [rotateY, smoothSpin],
    ([tilt, spin]) => tilt + spin
  );
  const auraX = useTransform(rotateY, [-36, 36], [-24, 24]);
  const auraY = useTransform(rotateX, [-18, 18], [16, -16]);
  const glareX = useTransform(rotateY, [-36, 36], ['15%', '85%']);

  const handlePointerMove = (e) => {
    if (!interactive || prefersReduced) return;
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const nextY = Math.max(-42, Math.min(42, dragRef.current.baseY + dx * 0.28));
      const nextX = Math.max(-18, Math.min(18, dragRef.current.baseX - dy * 0.16));
      rawRotateY.set(nextY);
      rawRotateX.set(nextX);
      return;
    }

    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 24);
    rawRotateX.set(-py * 12);
  };

  const handlePointerDown = (e) => {
    if (!interactive || prefersReduced) return;
    if (e.target.closest('button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseY: rawRotateY.get(),
      baseX: rawRotateX.get(),
    };
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unsupported
    }
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    // Ease gently back near center after release
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handlePointerLeave = () => {
    if (dragRef.current.active) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleFullSpin = () => {
    if (prefersReduced) return;
    const nextCount = spinCount + 1;
    setSpinCount(nextCount);
    spinOffset.set(nextCount * 360);
  };

  return (
    <div
      ref={stageRef}
      className={`portrait-3d-stage ${dragging ? 'is-dragging' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D portrait of Navin V"
    >
      <motion.div
        className="portrait-3d-rig"
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : totalRotateY,
        }}
      >
        {/* Depth Layer 1: ambient crimson haze shifting opposite tilt */}
        <motion.div
          className="portrait-3d-aura"
          style={{ x: auraX, y: auraY }}
          aria-hidden="true"
        />

        {/* Depth Layer 2 (Front): Seamless cutout portrait */}
        <div className="portrait-3d-face portrait-3d-front">
          <img
            src={assetUrl(src)}
            alt={alt}
            draggable={false}
          />
          <motion.div
            className="portrait-3d-glare"
            style={{
              background: useTransform(
                glareX,
                (x) =>
                  `radial-gradient(circle at ${x} 32%, rgba(255,255,255,0.12), transparent 52%)`
              ),
            }}
            aria-hidden="true"
          />
        </div>

        {/* Depth Layer 2 (Back): Clean matte identity plate shown during 360° spin */}
        <div className="portrait-3d-face portrait-3d-back" aria-hidden="true">
          <div className="portrait-back-plate">
            <span className="portrait-back-monogram">NV</span>
            <strong className="portrait-back-name">{PROFILE.displayName}</strong>
            <span className="portrait-back-role">{PROFILE.primaryRole}</span>
            <span className="portrait-back-meta">
              {PROFILE.location}
            </span>
          </div>
        </div>
      </motion.div>

      {interactive && !prefersReduced && (
        <button
          type="button"
          className="portrait-3d-trigger"
          onClick={handleFullSpin}
          aria-label="Rotate portrait 360 degrees"
        >
          <Rotate3D size={13} />
          <span>360° View</span>
        </button>
      )}
    </div>
  );
}
