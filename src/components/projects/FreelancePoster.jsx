import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

export function FreelancePoster({ project }) {
  return (
    <article className="poster-card">
      <Link to={`/freelance/${project.slug}`} className="poster-media top-crop">
        <img
          src={assetUrl(project.coverImage)}
          alt={`Live screenshot of ${project.client}`}
          loading="lazy"
        />
        <span className="poster-play-badge" aria-hidden="true">
          <Play size={13} fill="currentColor" strokeWidth={0} />
        </span>
      </Link>

      <div className="poster-body">
        <div className="poster-meta-line">
          <span>CLIENT {project.number} · FREELANCE</span>
          <span className="poster-meta-status">Delivered</span>
        </div>

        <h3 className="poster-title">
          <Link to={`/freelance/${project.slug}`}>{project.client}</Link>
        </h3>

        <p className="poster-desc">{project.shortDesc}</p>

        <div className="poster-stack">
          <span>{project.techStack.join(' · ')}</span>
          <div className="poster-inline-links">
            {project.liveLinks?.[0] && (
              <a href={project.liveLinks[0].url} target="_blank" rel="noopener noreferrer">
                Live
              </a>
            )}
            {project.repos?.[0] && (
              <a href={project.repos[0].url} target="_blank" rel="noopener noreferrer">
                Code
              </a>
            )}
            <Link to={`/freelance/${project.slug}`}>Details</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
