'use client';

import { useCourse } from './CourseProvider';

export function AboutSection() {
  const { openModal } = useCourse();

  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-photos">
          <figure className="about-photo about-photo--main">
            <img
              src="/media/about-speaking.jpg"
              alt="Learner speaking expressively during a live German conversation seminar"
              loading="lazy"
            />
          </figure>
          <figure className="about-photo about-photo--secondary">
            <img
              src="/media/about-campus.webp"
              alt="Graduate celebrating confident German communication at a Berlin academic event"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="about-content">
          <span className="eyebrow">About DeutschFlow</span>
          <h2>Built in Berlin for Real-World Spoken Fluency</h2>
          <p>
            Most German courses trap learners in silent multiple-choice apps for years. DeutschFlow was created by Berlin linguists and international professionals who needed to speak confidently in university seminars, client meetings, and everyday city life.
          </p>
          <p>
            Instead of charging <strong>€500 EUR</strong> for semester-long theory, we distilled our 12-week live speaking &amp; shadowing system into one accessible <strong>$200 USD</strong> program—complete with weekly speaking rooms and our limited-time Curiosity Vault.
          </p>

          <ul className="about-highlights">
            <li>Small-group live speaking rooms hosted from Berlin &amp; Munich</li>
            <li>Practical, unscripted dialogues for work, study, and daily life</li>
            <li>Reduced from €500 EUR to $200 USD only for this cohort</li>
          </ul>

          <button type="button" className="btn btn--primary btn--lg" onClick={openModal}>
            Join the $200 Cohort
          </button>
        </div>
      </div>
    </section>
  );
}
