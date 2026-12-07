'use client';

import { pad2, useCourse } from './CourseProvider';

export function PricingSection() {
  const { timeLeft, openModal } = useCourse();

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-card">
          <div className="pricing-card__left">
            <span className="badge badge--amber">All-Inclusive Tuition</span>
            <h2>DeutschFlow Complete Speaking Course</h2>
            <p className="pricing-lead">
              Everything you need to go from hesitant beginner to confident German speaker in 12 weeks—without monthly subscriptions.
            </p>
            <ul className="pricing-features">
              <li>120+ HD Video &amp; Native Shadowing Audio Lessons</li>
              <li>Interactive Speaking Lab &amp; Pronunciation Drills</li>
              <li>Weekly Live Group Speaking Rooms (90 days)</li>
              <li>Printable Phrasebooks &amp; Anki Conversation Decks</li>
              <li>
                <strong>Curiosity Vault:</strong> 3 Mystery Bonuses (unlocked before timer ends)
              </li>
            </ul>
          </div>

          <div className="pricing-card__right">
            <div className="price-compare">
              <span className="price-was">Was <s>€500 EUR</s></span>
              <span className="badge badge--amber">Special Offer</span>
            </div>
            <div className="price-tag">
              <span className="price-currency">$</span>
              <span className="price-amount">200</span>
              <span className="price-code">USD</span>
            </div>
            <p className="price-note">Only $200 USD (one-time) • Lifetime access</p>

            <div className="pricing-timer-box">
              <span>Curiosity Timer:</span>
              <strong>
                {pad2(timeLeft.totalHours)}:{pad2(timeLeft.minutes)}:{pad2(timeLeft.seconds)}
              </strong>
            </div>

            <button
              type="button"
              className="btn btn--accent btn--lg btn--full"
              onClick={openModal}
            >
              Enroll Now for $200 USD
            </button>
            <p className="guarantee-note">
              30-day &ldquo;Speak or Refund&rdquo; guarantee. Zero risk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
