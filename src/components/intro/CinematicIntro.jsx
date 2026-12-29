import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assets';
import { PROFILE } from '../../data/profile';

/**
 * Clean automatic portfolio intro — NO Skip button, NO corner button:
 *  0.00–0.85s:  Dark backdrop + subtle crimson aura + "HELLO, I'M"
 *  0.85–1.80s:  Giant condensed "NAVIN V" zooms from blur → sharp focus
 *  1.80–3.50s:  Name lifts upward; "JAVA FULL STACK DEVELOPER" + portrait cutout rise
 *  3.60s:       Transitions automatically straight into the Home page
 */
export function CinematicIntro({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState(prefersReduced ? 'portrait' : 'eyebrow');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add('intro-active');
    return () => document.body.classList.remove('intro-active');
  }, []);

  useEffect(() => {
    const finish = () => {
      setExiting(true);
      setTimeout(() => {
        onComplete?.();
      }, 480);
    };

    if (prefersReduced) {
      const t = setTimeout(finish, 1200);
      return () => clearTimeout(t);
    }

    const timers = [
      setTimeout(() => setStage('wordmark'), 850),
      setTimeout(() => setStage('portrait'), 1800),
      setTimeout(finish, 3600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [prefersReduced, onComplete]);

  const showWordmark = stage === 'wordmark' || stage === 'portrait';
  const showPortrait = stage === 'portrait';

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Navin V Portfolio Intro"
        >
          <motion.div
            className="intro-crimson-aura"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: showWordmark ? 1 : 0.45,
              scale: showPortrait ? 1.08 : 0.92,
            }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Beat 1: HELLO, I'M */}
          <AnimatePresence>
            {stage === 'eyebrow' && (
              <motion.p
                className="intro-original"
                initial={{ opacity: 0, letterSpacing: '0.62em' }}
                animate={{ opacity: 0.92, letterSpacing: '0.5em' }}
                exit={{ opacity: 0, filter: 'blur(6px)' }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                {PROFILE.introEyebrow}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Beat 2 & 3: Name zooms in from blur → sharp focus, glides upward */}
          <motion.div
            className="intro-wordmark-wrap"
            initial={{ opacity: 0, top: '50%', y: '-50%', x: '-50%', scale: 1.3 }}
            animate={
              showPortrait
                ? {
                    opacity: 1,
                    top: '13%',
                    y: '0%',
                    x: '-50%',
                    scale: 0.8,
                  }
                : showWordmark
                  ? {
                      opacity: 1,
                      top: '50%',
                      y: '-50%',
                      x: '-50%',
                      scale: 1,
                    }
                  : { opacity: 0, top: '50%', y: '-50%', x: '-50%', scale: 1.3 }
            }
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.h1
              className="intro-wordmark"
              initial={prefersReduced ? { opacity: 0 } : { filter: 'blur(26px)', opacity: 0 }}
              animate={
                showWordmark
                  ? { filter: 'blur(0px)', opacity: 1 }
                  : { filter: 'blur(26px)', opacity: 0 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              {PROFILE.displayName}
            </motion.h1>

            <motion.span
              className="intro-series-label"
              initial={{ opacity: 0, y: 6 }}
              animate={showPortrait ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.48, delay: 0.1 }}
            >
              {PROFILE.introRole}
            </motion.span>
          </motion.div>

          {/* Beat 4: Seamless cutout portrait rising from bottom */}
          <motion.div
            className="intro-portrait-stage"
            initial={{ opacity: 0, y: 64 }}
            animate={showPortrait ? { opacity: 1, y: 0 } : { opacity: 0, y: 64 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={assetUrl('images/navin-cutout.png')}
              alt="Navin V"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
