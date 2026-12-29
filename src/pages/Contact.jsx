import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  usePageMeta('Contact', 'Contact Navin V — Email, Phone, GitHub, and LinkedIn.');

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email.';
    if (form.subject.trim().length < 3) next.subject = 'Enter a subject.';
    if (form.message.trim().length < 10) next.message = 'Enter at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildBody = () =>
    `Hi Navin,\n\n${form.message.trim()}\n\n—\n${form.name.trim()} (${form.email.trim()})`;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(buildBody())}`;
    setNote(`Opened a pre-filled email draft to ${PROFILE.email}.`);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${form.subject}\n\n${buildBody()}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setNote(`Copy blocked — email ${PROFILE.email} directly.`);
    }
  };

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="section-label">Direct</span>
          <h1>CONTACT</h1>
          <p>{PROFILE.location}</p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-split">
            <div>
              <div className="contact-row">
                <label>Name</label>
                <span>{PROFILE.name}</span>
              </div>
              <div className="contact-row">
                <label>Email</label>
                <a href={PROFILE.emailHref}>{PROFILE.email}</a>
              </div>
              <div className="contact-row">
                <label>Phone</label>
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              </div>
              <div className="contact-row">
                <label>GitHub</label>
                <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                  github.com/navin2065
                </a>
              </div>
              <div className="contact-row">
                <label>LinkedIn</label>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/navinvms2065
                </a>
              </div>
              <div className="contact-row">
                <label>Portfolio</label>
                <a href={PROFILE.socials.portfolio} target="_blank" rel="noopener noreferrer">
                  navin2065.github.io/portfolio
                </a>
              </div>
            </div>

            <form className="clean-panel" onSubmit={onSubmit} noValidate>
              <div className="clean-grid-2" style={{ gap: '0.85rem' }}>
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Role or project inquiry"
                />
                {errors.subject && <span className="field-error">{errors.subject}</span>}
              </div>

              <div className="field">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                <button type="submit" className="c-btn c-btn-white c-btn-sm">
                  Open Email Draft
                </button>
                <button type="button" className="c-btn c-btn-outline c-btn-sm" onClick={onCopy}>
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
              </div>

              {note && <div className="form-note">{note}</div>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
