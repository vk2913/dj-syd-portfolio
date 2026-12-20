import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MY_TRACKS, TrackCardItem } from '../data/portfolio';
import LiquidDrag, { LiquidDragItem } from './LiquidDrag';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TracksSection() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const supportsWebGL2 = useMemo(() => {
    try {
      const nav = navigator as { deviceMemory?: number; connection?: { saveData?: boolean } };
      if (nav.connection?.saveData || (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2)) {
        return false;
      }
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2'));
    } catch {
      return false;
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

  const activeTrack: TrackCardItem = MY_TRACKS[selectedIndex] || MY_TRACKS[0];
  const playingTrack = MY_TRACKS.find((t) => t.id === playingTrackId) || activeTrack;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggleTrackPlayback = async (track: TrackCardItem) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingTrackId === track.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }

    setPlayingTrackId(track.id);
    setCurrentTime(0);
    audio.src = track.audioSrc;
    audio.load();
    await audio.play().catch(() => {});
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="tracks" className="page-section tracks-section">
      <audio ref={audioRef} preload="metadata" src={MY_TRACKS[0].audioSrc} />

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
            maxDpr={1.5}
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
              <img src={track.src} alt={track.alt} />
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
          <div className="track-deck-name">{playingTrack.title}</div>
          <div className="track-deck-sub">
            {playingTrack.subtitle} · {formatTime(currentTime)} / {duration ? formatTime(duration) : playingTrack.durationLabel}
          </div>
        </div>

        <input
          type="range"
          className="track-deck-range"
          min={0}
          max={duration || 100}
          value={Math.min(currentTime, duration || 100)}
          onChange={(e) => handleScrub(Number(e.target.value))}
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
