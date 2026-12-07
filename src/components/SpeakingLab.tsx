'use client';

import { useState } from 'react';

const PHRASES = [
  {
    tag: 'Café & Daily Life',
    de: 'Ich hätte gern einen Kaffee zum Mitnehmen.',
    phonetic: 'ikh HET-uh gairn AY-nen KAF-ee tsoom MIT-nay-men',
    en: '"I would like a coffee to go, please."',
  },
  {
    tag: 'Small Talk',
    de: 'Wie lange wohnen Sie schon hier in Berlin?',
    phonetic: 'vee LANG-uh VOH-nen zee shohn heer in Ber-LEEN',
    en: '"How long have you been living here in Berlin?"',
  },
  {
    tag: 'Work & Meetings',
    de: 'Können wir das kurz auf Deutsch besprechen?',
    phonetic: 'KUR-nen veer das koorts owf doytsh buh-SHPRE-khen',
    en: '"Can we briefly discuss this in German?"',
  },
  {
    tag: 'Curiosity Idiom',
    de: 'Übung macht den Meister!',
    phonetic: 'OO-boong makht dayn MY-ster',
    en: '"Practice makes the master!"',
  },
];

export function SpeakingLab() {
  const [speed, setSpeed] = useState<0.75 | 1>(0.75);
  const [status, setStatus] = useState('');
  const [activePhrase, setActivePhrase] = useState<string | null>(null);

  const handleSpeak = (phrase: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatus(`Audio preview unavailable in this browser. Practice aloud: "${phrase}"`);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = 'de-DE';
    utterance.rate = speed;

    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (germanVoice) utterance.voice = germanVoice;

    utterance.onstart = () => {
      setActivePhrase(phrase);
      setStatus(`Speaking (${speed}x): "${phrase}"`);
    };
    utterance.onend = () => setActivePhrase(null);
    utterance.onerror = () => {
      setActivePhrase(null);
      setStatus(`Practice aloud (${speed}x): "${phrase}"`);
    };

    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="speaking-lab" className="speaking-lab">
      <div className="container">
        <div className="lab-header">
          <div>
            <span className="eyebrow">Interactive Preview</span>
            <h2>Try the German Speaking Lab</h2>
            <p>
              Click any phrase below to hear native German pronunciation, adjust speed, and practice aloud.
            </p>
          </div>
          <div className="speed-toggle" role="group" aria-label="Playback Speed">
            <button
              type="button"
              aria-pressed={speed === 0.75}
              className={`speed-btn ${speed === 0.75 ? 'is-active' : ''}`}
              onClick={() => {
                setSpeed(0.75);
                setStatus('Playback speed set to 0.75x.');
              }}
            >
              Slow (0.75x)
            </button>
            <button
              type="button"
              aria-pressed={speed === 1}
              className={`speed-btn ${speed === 1 ? 'is-active' : ''}`}
              onClick={() => {
                setSpeed(1);
                setStatus('Playback speed set to 1.0x.');
              }}
            >
              Native (1.0x)
            </button>
          </div>
        </div>

        <div className="phrase-grid">
          {PHRASES.map((item) => {
            const isPlaying = activePhrase === item.de;
            return (
              <article
                key={item.de}
                className={`phrase-card ${isPlaying ? 'phrase-card--playing' : ''}`}
              >
                <div className="phrase-card__top">
                  <span className="phrase-tag">{item.tag}</span>
                  {isPlaying && <span className="playing-pill">Playing...</span>}
                </div>
                <h3 className="phrase-de">{item.de}</h3>
              <p className="phrase-phonetic">{item.phonetic}</p>
              <p className="phrase-en">{item.en}</p>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => handleSpeak(item.de)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Listen &amp; Repeat
              </button>
            </article>
            );
          })}
        </div>
        <p className="speech-status" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
