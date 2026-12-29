import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { assetUrl } from '../utils/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  usePageMeta(project ? project.name : 'Project Not Found', project?.shortDesc);

  if (!project) return <NotFound />;

  const prev = idx > 0 ? PROJECTS[idx - 1] : null;
  const next = idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;

  return (
    <>
      <section className="detail-top">
        <div className="container">
          <Link to="/projects" className="back-text-link">
            <ArrowLeft size={14} /> Back to Projects
          </Link>

          <div className="section-label">
            PROJECT {project.number} · {project.category} · {project.status}
          </div>
          <h1
            className="display-heading"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)', marginTop: '0.45rem' }}
          >
            {project.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '68ch', marginTop: '0.85rem' }}>
            {project.shortDesc}
          </p>

          <div className="detail-cover-box">
            <img src={assetUrl(project.coverImage)} alt={`${project.name} cover artwork`} />
          </div>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="detail-split">
            <div className="resume-sheet">
              {project.statusNote && (
                <div className="form-note" style={{ marginTop: 0, marginBottom: '1.5rem', borderColor: 'rgba(234,179,8,0.4)', color: '#fde68a' }}>
                  {project.statusNote}
                </div>
              )}

              <div className="resume-block" style={{ paddingTop: 0 }}>
                <div className="resume-block-label">Overview</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.72 }}>
                  {project.overview}
                </p>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Key Features</div>
                <ul className="resume-bullets">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">My Contribution</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.7 }}>
                  {project.contribution}
                </p>
                {project.contributionBullets && (
                  <ul className="resume-bullets">
                    {project.contributionBullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>

              {project.architecture?.length > 0 && (
                <div className="resume-block">
                  <div className="resume-block-label">Architecture &amp; Flow</div>
                  <div className="arch-row">
                    {project.architecture.map((node) => (
                      <div key={node.step} className="arch-cell">
                        <span>{node.step}</span>
                        <h4>{node.title}</h4>
                        <p>{node.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="resume-sidebar">
              <h3>Project Info</h3>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.86rem' }}>
                <div>
                  <div className="resume-entry-date">ROLE</div>
                  <div style={{ color: '#fff', marginTop: '0.15rem' }}>{project.role}</div>
                </div>
                <div>
                  <div className="resume-entry-date">STATUS</div>
                  <div style={{ color: '#fff', marginTop: '0.15rem' }}>{project.status}</div>
                </div>
                <div>
                  <div className="resume-entry-date">TECH STACK</div>
                  <div className="chip-list" style={{ marginTop: '0.45rem' }}>
                    {project.techStack.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.repos?.length > 0 && (
                <div className="resume-sidebar-actions" style={{ marginTop: '1.5rem' }}>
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
              )}
            </aside>
          </div>

          <div className="clean-grid-2" style={{ marginTop: '2.5rem' }}>
            {prev ? (
              <Link to={`/projects/${prev.slug}`} className="clean-panel">
                <span className="resume-entry-date">← PREVIOUS</span>
                <h3 style={{ marginTop: '0.25rem' }}>{prev.name}</h3>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link to={`/projects/${next.slug}`} className="clean-panel" style={{ textAlign: 'right' }}>
                <span className="resume-entry-date">NEXT →</span>
                <h3 style={{ marginTop: '0.25rem' }}>{next.name}</h3>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
