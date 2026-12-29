import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { FREELANCE_PROJECTS } from '../data/freelance';
import { assetUrl } from '../utils/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFound } from './NotFound';

export function FreelanceDetail() {
  const { slug } = useParams();
  const idx = FREELANCE_PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? FREELANCE_PROJECTS[idx] : null;

  usePageMeta(project ? project.client : 'Not Found', project?.shortDesc);

  if (!project) return <NotFound />;

  const prev = idx > 0 ? FREELANCE_PROJECTS[idx - 1] : null;
  const next = idx < FREELANCE_PROJECTS.length - 1 ? FREELANCE_PROJECTS[idx + 1] : null;

  return (
    <>
      <section className="detail-top">
        <div className="container">
          <Link to="/freelance" className="back-text-link">
            <ArrowLeft size={14} /> Back to Freelance
          </Link>

          <div className="section-label">INDEPENDENT CLIENT {project.number}</div>
          <h1
            className="display-heading"
            style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', marginTop: '0.45rem' }}
          >
            {project.client}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '64ch', marginTop: '0.6rem' }}>
            {project.title} — {project.shortDesc}
          </p>

          <div
            className={project.screenshots.length > 1 ? 'poster-grid-2' : ''}
            style={{ marginTop: '2rem', ...(project.screenshots.length === 1 ? { maxWidth: '900px' } : {}) }}
          >
            {project.screenshots.map((shot) => (
              <div key={shot.url} className="browser-preview">
                <div className="browser-top">
                  <span>{shot.url}</span>
                  <a href={shot.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={13} />
                  </a>
                </div>
                <img src={assetUrl(shot.src)} alt={`${project.client} — ${shot.label}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="detail-split">
            <div className="resume-sheet">
              <div className="resume-block" style={{ paddingTop: 0 }}>
                <div className="resume-block-label">Overview</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.72 }}>
                  {project.overview}
                </p>
              </div>
              <div className="resume-block">
                <div className="resume-block-label">Features</div>
                <ul className="resume-bullets">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="resume-block">
                <div className="resume-block-label">Responsibilities</div>
                <ul className="resume-bullets">
                  {project.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="resume-sidebar">
              <h3>Links &amp; Stack</h3>
              <div className="chip-list">
                {project.techStack.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="resume-sidebar-actions" style={{ marginTop: '1.35rem' }}>
                {project.liveLinks.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="c-btn c-btn-white c-btn-sm"
                  >
                    <ExternalLink size={13} />
                    <span>{l.label}</span>
                  </a>
                ))}
                {project.repos.map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="c-btn c-btn-outline c-btn-sm"
                  >
                    <ExternalLink size={13} />
                    <span>{r.label}</span>
                  </a>
                ))}
              </div>
            </aside>
          </div>

          <div className="clean-grid-2" style={{ marginTop: '2.5rem' }}>
            {prev ? (
              <Link to={`/freelance/${prev.slug}`} className="clean-panel">
                <span className="resume-entry-date">← PREVIOUS CLIENT</span>
                <h3 style={{ marginTop: '0.25rem' }}>{prev.client}</h3>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link to={`/freelance/${next.slug}`} className="clean-panel" style={{ textAlign: 'right' }}>
                <span className="resume-entry-date">NEXT CLIENT →</span>
                <h3 style={{ marginTop: '0.25rem' }}>{next.client}</h3>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
