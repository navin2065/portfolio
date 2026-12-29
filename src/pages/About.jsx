import React from 'react';
import { Link } from 'react-router-dom';
import { PROFILE, EDUCATION } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';
import { ResumeButton } from '../components/common/ResumeButton';

export function About() {
  usePageMeta(
    'About Me',
    'About Navin V — Java Full Stack Developer, team coordinator, technical mentor, and independent freelance developer in Chennai, India.'
  );

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Profile</span>
          <h1>ABOUT ME</h1>
          <p>{PROFILE.aboutLead}</p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="resume-sheet">
              <div className="resume-block" style={{ paddingTop: 0 }}>
                <div className="resume-block-label">Professional Introduction</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.75 }}>
                  {PROFILE.aboutLead}
                </p>
                {PROFILE.aboutParagraphs.map((para) => (
                  <p
                    key={para}
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.96rem',
                      lineHeight: 1.75,
                      marginTop: '0.85rem',
                    }}
                  >
                    {para}
                  </p>
                ))}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <ResumeButton label="Download Resume" variant="white" size="sm" />
                  <Link to="/experience" className="c-btn c-btn-outline c-btn-sm">
                    View Experience
                  </Link>
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Career Highlights</div>
                <div className="clean-grid-3" style={{ marginTop: '0.5rem' }}>
                  {PROFILE.highlights.map((h) => (
                    <div key={h.label}>
                      <div className="resume-stat-num" style={{ fontSize: '2.6rem' }}>
                        {h.value}
                      </div>
                      <div className="resume-stat-cap" style={{ fontSize: '0.8rem' }}>
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">What I Do</div>
                <div className="clean-grid-2">
                  {PROFILE.whatIDo.map((item) => (
                    <div key={item.title} className="resume-entry" style={{ marginBottom: 0 }}>
                      <div className="resume-entry-title">{item.title}</div>
                      <div className="resume-entry-sub">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Education</div>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="resume-entry">
                    <div className="resume-entry-top">
                      <span className="resume-entry-title">{edu.degree}</span>
                      <span className="resume-entry-date">{edu.duration}</span>
                    </div>
                    <div className="resume-entry-sub">
                      {edu.institution} — {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
