'use client';

import { useCourse } from './CourseProvider';

export function SiteHeader() {
  const { openModal } = useCourse();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" className="brand" aria-label="DeutschFlow Home">
          <span className="brand__mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" x2="12" y1="19" y2="22" />
            </svg>
          </span>
          <span className="brand__name">DeutschFlow</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#about">About</a>
          <a href="#speaking-lab">Speaking Lab</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#stories">Stories</a>
          <a href="#pricing">Pricing ($200)</a>
        </nav>

        <button type="button" className="btn btn--primary btn--sm" onClick={openModal}>
          Enroll — $200 USD
        </button>
      </div>
    </header>
  );
}
