import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

export function PosterCard({ project }) {
  const isDev = project.status === 'In Development';
  return (
    <article className="poster-card">
      <Link to={`/projects/${project.slug}`} className="poster-media">
        <img
          src={assetUrl(project.coverImage)}
          alt={`${project.name} cover artwork`}
          loading="lazy"
        />
        <span className="poster-play-badge" aria-hidden="true">
          <Play size={13} fill="currentColor" strokeWidth={0} />
        </span>
      </Link>

      <div className="poster-body">
        <div className="poster-meta-line">
          <span>
            {project.number} · {project.category}
          </span>
          <span className={`poster-meta-status ${isDev ? 'is-dev' : ''}`}>
            {project.status}
          </span>
        </div>

        <h3 className="poster-title">
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>

        <p className="poster-desc">{project.shortDesc}</p>

        <div className="poster-stack">
          <span>{project.techStack.slice(0, 4).join(' · ')}</span>
          <div className="poster-inline-links">
            <Link to={`/projects/${project.slug}`}>Details</Link>
            {project.repos?.[0] && (
              <a href={project.repos[0].url} target="_blank" rel="noopener noreferrer">
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
