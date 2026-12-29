import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Github, Linkedin, Mail, Play } from 'lucide-react';
import { PROFILE, EXPERIENCE, EDUCATION } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { FREELANCE_PROJECTS } from '../data/freelance';
import { EXPLORE_CARDS, SKILL_CATEGORIES } from '../data/skills';
import { assetUrl } from '../utils/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/common/Reveal';
import { ResumeButton } from '../components/common/ResumeButton';
import { PosterCard } from '../components/projects/PosterCard';
import { FreelancePoster } from '../components/projects/FreelancePoster';

export function Home() {
  usePageMeta(
    null,
    'Portfolio of Navin V — Java Full Stack Developer, Software Developer at DVein Innovations Pvt. Ltd., Team Lead, Technical Mentor, and Freelance Developer.'
  );

  const exp = EXPERIENCE[0];

  return (
    <>
      {/* 1. STREAMING-ORIGINAL HERO (Exact Video Strip 2 Frame 1) */}
      <section className="cinema-hero">
        <div className="cinema-hero-aura" aria-hidden="true" />
        <div className="container">
          <div className="cinema-hero-grid">
            <motion.div
              className="cinema-hero-copy"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="series-mark">
                <span className="series-n">N</span>
                <span>PORTFOLIO</span>
              </div>

              <h1 className="hero-name-title">{PROFILE.displayName}</h1>
              <div className="hero-series-sub">{PROFILE.seriesTag}</div>

              <div className="hero-meta-strip">
                {PROFILE.heroMeta.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < PROFILE.heroMeta.length - 1 && (
                      <span className="hero-meta-sep" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <p className="hero-role-caps">{PROFILE.roleLine}</p>
              <p className="hero-bio">{PROFILE.heroDescription}</p>

              <div className="hero-btn-row">
                <Link to="/projects" className="c-btn c-btn-white">
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                  <span>Explore Work</span>
                </Link>
                <ResumeButton label="View Resume" variant="ghost" />

                <div className="hero-icon-links">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a href={PROFILE.emailHref} aria-label="Email">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Seamless transparent cutout portrait — NO frame, NO box, NO badges */}
            <motion.div
              className="cinema-hero-portrait"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={assetUrl('images/navin-cutout.png')}
                alt="Navin V — Java Full Stack Developer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="hairline" />

      {/* 2. CONTINUE EXPLORING HORIZONTAL STRIP (Exact Video Strip 2 Frames 1–3) */}
      <section className="explore-section">
        <div className="container">
          <h2 className="explore-heading">Continue Exploring</h2>
          <div className="explore-row">
            {EXPLORE_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={card.to}
                  className="explore-poster"
                  style={{ background: card.gradient }}
                >
                  <span className="explore-poster-dot" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                  <span className="explore-poster-eyebrow">{card.eyebrow}</span>
                  <span className="explore-poster-title">{card.title}</span>
                  <span className="explore-poster-meta">{card.meta}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline" />

      {/* 3. THE FULL STORY — EDITORIAL ONE-PAGE RESUME (Exact Video Strip 2 Frames 4–5) */}
      <section className="full-story-section" id="full-story">
        <div className="container">
          <div>
            <span className="section-label">The Documentary</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)', marginTop: '0.35rem' }}>
              THE FULL STORY
            </h2>
          </div>

          <div className="full-story-grid">
            {/* Editorial Resume Sheet */}
            <div className="resume-sheet">
              <div className="resume-sheet-header">
                <div className="resume-sheet-name">{PROFILE.displayName}</div>
                <div className="resume-sheet-contact">
                  <span>{PROFILE.phone}</span>
                  <span>·</span>
                  <a href={PROFILE.emailHref}>{PROFILE.email}</a>
                  <span>·</span>
                  <span>Chennai</span>
                  <span>·</span>
                  <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <span>·</span>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Education</div>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="resume-entry">
                    <div className="resume-entry-top">
                      <span className="resume-entry-title">{edu.institution}</span>
                      <span className="resume-entry-date">{edu.duration}</span>
                    </div>
                    <div className="resume-entry-sub">
                      {edu.degree} — {edu.score}
                    </div>
                  </div>
                ))}
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Experience</div>
                <div className="resume-entry">
                  <div className="resume-entry-top">
                    <span className="resume-entry-title">
                      {exp.designation} · {exp.company}
                    </span>
                    <span className="resume-entry-date">{exp.duration}</span>
                  </div>
                  <div className="resume-entry-sub">
                    {exp.location} · {exp.additionalResponsibility}
                  </div>
                  <ul className="resume-bullets">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Company Projects</div>
                {PROJECTS.map((p) => (
                  <div key={p.slug} className="resume-entry">
                    <div className="resume-entry-top">
                      <Link to={`/projects/${p.slug}`} className="resume-entry-title">
                        {p.name}
                      </Link>
                      <span className="resume-entry-date">{p.status}</span>
                    </div>
                    <div className="resume-entry-sub">{p.shortDesc}</div>
                  </div>
                ))}
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Freelance Projects</div>
                {FREELANCE_PROJECTS.map((f) => (
                  <div key={f.slug} className="resume-entry">
                    <div className="resume-entry-top">
                      <Link to={`/freelance/${f.slug}`} className="resume-entry-title">
                        {f.client} — {f.title}
                      </Link>
                      <span className="resume-entry-date">Delivered</span>
                    </div>
                    <div className="resume-entry-sub">{f.shortDesc}</div>
                  </div>
                ))}
              </div>

              <div className="resume-block">
                <div className="resume-block-label">Technical Skills</div>
                <div className="resume-skills-list">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="resume-skill-row">
                      <strong>{cat.title}</strong>
                      <span>{cat.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar matching Video Strip 2 Frame 5 */}
            <aside className="resume-sidebar">
              <h3>Story unfolds on one page</h3>
              <p>
                Download the complete resume PDF or browse individual project case studies and live
                client deliveries.
              </p>

              <div className="resume-sidebar-actions">
                <ResumeButton label="Download Resume" variant="white" />
                <Link to="/contact" className="c-btn c-btn-outline">
                  Contact Details
                </Link>
              </div>

              <div className="resume-stat-row">
                {PROFILE.highlights.map((h) => (
                  <div key={h.label}>
                    <div className="resume-stat-num">{h.value}</div>
                    <div className="resume-stat-cap">{h.label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="hairline" />

      {/* 4. SELECTED PROJECTS ROW */}
      <section className="section-space">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="section-label">Selected Works</span>
              <h2>Projects</h2>
            </div>
            <Link to="/projects" className="c-btn c-btn-outline c-btn-sm">
              View All 5 Projects
            </Link>
          </div>

          <div className="poster-grid-3">
            {PROJECTS.slice(0, 3).map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 0.06}>
                <PosterCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline" />

      {/* 5. INDEPENDENT FREELANCE ROW */}
      <section className="section-space">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="section-label">Client Deliveries</span>
              <h2>Freelance Work</h2>
            </div>
            <Link to="/freelance" className="c-btn c-btn-outline c-btn-sm">
              View Freelance
            </Link>
          </div>

          <div className="poster-grid-2">
            {FREELANCE_PROJECTS.map((f, idx) => (
              <Reveal key={f.slug} delay={idx * 0.08}>
                <FreelancePoster project={f} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
