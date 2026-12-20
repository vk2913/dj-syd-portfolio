import { Pause, Play, SkipForward, X } from 'lucide-react';
import { AudioDeckController } from '../hooks/useAudioDeck';

interface FloatingPlayerProps {
  deck: AudioDeckController;
  onJumpToTracks: () => void;
}

export function FloatingPlayer({ deck, onJumpToTracks }: FloatingPlayerProps) {
  if (!deck.hasStarted) return null;

  const track = deck.playingTrack;
  const pct = deck.duration > 0 ? Math.min(100, (deck.currentTime / deck.duration) * 100) : 0;

  return (
    <aside className="floating-player" aria-label="Now playing mini player">
      <div className="floating-player__progress" style={{ width: `${pct}%` }} aria-hidden="true" />

      <button
        type="button"
        className="floating-player__info"
        onClick={onJumpToTracks}
        title="Jump to My Tracks"
      >
        <img src={track.src} alt="" width={36} height={36} className="floating-player__thumb" />
        <div className="floating-player__text">
          <div className="floating-player__title">
            {deck.isPlaying && (
              <span className="eq-bars eq-bars--mini" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            )}
            <span>{track.title}</span>
          </div>
          <span className="floating-player__sub">{track.subtitle}</span>
        </div>
      </button>

      <div className="floating-player__actions">
        <button
          type="button"
          className="floating-player__btn floating-player__btn--primary"
          onClick={() => void deck.toggleTrackPlayback(track)}
          aria-label={deck.isPlaying ? 'Pause track' : 'Play track'}
        >
          {deck.isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: '1px' }} />}
        </button>

        <button
          type="button"
          className="floating-player__btn"
          onClick={() => deck.stepTrack(1)}
          aria-label="Next track"
        >
          <SkipForward size={14} />
        </button>

        <button
          type="button"
          className="floating-player__btn"
          onClick={deck.dismissMiniPlayer}
          aria-label="Close mini player"
        >
          <X size={14} />
        </button>
      </div>
    </aside>
  );
}
