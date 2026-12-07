'use client';

import { useRef, useState } from 'react';
import { pad2, useCourse } from './CourseProvider';

const VAULT_BONUSES = [
  {
    id: 1,
    title: 'Bonus #1:',
    detail: 'Native Berlin Accent Shadowing Audio Pack (40 tracks)',
  },
  {
    id: 2,
    title: 'Bonus #2:',
    detail: '1-on-1 Live Accent & Pronunciation Audit (15 min)',
  },
  {
    id: 3,
    title: 'Bonus #3:',
    detail: '500 Real-Life Café, Transit & Office Dialogues PDF + Audio',
  },
];

export function HeroVault() {
  const { timeLeft, resetTimer, openModal } = useCourse();
  const [revealedCount, setRevealedCount] = useState(3);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <section className="hero hero--video">
      <video
        ref={videoRef}
        className="hero-video"
        src="/media/hero-banner.mp4"
        poster="/media/about-speaking.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-grid hero-grid--over-video">
        <div className="hero-content hero-content--light">
          <div className="eyebrow eyebrow--light">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>12-Week Spoken German Mastery</span>
          </div>

          <h1>Speak German with Confidence — Not Textbook Anxiety.</h1>
          <p className="hero-subtitle">
            Stop memorizing grammar tables you never use. Train your ear and tongue with 120+ real-life Berlin, Munich, and Vienna conversations — originally <s className="price-strike-light">€500</s>, now <strong>$200 USD only</strong>.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn--accent btn--lg" onClick={openModal}>
              Enroll Now — $200 USD
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <a href="#speaking-lab" className="btn btn--glass btn--lg">
              Try Speaking Lab
            </a>
          </div>

          <div className="hero-bottom-row">
            <ul className="hero-trust hero-trust--light" aria-label="Course guarantees">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span><s className="price-strike-light">€500</s> $200 USD one-time</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Lifetime access + updates
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                30-day speaking guarantee
              </li>
            </ul>

            <button
              type="button"
              className="video-toggle-btn"
              onClick={toggleVideo}
              aria-label={isVideoPlaying ? 'Pause background video' : 'Play background video'}
            >
              {isVideoPlaying ? 'Pause Video' : 'Play Video'}
            </button>
          </div>
        </div>

        <aside className="curiosity-card" aria-labelledby="curiosity-title">
          <div className="curiosity-card__header">
            <span className="badge badge--amber">Offer Unlocked</span>
            <span className="cohort-seats">Ends 2:00 AM</span>
          </div>

          <div className="student-unlocked-banner">
            <img
              src="/media/student-sachin.jpg"
              alt="Sachin Kumar"
              className="student-unlocked-banner__avatar"
            />
            <div>
              <div className="student-unlocked-banner__name">Sachin Kumar</div>
              <div className="student-unlocked-banner__status">
                Verified Student • €500 → $200 USD + 3 Bonuses Unlocked
              </div>
            </div>
          </div>

          <h2 id="curiosity-title" className="curiosity-card__title">
            The Secret Speaking Vault
          </h2>
          <p className="curiosity-card__desc">
            Every enrollment before the timer hits zero unlocks <strong>3 hidden speaking bonuses</strong> (worth $145) at no extra cost above your <strong>$200 USD</strong> tuition.
          </p>

          <div className="countdown-grid" role="timer" aria-label="Curiosity Vault Countdown">
            <div className="countdown-box">
              <span className="countdown-val">{pad2(timeLeft.days)}</span>
              <span className="countdown-unit">Days</span>
            </div>
            <div className="countdown-box">
              <span className="countdown-val">{pad2(timeLeft.hours)}</span>
              <span className="countdown-unit">Hours</span>
            </div>
            <div className="countdown-box">
              <span className="countdown-val">{pad2(timeLeft.minutes)}</span>
              <span className="countdown-unit">Mins</span>
            </div>
            <div className="countdown-box countdown-box--accent">
              <span className="countdown-val">{pad2(timeLeft.seconds)}</span>
              <span className="countdown-unit">Secs</span>
            </div>
          </div>

          <div className="vault-clues">
            <div className="vault-clues__top">
              <span>Peek inside the vault:</span>
              <button
                type="button"
                className="btn-link"
                disabled={revealedCount >= 3}
                onClick={() => setRevealedCount((c) => Math.min(3, c + 1))}
              >
                {revealedCount >= 3
                  ? 'All 3 Bonuses Revealed (3/3)'
                  : `Reveal Next Clue (${revealedCount}/3)`}
              </button>
            </div>
            <div className="vault-progress" aria-hidden="true">
              <div
                className="vault-progress__fill"
                style={{ width: `${(revealedCount / 3) * 100}%` }}
              />
            </div>

            <ul className="clue-list">
              {VAULT_BONUSES.map((bonus) => {
                const unlocked = bonus.id <= revealedCount;
                return (
                  <li
                    key={bonus.id}
                    className={`clue-item ${unlocked ? 'clue-item--unlocked' : 'clue-item--locked'}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      {unlocked ? (
                        <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                      ) : (
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      )}
                    </svg>
                    <span>
                      {unlocked ? (
                        <>
                          <strong>{bonus.title}</strong> {bonus.detail}
                        </>
                      ) : (
                        `Mystery Bonus #${bonus.id} — Click "Reveal Next Clue" to peek`
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="curiosity-card__footer">
            <button type="button" className="btn btn--primary btn--full" onClick={openModal}>
              Claim $200 Course + Vault Bonuses
            </button>
            <button type="button" className="btn-reset" onClick={resetTimer}>
              Ends at 2:00 AM (Sync Timer)
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
