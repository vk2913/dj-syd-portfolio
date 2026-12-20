import { useMemo } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MY_TRACKS } from '../data/portfolio';
import { AudioDeckController, formatTrackTime } from '../hooks/useAudioDeck';
import LiquidDrag, { LiquidDragItem } from './LiquidDrag';

interface TracksSectionProps {
  deck: AudioDeckController;
}

export function TracksSection({ deck }: TracksSectionProps) {
  const {
    selectedIndex,
    setSelectedIndex,
    playingTrackId,
    playingTrack,
    activeTrack,
    isPlaying,
    currentTime,
    duration,
    isMuted,
    toggleTrackPlayback,
    scrubTo,
    toggleMute,
  } = deck;

  const { supportsWebGL2, maxDpr } = useMemo(() => {
    try {
      const nav = navigator as { deviceMemory?: number; connection?: { saveData?: boolean } };
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      if (nav.connection?.saveData || (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2)) {
        return { supportsWebGL2: false, maxDpr: 1 };
      }
      const c = document.createElement('canvas');
      return { supportsWebGL2: Boolean(c.getContext('webgl2')), maxDpr: coarse ? 1.25 : 1.5 };
    } catch {
      return { supportsWebGL2: false, maxDpr: 1 };
    }
  }, []);

  const liquidItems: LiquidDragItem[] = useMemo(
    () =>
      MY_TRACKS.map((track) => ({
        title: track.title,
        image: track.src,
        background: track.background || '#0a0a0c',
        color: track.color || '#ffffff',
        imageScale: 1.08,
        alt: track.alt,
      })),
    []
  );

  return (
    <section id="tracks" className="page-section tracks-section">
      <div className="tracks-header">
        <div>
          <span className="section-label">ORIGINALS &amp; REMIXES</span>
          <h2 className="tracks-title">My Tracks</h2>
        </div>
        <p className="tracks-hint">Drag or tap a cover to listen</p>
      </div>

      {supportsWebGL2 ? (
        <div className="tracks-carousel-wrap">
          <LiquidDrag
            items={liquidItems}
            initialIndex={0}
            activeIndex={selectedIndex}
            duration={0.85}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={1}
            imageSize={1}
            rotateImages={false}
            fontFamily="'Archivo Narrow', 'Space Grotesk', sans-serif"
            fontWeight={700}
            maxDpr={maxDpr}
            draggable
            keyboard
            showArrows
            loop
            ariaLabel="DJ SYD tracks carousel"
            onIndexChange={(index) => setSelectedIndex(index)}
            onSelect={(index) => {
              const targetTrack = MY_TRACKS[index];
              if (targetTrack) {
                setSelectedIndex(index);
                void toggleTrackPlayback(targetTrack);
              }
            }}
          />
        </div>
      ) : (
        <div className="tracks-fallback-strip">
          {MY_TRACKS.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              className={`tracks-fallback-card ${selectedIndex === idx ? 'tracks-fallback-card--active' : ''}`}
              onClick={() => {
                setSelectedIndex(idx);
                void toggleTrackPlayback(track);
              }}
            >
              <img src={track.src} alt={track.alt} loading="lazy" decoding="async" />
              <span>{track.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Sleek Mobile-Friendly Track Bar */}
      <div className="track-deck-bar">
        <button
          type="button"
          className="pill-btn pill-btn--orange"
          style={{ padding: '10px 18px' }}
          onClick={() => void toggleTrackPlayback(activeTrack)}
        >
          {isPlaying && playingTrackId === activeTrack.id ? <Pause size={15} /> : <Play size={15} />}
          {isPlaying && playingTrackId === activeTrack.id ? 'Pause' : 'Play'}
        </button>

        <div className="track-deck-meta">
          <div className="track-deck-name">
            {isPlaying && (
              <span className="eq-bars eq-bars--mini" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            )}
            <span>{playingTrack.title}</span>
          </div>
          <div className="track-deck-sub">
            {playingTrack.subtitle} · {formatTrackTime(currentTime)} /{' '}
            {duration ? formatTrackTime(duration) : playingTrack.durationLabel}
          </div>
        </div>

        <input
          type="range"
          className="track-deck-range"
          min={0}
          max={duration || 100}
          value={Math.min(currentTime, duration || 100)}
          onChange={(e) => scrubTo(Number(e.target.value))}
          aria-label="Seek track"
        />

        <button
          type="button"
          className="pill-btn pill-btn--ghost"
          style={{ padding: '8px 12px' }}
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute track' : 'Mute track'}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      {/* Quick 1-Tap Track Selector Pills */}
      <div className="track-pills-row">
        {MY_TRACKS.map((track, idx) => {
          const isCurrentPlaying = isPlaying && playingTrackId === track.id;
          const isFocused = selectedIndex === idx;
          return (
            <button
              key={track.id}
              type="button"
              className={`track-pill ${isFocused || isCurrentPlaying ? 'track-pill--active' : ''}`}
              onClick={() => {
                setSelectedIndex(idx);
                void toggleTrackPlayback(track);
              }}
            >
              {isCurrentPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{track.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
