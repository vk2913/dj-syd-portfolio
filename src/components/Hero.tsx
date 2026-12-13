import { SYD_PROFILE } from '../data/portfolio';

interface HeroProps {
  onWatchReels: () => void;
  onBookNow: () => void;
}

export function Hero({ onWatchReels, onBookNow }: HeroProps) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-wrap">
        <img
          src="./media/syd-hero.jpg"
          alt="DJ SYD studio portrait with amber light trails"
          className="hero-portrait"
        />
      </div>
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-headline-block">
        <h1 className="hero-title" aria-label="DJ SYD">
          <span className="hero-title__dj hero-reveal">{SYD_PROFILE.prefix}</span>
          <span className="hero-title__name hero-reveal">
            {SYD_PROFILE.name}
            <span className="hero-title__reg">®</span>
          </span>
        </h1>

        <div className="hero-meta-row hero-reveal">
          <span>{SYD_PROFILE.taglineLeft}</span>
          <span>{SYD_PROFILE.taglineRight}</span>
        </div>
      </div>

      <div className="hero-bottom-row hero-reveal">
        <ul className="hero-bullets">
          {SYD_PROFILE.heroBullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="pill-btn pill-btn--ghost"
            onClick={onWatchReels}
          >
            Instagram &amp; Reels
          </button>
          <button
            type="button"
            className="pill-btn pill-btn--light"
            onClick={onBookNow}
          >
            Intro &amp; Booking
          </button>
        </div>
      </div>
    </section>
  );
}
