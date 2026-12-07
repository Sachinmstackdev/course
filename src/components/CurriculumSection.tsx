'use client';

import { useState } from 'react';

const PHASES = [
  {
    id: 1,
    tab: 'Weeks 1–3: Sound & Survival',
    badge: 'Phase 01 • A1 Foundation',
    title: 'Weeks 1–3: Sound & Survival',
    desc: 'Master German umlauts (ä, ö, ü), the "ch" sound, and essential street-level phrases so locals understand you on day one.',
    lessons: [
      'Module 1: Decoding German Rhythm & Pronunciation',
      'Module 2: Introductions, Politeness & Asking for Help',
      'Module 3: Ordering Food, Transit & Numbers Under Pressure',
      'Live Challenge: Record Your 60-Second Self-Intro',
    ],
  },
  {
    id: 2,
    tab: 'Weeks 4–6: Daily Flow',
    badge: 'Phase 02 • Everyday Flow',
    title: 'Weeks 4–6: Daily Flow',
    desc: 'Build automatic sentence patterns for apartments, groceries, doctor appointments, and casual café small talk.',
    lessons: [
      'Module 4: Verb-Second Reflexes Without Overthinking',
      'Module 5: Shopping, Appointments & Phone Calls',
      'Module 6: Past-Tense Storytelling ("Perfekt" in Speech)',
      'Live Challenge: 5-Minute Unscripted Café Roleplay',
    ],
  },
  {
    id: 3,
    tab: 'Weeks 7–9: Storytelling',
    badge: 'Phase 03 • B1 Expression',
    title: 'Weeks 7–9: Storytelling & Opinions',
    desc: 'Connect ideas smoothly with weil, obwohl, and deshalb while sharing opinions on work, travel, and culture.',
    lessons: [
      'Module 7: Expressing Preferences, Plans & Disagreements',
      'Module 8: Workplace Standups & Clear Meeting Updates',
      'Module 9: Handling Fast Native Speech & Fillers (halt, eben, mal)',
      'Live Challenge: 10-Minute Peer Speaking Room',
    ],
  },
  {
    id: 4,
    tab: 'Weeks 10–12: Fluency',
    badge: 'Phase 04 • Real Fluency',
    title: 'Weeks 10–12: Fluency & Debates',
    desc: 'Speak spontaneously under pressure, handle unexpected follow-up questions, and sound natural with regional idioms.',
    lessons: [
      'Module 10: Nuance, Humor & Everyday German Idioms',
      'Module 11: Job Interviews & Apartment Negotiations',
      'Module 12: Capstone 15-Minute Native Conversation',
      'Graduation: Personalized 90-Day Fluency Roadmap',
    ],
  },
];

export function CurriculumSection() {
  const [activeId, setActiveId] = useState(1);
  const current = PHASES.find((p) => p.id === activeId) ?? PHASES[0];

  return (
    <section id="curriculum" className="curriculum">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">12-Week Roadmap</span>
          <h2>From First Hello to Confident Conversations</h2>
          <p>Four structured 3-week phases included in your $200 USD enrollment.</p>
        </div>

        <div className="phase-tabs" role="tablist" aria-label="Course Phases">
          {PHASES.map((phase) => (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={phase.id === activeId}
              className={`phase-tab ${phase.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(phase.id)}
            >
              {phase.tab}
            </button>
          ))}
        </div>

        <div className="phase-panel">
          <div className="phase-card">
            <div className="phase-card__meta">
              <span className="badge">{current.badge}</span>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
            </div>
            <ul className="phase-lessons">
              {current.lessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
