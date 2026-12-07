'use client';

import { useEffect, useState } from 'react';

const STORIES = [
  {
    quote:
      'Unlocking the €500 DeutschFlow course for $200 USD gave me the exact daily speaking drills I needed—within weeks I was holding real German conversations without hesitating.',
    author: 'Sachin Kumar',
    role: 'Verified Student • Offer Unlocked',
    image: '/media/student-sachin.jpg',
  },
  {
    quote:
      'After two years of apps I still froze in Berlin seminars. Six weeks into DeutschFlow, I was presenting ideas and debating confidently in German.',
    author: 'Aastha Narang',
    role: 'MPP 2026 • India / Berlin',
    image: '/media/testimonial-aastha.webp',
  },
  {
    quote:
      'What I appreciated was that DeutschFlow does not lose sight of real conversation—grammar matters, but speaking naturally in the real world is what unlocks everything.',
    author: 'Jakob Albrecht',
    role: 'MPP 2025 • Germany',
    image: '/media/testimonial-jakob.webp',
  },
  {
    quote:
      'Moving from hesitant textbook phrases to giving a full presentation in German felt effortless once the shadowing drills clicked—and getting it for $200 instead of €500 was unbeatable.',
    author: 'Kwame Mensah',
    role: 'Graduate Speaker • Berlin',
    image: '/media/about-campus.webp',
  },
];

export function StoriesCarousel() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAutoPlay(false);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || isPausedByHover) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % STORIES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [autoPlay, isPausedByHover]);

  const current = STORIES[index];

  return (
    <section id="stories" className="stories">
      <div className="container">
        <div className="stories-head">
          <div>
            <span className="eyebrow">Learner Testimonials</span>
            <h2>Real People Speaking Real German</h2>
          </div>
          <div className="carousel-controls">
            <button
              type="button"
              className="icon-btn"
              aria-label="Previous story"
              onClick={() => setIndex((i) => (i - 1 + STORIES.length) % STORIES.length)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={autoPlay ? 'Pause stories rotation' : 'Resume stories rotation'}
              aria-pressed={!autoPlay}
              onClick={() => setAutoPlay((v) => !v)}
            >
              {autoPlay ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Next story"
              onClick={() => setIndex((i) => (i + 1) % STORIES.length)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="story-card"
          aria-live="polite"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onFocus={() => setIsPausedByHover(true)}
          onBlur={() => setIsPausedByHover(false)}
        >
          <div className="story-card__media">
            <img src={current.image} alt={current.author} />
          </div>
          <div className="story-card__body">
            <svg
              className="story-quote-mark"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M11 7.5V14a3 3 0 0 1-3 3H6v-2h2a1 1 0 0 0 1-1v-1H6a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2zm9 0V14a3 3 0 0 1-3 3h-2v-2h2a1 1 0 0 0 1-1v-1h-3a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2z" />
            </svg>
            <blockquote className="story-quote">{current.quote}</blockquote>
            <div className="story-author">{current.author}</div>
            <div className="story-role">{current.role}</div>
          </div>
        </div>

        <div className="story-dots" role="tablist" aria-label="Choose testimonial">
          {STORIES.map((s, i) => (
            <button
              key={s.author}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`View testimonial from ${s.author}`}
              className={`story-dot ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
