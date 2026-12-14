import { MessageCircle } from 'lucide-react';
import { getWhatsAppBookingUrl, SYD_PROFILE } from '../data/portfolio';

interface HeroProps {
  onWatchReels: () => void;
}

export function Hero({ onWatchReels }: HeroProps) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-wrap">
        <img
          src="./media/syd-hero.jpg"
          alt="DJ SYD studio portrait"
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
        <p className="hero-summary">{SYD_PROFILE.heroSummary}</p>

        <div className="hero-cta-group">
          <button
            type="button"
            className="pill-btn pill-btn--ghost"
            onClick={onWatchReels}
          >
            Watch Reels
          </button>
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noreferrer"
            className="pill-btn pill-btn--light"
          >
            <MessageCircle size={15} />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
