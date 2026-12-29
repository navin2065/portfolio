import React from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';

export function Skills() {
  usePageMeta(
    'Technical Expertise',
    'Technical skills of Navin V across Java, Spring Boot, React.js, React Native, databases, AI integration, DevOps, and testing.'
  );

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Stack</span>
          <h1>TECHNICAL EXPERTISE</h1>
          <p>
            Core languages, backend frameworks, databases, AI integrations, cloud platforms, and
            testing tools used across enterprise and client deliveries.
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="clean-grid-3">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.05}>
                <div className="clean-panel" style={{ height: '100%' }}>
                  <span className="resume-entry-date">0{idx + 1}</span>
                  <h3 style={{ marginTop: '0.25rem' }}>{cat.title}</h3>
                  <div className="chip-list">
                    {cat.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
