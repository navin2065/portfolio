import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFound() {
  usePageMeta('404 — Not Found', 'Page not found.');

  return (
    <section
      style={{
        minHeight: '80svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <span className="section-label">Not Found</span>
      <h1
        className="display-heading"
        style={{ fontSize: 'clamp(5rem, 18vw, 12rem)', marginTop: '0.2rem' }}
      >
        404
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
        This page could not be found.
      </p>
      <Link to="/" className="c-btn c-btn-white c-btn-pill">
        Return Home
      </Link>
    </section>
  );
}
