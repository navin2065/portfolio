import React from 'react';
import { FREELANCE_PROJECTS } from '../data/freelance';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';
import { FreelancePoster } from '../components/projects/FreelancePoster';

export function Freelance() {
  usePageMeta(
    'Freelance Projects',
    'Independent client projects delivered by Navin V: Lithin Transport and Sreevaarahi Amman Transports.'
  );

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Independent Client Work</span>
          <h1>FREELANCE PROJECTS</h1>
          <p>
            Turning client requirements into practical digital solutions. All screenshots below are
            captured directly from the live production deployments.
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="poster-grid-2">
            {FREELANCE_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <FreelancePoster project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
