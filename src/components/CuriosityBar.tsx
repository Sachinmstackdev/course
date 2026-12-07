'use client';

import { pad2, useCourse } from './CourseProvider';

export function CuriosityBar() {
  const { timeLeft } = useCourse();

  return (
    <div className="curiosity-bar" role="region" aria-label="Curiosity Timer Offer">
      <div className="container curiosity-bar__inner">
        <div className="curiosity-bar__left">
          <span className="pulse-dot" aria-hidden="true" />
          <span className="curiosity-bar__label">Curiosity Vault closes in:</span>
          <div className="timer-inline" aria-live="polite" aria-atomic="true">
            <span className="timer-pill">{pad2(timeLeft.totalHours)}</span>
            <span className="timer-sep">:</span>
            <span className="timer-pill">{pad2(timeLeft.minutes)}</span>
            <span className="timer-sep">:</span>
            <span className="timer-pill">{pad2(timeLeft.seconds)}</span>
          </div>
          <span className="curiosity-bar__teaser">
            3 mystery speaking bonuses included — <s className="bar-strike">€500</s> <strong>$200 USD only</strong>
          </span>
        </div>
        <a href="#pricing" className="curiosity-bar__cta">
          Unlock for $200
        </a>
      </div>
    </div>
  );
}
