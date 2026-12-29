import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, X } from 'lucide-react';
import { RESUME_FILENAME, RESUME_PATH } from '../utils/assets';
import { PROFILE } from '../data/profile';

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('modal-open', open);
    return () => document.body.classList.remove('modal-open');
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleResumeDownload = useCallback(async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await fetch(RESUME_PATH, { cache: 'no-store' });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/pdf')) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = RESUME_FILENAME;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1200);
        return;
      }
      setOpen(true);
    } catch {
      setOpen(true);
    } finally {
      setChecking(false);
    }
  }, [checking]);

  return (
    <ResumeContext.Provider value={{ handleResumeDownload, checking }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
              <h3>Resume Pending Upload</h3>
              <p>
                Place your final updated resume PDF at the path below and every Download Resume
                button will serve it directly.
              </p>
              <div className="modal-code-box">portfolio/public/resume/{RESUME_FILENAME}</div>
              <div className="modal-actions">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Resume Request — Navin V')}`}
                  className="c-btn c-btn-white c-btn-sm"
                >
                  <Mail size={14} />
                  <span>Request via Email</span>
                </a>
                <button type="button" className="c-btn c-btn-outline c-btn-sm" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
