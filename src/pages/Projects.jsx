import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { PosterCard } from '../components/projects/PosterCard';

export function Projects() {
  const [active, setActive] = useState('All Projects');

  usePageMeta(
    'Projects',
    'Company and engineering projects by Navin V: TaskPulse AI, Enterprise HRM Portal, NexBill ERP, Saral-X, and BuildTwin360.'
  );

  const filtered = useMemo(() => {
    if (active === 'All Projects') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(active));
  }, [active]);

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Case Studies</span>
          <h1>MY PROJECTS</h1>
          <p>
            4 enterprise products and 8 applied academic &amp; IoT R&amp;D projects — each with full
            screenshot galleries, architecture, and technical breakdowns.
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="filterUnderline"
                      className="filter-tab-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <motion.div layout className="poster-grid-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                >
                  <PosterCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
