import { useCallback, useEffect, useRef, useState } from 'react';
import { MY_TRACKS, TrackCardItem } from '../data/portfolio';

export interface AudioDeckController {
  selectedIndex: number;
  setSelectedIndex: (idx: number) => void;
  playingTrackId: string | null;
  playingTrack: TrackCardItem;
  activeTrack: TrackCardItem;
  isPlaying: boolean;
  hasStarted: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  toggleTrackPlayback: (track: TrackCardItem) => Promise<void>;
  pausePlayback: () => void;
  stepTrack: (delta: number) => void;
  scrubTo: (seconds: number) => void;
  toggleMute: () => void;
  dismissMiniPlayer: () => void;
}

export function useAudioDeck(): AudioDeckController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedIdRef = useRef<string>(MY_TRACKS[0].id);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(MY_TRACKS[0].audioSrc);
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
      audioRef.current = null;
    };
  }, []);

  const toggleTrackPlayback = useCallback(
    async (track: TrackCardItem) => {
      const audio = audioRef.current;
      if (!audio) return;

      const targetIndex = MY_TRACKS.findIndex((t) => t.id === track.id);
      if (targetIndex >= 0) setSelectedIndex(targetIndex);

      if (loadedIdRef.current === track.id && playingTrackId === track.id) {
        if (!audio.paused) {
          audio.pause();
        } else {
          await audio.play().catch(() => {});
          setHasStarted(true);
        }
        return;
      }

      if (loadedIdRef.current !== track.id) {
        audio.src = track.audioSrc;
        audio.load();
        loadedIdRef.current = track.id;
        setCurrentTime(0);
      }

      setPlayingTrackId(track.id);
      setHasStarted(true);
      await audio.play().catch(() => {});
    },
    [playingTrackId]
  );

  const pausePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  const stepTrack = useCallback(
    (delta: number) => {
      const currentIdx = Math.max(
        0,
        MY_TRACKS.findIndex((t) => t.id === (playingTrackId || MY_TRACKS[selectedIndex]?.id))
      );
      const nextIdx = ((currentIdx + delta) % MY_TRACKS.length + MY_TRACKS.length) % MY_TRACKS.length;
      const nextTrack = MY_TRACKS[nextIdx];
      if (nextTrack) {
        void toggleTrackPlayback(nextTrack);
      }
    },
    [playingTrackId, selectedIndex, toggleTrackPlayback]
  );

  const scrubTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  const dismissMiniPlayer = useCallback(() => {
    pausePlayback();
    setHasStarted(false);
  }, [pausePlayback]);

  const activeTrack = MY_TRACKS[selectedIndex] || MY_TRACKS[0];
  const playingTrack = MY_TRACKS.find((t) => t.id === playingTrackId) || activeTrack;

  return {
    selectedIndex,
    setSelectedIndex,
    playingTrackId,
    playingTrack,
    activeTrack,
    isPlaying,
    hasStarted,
    currentTime,
    duration,
    isMuted,
    toggleTrackPlayback,
    pausePlayback,
    stepTrack,
    scrubTo,
    toggleMute,
    dismissMiniPlayer,
  };
}

export function formatTrackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
