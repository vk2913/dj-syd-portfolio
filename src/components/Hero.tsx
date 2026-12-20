import { MessageCircle, Pause, Play, PlayCircle } from 'lucide-react';
import { getWhatsAppBookingUrl, MY_TRACKS, SYD_PROFILE } from '../data/portfolio';
import { AudioDeckController } from '../hooks/useAudioDeck';
import { HeroGrainAtmosphere } from './HeroGrainAtmosphere';
import { StarButton } from './ui/star-button';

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
          src="./media/syd-hero.jpg?v=orig"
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
          <StarButton
            type="button"
            variant="orange"
            icon={isLeadPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '1px' }} />}
            onClick={() => void deck.toggleTrackPlayback(leadTrack)}
          >
            {isLeadPlaying ? 'Pause Mix' : 'Play Mix'}
          </StarButton>
          <StarButton
            type="button"
            variant="ghost"
            icon={<PlayCircle size={15} />}
            onClick={onWatchReels}
          >
            Watch Reels
          </StarButton>
          <StarButton
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="light"
            icon={<MessageCircle size={15} />}
          >
            Book on WhatsApp
          </StarButton>
        </div>
      </div>
    </section>
  );
}
