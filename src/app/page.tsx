import { CourseProvider } from '@/components/CourseProvider';
import { CuriosityBar } from '@/components/CuriosityBar';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroVault } from '@/components/HeroVault';
import { AboutSection } from '@/components/AboutSection';
import { SpeakingLab } from '@/components/SpeakingLab';
import { CurriculumSection } from '@/components/CurriculumSection';
import { StoriesCarousel } from '@/components/StoriesCarousel';
import { PricingSection } from '@/components/PricingSection';
import { EnrollModal } from '@/components/EnrollModal';

export default function HomePage() {
  return (
    <CourseProvider>
      <CuriosityBar />
      <SiteHeader />

      <main>
        <HeroVault />

        <section className="trust-strip" aria-label="Course outcomes and proof">
          <div className="container trust-grid">
            <div>
              <span className="trust-stat__val">4.9 / 5</span>
              <span className="trust-stat__label">Average Learner Rating</span>
            </div>
            <div>
              <span className="trust-stat__val">2,400+</span>
              <span className="trust-stat__label">Active German Speakers</span>
            </div>
            <div>
              <span className="trust-stat__val">120+</span>
              <span className="trust-stat__label">Native Audio Shadowing Drills</span>
            </div>
            <div>
              <span className="trust-stat__val">
                <s className="price-strike-sm">€500</s> $200
              </span>
              <span className="trust-stat__label">USD One-Time Tuition</span>
            </div>
          </div>
        </section>

        <AboutSection />

        <section className="pillars">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Why Most Learners Freeze</span>
              <h2>You don&apos;t have a vocabulary problem. You have a speaking-reflex problem.</h2>
            </div>
            <div className="pillars-grid">
              <article className="pillar-card">
                <div className="pillar-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                </div>
                <h3>Shadowing Method</h3>
                <p>Speak 20 minutes a day alongside native Berlin &amp; Munich speakers at 0.75x and 1.0x speed.</p>
              </article>

              <article className="pillar-card">
                <div className="pillar-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <h3>Real-World Dialogues</h3>
                <p>Order coffee, negotiate rent, handle doctor visits, and lead meetings without translating in your head.</p>
              </article>

              <article className="pillar-card">
                <div className="pillar-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </div>
                <h3>Zero Grammar Overload</h3>
                <p>Absorb der/die/das and verb-second word order naturally through high-frequency spoken chunks.</p>
              </article>
            </div>
          </div>
        </section>

        <SpeakingLab />
        <CurriculumSection />
        <StoriesCarousel />
        <PricingSection />

        <section className="faq">
          <div className="container faq-container">
            <div className="section-head">
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="faq-list">
              <details className="faq-item" open>
                <summary>Do I need any prior German knowledge?</summary>
                <p>
                  No. Weeks 1–3 start from absolute zero with sound training and high-frequency phrases, while still moving fast enough to keep intermediate learners engaged.
                </p>
              </details>
              <details className="faq-item">
                <summary>Is $200 USD a monthly fee or a one-time payment?</summary>
                <p>
                  It is a single one-time payment of $200 USD (reduced from our standard €500 EUR tuition). You get lifetime access to all 12 weeks of lessons, updates, and any Curiosity Vault bonuses unlocked before the timer expires.
                </p>
              </details>
              <details className="faq-item">
                <summary>What happens when the Curiosity Timer reaches 00:00:00?</summary>
                <p>
                  The core course remains available at $200 USD, but the 3 Mystery Speaking Bonuses inside the Curiosity Vault are locked until the next cohort opens.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>DeutschFlow</strong> — Spoken German Mastery ($200 USD)
          </p>
          <p className="footer-copy">© 2026 DeutschFlow. Built for confident real-world speaking.</p>
        </div>
      </footer>

      <EnrollModal />
    </CourseProvider>
  );
}
