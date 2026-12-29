import React from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCE, EDUCATION } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';

export function Experience() {
  usePageMeta(
    'Experience',
    'Professional experience of Navin V as Software Developer at DVein Innovations Pvt. Ltd., Chennai.'
  );

  const exp = EXPERIENCE[0];

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Career</span>
          <h1>PROFESSIONAL EXPERIENCE</h1>
          <p>
            Official designation: Software Developer at {exp.company}, with additional Team Lead
            and technical mentoring responsibilities.
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container-narrow">
          <Reveal>
            <div className="resume-sheet">
              <div className="resume-sheet-header">
                <div className="resume-entry-top">
                  <div className="resume-sheet-name">{exp.company}</div>
                  <span className="resume-entry-date">{exp.duration}</span>
                </div>
                <div className="resume-sheet-contact">
                  <span style={{ color: '#f5f5f7' }}>{exp.designation}</span>
                  <span>·</span>
                  <span>{exp.additionalResponsibility}</span>
                  <span>·</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Responsibilities</div>
                <ul className="resume-bullets">
                  {exp.responsibilities.map((item) => (
                    <li key={item} style={{ fontSize: '0.92rem', lineHeight: 1.68 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Technical Stack</div>
                <div className="chip-list" style={{ marginTop: 0 }}>
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Education</div>
                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <span className="resume-entry-title">{EDUCATION[0].degree}</span>
                    <span className="resume-entry-date">{EDUCATION[0].duration}</span>
                  </div>
                  <div className="resume-entry-sub">
                    {EDUCATION[0].institution} — {EDUCATION[0].score}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link to="/projects" className="c-btn c-btn-white c-btn-sm">
                  View Company Projects
                </Link>
                <Link to="/freelance" className="c-btn c-btn-outline c-btn-sm">
                  View Freelance Work
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
