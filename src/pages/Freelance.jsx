import React from 'react';
import { FREELANCE_PROJECTS } from '../data/freelance';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';
import { FreelancePoster } from '../components/projects/FreelancePoster';

export function Freelance() {
  usePageMeta(
    'Client & Freelance Projects',
    'All client and freelance deployments by Navin V: Saraswathy Traders (SARAL-X), Lithin Transport, Oxplow Marketplace, Lithin Billing, and Sreevaarahi Amman Transports.'
  );

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Client Deployments</span>
          <h1>CLIENT &amp; FREELANCE PROJECTS</h1>
          <p>
            Commercial websites, multi-vendor marketplaces, and custom transport billing platforms —
            each with complete multi-image galleries from the real project deployments.
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="poster-grid-3">
            {FREELANCE_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <FreelancePoster project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
