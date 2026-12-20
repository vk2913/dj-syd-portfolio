import { MessageCircle, Pause, Play } from 'lucide-react';
import { getWhatsAppBookingUrl, MY_TRACKS, SYD_PROFILE } from '../data/portfolio';
import { AudioDeckController } from '../hooks/useAudioDeck';
import { HeroGrainAtmosphere } from './HeroGrainAtmosphere';

interface HeroProps {
  onWatchReels: () => void;
  deck: AudioDeckController;
}

export function Hero({ onWatchReels, deck }: HeroProps) {
  const leadTrack = MY_TRACKS[0];
  const isLeadPlaying = deck.isPlaying && deck.playingTrackId === leadTrack.id;

  return (
    <section id="hero" className="hero-section">
      <HeroGrainAtmosphere />

      <div className="hero-bg-wrap">
        <img
          src="./media/syd-hero.jpg"
          alt="DJ SYD studio portrait"
          width={1344}
          height={756}
          className="hero-portrait"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-headline-block">
        <h1 className="hero-title" aria-label="DJ SYD">
          <span className="hero-title__dj hero-reveal">{SYD_PROFILE.prefix}</span>
          <span className="hero-title__name hero-reveal">{SYD_PROFILE.name}</span>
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
            className="pill-btn pill-btn--orange"
            onClick={() => void deck.toggleTrackPlayback(leadTrack)}
          >
            {isLeadPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '1px' }} />}
            {isLeadPlaying ? 'Pause Mix' : 'Play Mix'}
          </button>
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
            rel="noopener noreferrer"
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
