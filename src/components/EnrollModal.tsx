'use client';

import React, { useEffect, useState } from 'react';
import { useCourse } from './CourseProvider';

export function EnrollModal() {
  const { isModalOpen, closeModal } = useCourse();
  const [name, setName] = useState('Sachin Kumar');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('beginner');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, closeModal]);

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    closeModal();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button
          type="button"
          className="modal-close"
          aria-label="Close enrollment dialog"
          onClick={handleClose}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <span className="badge badge--amber">Curiosity Vault Included</span>
        <div className="student-unlocked-banner" style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}>
          <img
            src="/media/student-sachin.jpg"
            alt="Sachin Kumar"
            className="student-unlocked-banner__avatar"
          />
          <div>
            <div className="student-unlocked-banner__name">Sachin Kumar</div>
            <div className="student-unlocked-banner__status">
              Offer Unlocked • €500 → $200 USD Only
            </div>
          </div>
        </div>

        <h2 id="modal-title">Complete Your $200 USD Enrollment</h2>
        <p className="modal-sub">
          Lock in lifetime access + all 3 Mystery Speaking Bonuses before your timer expires.
        </p>

        {!submitted ? (
          <form className="enroll-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Full Name</span>
              <input
                type="text"
                required
                placeholder="e.g. Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </label>
            <label className="field">
              <span>Email Address</span>
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Current German Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="beginner">Complete Beginner (A0)</option>
                <option value="elementary">Know Some Words (A1)</option>
                <option value="intermediate">Freeze When Speaking (A2/B1)</option>
              </select>
            </label>

            <div className="checkout-summary">
              <div>
                <span>Standard Course Value</span>
                <s className="price-strike">€500.00 EUR</s>
              </div>
              <div>
                <span>DeutschFlow 12-Week Course</span>
                <strong>$200.00 USD Only</strong>
              </div>
              <div>
                <span>Curiosity Vault (3 Bonuses)</span>
                <strong className="text-teal">FREE (Timer Active)</strong>
              </div>
            </div>

            <button type="submit" className="btn btn--accent btn--lg btn--full">
              Confirm Enrollment — $200 USD
            </button>
          </form>
        ) : (
          <div className="enroll-success">
            <div className="success-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>Willkommen bei DeutschFlow!</h3>
            <p>
              Danke, {name || 'Learner'}! Your $200 USD DeutschFlow seat and all 3 Curiosity Vault bonuses have been reserved for {email}.
            </p>
            <button type="button" className="btn btn--primary" onClick={handleClose}>
              Start Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
