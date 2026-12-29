import React from 'react';
import { PROFILE } from '../../data/profile';

/**
 * Whisper-minimal single-line cinema credits strip (no bulky multi-column footer).
 */
export function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  return (
    <footer className="credits-bar">
      <div className="container credits-inner">
        <span>© {year} NAVIN V</span>
        <div className="credits-links">
          <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span aria-hidden="true">•</span>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true">•</span>
          <a href={PROFILE.emailHref}>Email</a>
          {onReplayIntro && (
            <>
              <span aria-hidden="true">•</span>
              <button type="button" onClick={onReplayIntro}>
                Replay Intro
              </button>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
