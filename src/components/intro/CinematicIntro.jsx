import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { assetUrl } from '../../utils/assets';
import { PROFILE } from '../../data/profile';

/**
 * Streaming-original cinematic intro matching attached storyboard Strip 1:
 *  Beat 1 (0.0–0.8s):   Dark obsidian void + soft crimson aura + "A NAVIN ORIGINAL"
 *  Beat 2 (0.75–1.55s): Giant condensed "NAVIN V" zooms in from blur → razor focus
 *  Beat 3 (1.65–2.3s):  Wordmark glides upward; crimson "THE SERIES" appears underneath
 *  Beat 4 (2.05–2.85s): Cutout portrait rises seamlessly from bottom dissolving into dark
 *  Beat 5 (2.55s+):     Role micro-line + crisp white rounded "▶ PLAY" button
 */
export function CinematicIntro({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState(prefersReduced ? 'ready' : 'eyebrow');
  const [exiting, setExiting] = useState(false);

  const enterPortfolio = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 480);
  }, [exiting, onComplete]);

  useEffect(() => {
    document.body.classList.add('intro-active');
    return () => document.body.classList.remove('intro-active');
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      const t = setTimeout(enterPortfolio, 1400);
      return () => clearTimeout(t);
    }
    const timers = [
      setTimeout(() => setStage('wordmark'), 850),
      setTimeout(() => setStage('portrait'), 1900),
      setTimeout(() => setStage('ready'), 2500),
      setTimeout(enterPortfolio, 7600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [prefersReduced, enterPortfolio]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        enterPortfolio();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enterPortfolio]);

  const showWordmark = stage === 'wordmark' || stage === 'portrait' || stage === 'ready';
  const showPortrait = stage === 'portrait' || stage === 'ready';
  const showPlay = stage === 'ready';

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Navin V Portfolio Opening"
        >
          {/* Warm crimson cinema haze behind center */}
          <motion.div
            className="intro-crimson-aura"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: showWordmark ? 1 : 0.45,
              scale: showPortrait ? 1.08 : 0.92,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Plain text skip */}
          <button type="button" className="intro-skip-text" onClick={enterPortfolio}>
            Skip
          </button>

          {/* Beat 1: A NAVIN ORIGINAL */}
          <AnimatePresence>
            {stage === 'eyebrow' && (
              <motion.p
                className="intro-original"
                initial={{ opacity: 0, letterSpacing: '0.62em' }}
                animate={{ opacity: 0.9, letterSpacing: '0.5em' }}
                exit={{ opacity: 0, filter: 'blur(6px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {PROFILE.originalTag}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Beat 2 & 3: Blur-to-focus condensed wordmark gliding up */}
          <motion.div
            className="intro-wordmark-wrap"
            initial={{ opacity: 0, top: '50%', y: '-50%', x: '-50%', scale: 1.32 }}
            animate={
              showPortrait
                ? {
                    opacity: 1,
                    top: '13%',
                    y: '0%',
                    x: '-50%',
                    scale: 0.78,
                  }
                : showWordmark
                  ? {
                      opacity: 1,
                      top: '50%',
                      y: '-50%',
                      x: '-50%',
                      scale: 1,
                    }
                  : { opacity: 0, top: '50%', y: '-50%', x: '-50%', scale: 1.32 }
            }
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.h1
              className="intro-wordmark"
              initial={prefersReduced ? { opacity: 0 } : { filter: 'blur(26px)', opacity: 0 }}
              animate={
                showWordmark
                  ? { filter: 'blur(0px)', opacity: 1 }
                  : { filter: 'blur(26px)', opacity: 0 }
              }
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              {PROFILE.displayName}
            </motion.h1>

            <motion.span
              className="intro-series-label"
              initial={{ opacity: 0, y: 6 }}
              animate={showPortrait ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              {PROFILE.seriesTag}
            </motion.span>
          </motion.div>

          {/* Beat 4: Seamless cutout portrait rising from bottom — NO box/card */}
          <motion.div
            className="intro-portrait-stage"
            initial={{ opacity: 0, y: 72 }}
            animate={showPortrait ? { opacity: 1, y: 0 } : { opacity: 0, y: 72 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={assetUrl('images/navin-cutout.png')}
              alt="Navin V"
            />
          </motion.div>

          {/* Beat 5: Subtle role line + crisp solid white Play pill */}
          <motion.div
            className="intro-cta-dock"
            initial={{ opacity: 0, y: 18 }}
            animate={showPlay ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="intro-role-micro">JAVA FULL STACK DEVELOPER · TEAM LEAD</p>
            <button
              type="button"
              className="c-btn c-btn-white c-btn-pill"
              onClick={enterPortfolio}
            >
              <Play size={14} fill="currentColor" strokeWidth={0} />
              <span>PLAY</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
