import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'EXPERIENCE', to: '/experience' },
  { label: 'PROJECTS', to: '/projects' },
  { label: 'FREELANCE', to: '/freelance' },
  { label: 'SKILLS', to: '/skills' },
  { label: 'CONTACT', to: '/contact' },
];

function isRouteActive(pathname, to) {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

/**
 * Pure transparent floating text-only futuristic header matching Image 3:
 * uppercase tracked text links separated by crisp minimal white dots (•),
 * ZERO background bar, ZERO card box, ZERO Let's Talk agency button.
 */
export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="header-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item, idx) => {
            const active = isRouteActive(pathname, item.to);
            return (
              <span key={item.to} className="header-link-group">
                <Link
                  to={item.to}
                  className={`header-link ${active ? 'active' : ''}`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="headerActiveLine"
                      className="header-link-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </Link>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="header-dot" aria-hidden="true" />
                )}
              </span>
            );
          })}
        </nav>

        <div className="mobile-header-bar">
          <Link to="/" className="mobile-brand-text">
            NAVIN V
          </Link>
          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span>MENU</span>
            <Menu size={16} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="mobile-overlay-top">
              <span className="mobile-brand-text">NAVIN V</span>
              <button
                type="button"
                className="mobile-menu-trigger"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <span>CLOSE</span>
                <X size={16} />
              </button>
            </div>

            <nav className="mobile-overlay-links" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`mobile-overlay-link ${isRouteActive(pathname, item.to) ? 'active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mobile-overlay-foot">
              <span>CHENNAI, INDIA</span>
              <span>•</span>
              <span>JAVA FULL STACK DEVELOPER</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
