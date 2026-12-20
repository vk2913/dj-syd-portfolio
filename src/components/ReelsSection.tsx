import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  ExternalLink,
  Instagram,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DEFAULT_REELS, ReelItem, ReelsApiResponse, SYD_PROFILE } from '../data/portfolio';

interface ReelsSectionProps {
  selectedReel: ReelItem | null;
  onSelectReel: (reel: ReelItem | null) => void;
  onWillPlayReel?: () => void;
}

function normalizeDirectFeed(raw: unknown): ReelItem[] {
  const obj = raw as { posts?: unknown[]; data?: unknown[] };
  const items = Array.isArray(raw) ? raw : Array.isArray(obj?.posts) ? obj.posts : Array.isArray(obj?.data) ? obj.data : [];
  return items
    .map((entry) => entry as Record<string, unknown>)
    .filter((item) => {
      const type = String(item.media_type || item.mediaType || item.type || '').toUpperCase();
      const permalink = String(item.permalink || item.url || '');
      return type === 'VIDEO' || type === 'REELS' || permalink.includes('/reel/');
    })
    .map((item) => {
      const permalink = String(item.permalink || item.url || '');
      const match = permalink.match(/\/reel\/([^/?#]+)/i);
      const shortcode = match ? match[1] : String(item.id || '');
      const caption = String(item.caption || item.prunedCaption || '');
      const firstLine = caption.split('\n')[0]?.replace(/#\S+/g, '').trim() || 'DJ SYD Reel';
      return {
        id: String(item.id || shortcode),
        shortcode,
        permalink: permalink || `https://www.instagram.com/reel/${shortcode}/`,
        embedUrl: shortcode ? `https://www.instagram.com/reel/${shortcode}/embed/` : '',
        title: firstLine.length > 52 ? `${firstLine.slice(0, 49)}...` : firstLine,
        audioTitle: `@${SYD_PROFILE.handle}`,
        caption: caption || 'New Reel from @sydx.dj on Instagram.',
        timestamp: String(item.timestamp || new Date().toISOString()),
        thumbnailUrl: String(item.thumbnailUrl || item.thumbnail_url || ''),
        videoUrl: String(item.mediaUrl || item.media_url || ''),
        source: 'live-feed',
      };
    })
    .slice(0, 12);
}

function parseViewsCount(views?: string): number {
  if (!views) return 0;
  const num = Number(String(views).replace(/[^0-9]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function sortReelsByViews(list: ReelItem[]): ReelItem[] {
  return [...list].sort((a, b) => parseViewsCount(b.views) - parseViewsCount(a.views));
}

export function ReelsSection({ selectedReel, onSelectReel, onWillPlayReel }: ReelsSectionProps) {
  const [reels, setReels] = useState<ReelItem[]>(() => sortReelsByViews(DEFAULT_REELS));
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    let active = true;
    const envFeed = (import.meta as { env?: Record<string, string> }).env?.VITE_REELS_FEED_URL || '';

    async function syncSilently() {
      if (envFeed) {
        try {
          const res = await fetch(envFeed);
          if (res.ok) {
            const parsed = normalizeDirectFeed(await res.json());
            if (active && parsed.length > 0) setReels(sortReelsByViews(parsed));
            return;
          }
        } catch {
          // Keep bundled reels
        }
      }

      try {
        const res = await fetch('./api/reels');
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const data = (await res.json()) as ReelsApiResponse;
          if (active && Array.isArray(data.reels) && data.reels.length > 0) {
            setReels(sortReelsByViews(data.reels));
          }
        }
      } catch {
        // Static deploy uses bundled faststart MP4 reels
      }
    }

    void syncSilently();
    return () => {
      active = false;
    };
  }, []);

  const pauseAllVideosExcept = (keepId: string | null) => {
    Object.entries(videoRefs.current).forEach(([id, vid]) => {
      if (id !== keepId && vid && !vid.paused) {
        vid.pause();
      }
    });
  };

  const toggleCardPlay = (reel: ReelItem) => {
    const vid = videoRefs.current[reel.id];
    if (!vid) {
      onSelectReel(reel);
      return;
    }

    if (vid.paused) {
      onWillPlayReel?.();
      pauseAllVideosExcept(reel.id);
      void vid.play().catch(() => {});
      setPlayingId(reel.id);
    } else {
      vid.pause();
      setPlayingId(null);
    }
  };

  const toggleMute = (id: string) => {
    const vid = videoRefs.current[id];
    const nextMuted = !(mutedMap[id] ?? false);
    if (vid) vid.muted = nextMuted;
    setMutedMap((prev) => ({ ...prev, [id]: nextMuted }));
  };

  const handleOpenTheater = (reel: ReelItem) => {
    onWillPlayReel?.();
    pauseAllVideosExcept(null);
    setPlayingId(null);
    onSelectReel(reel);
  };

  return (
    <section id="instagram-reels" className="page-section reels-section">
      {/* Clean Instagram Profile Banner */}
      <div className="ig-profile-banner">
        <div className="ig-profile-left">
          <div className="ig-avatar-ring">
            <img
              src="./media/syd-hero.jpg"
              alt="DJ SYD profile"
              className="ig-avatar-img"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <div className="ig-handle-row">
              <span className="ig-handle">@{SYD_PROFILE.handle}</span>
              <BadgeCheck size={17} color="#3897f0" aria-label="Verified on Instagram" />
            </div>
            <h2 className="ig-display-name">{SYD_PROFILE.displayName}</h2>
            <p className="ig-bio">{SYD_PROFILE.igBio}</p>
            <p className="ig-stats-line">{SYD_PROFILE.followers} Followers · Featured Reels</p>
          </div>
        </div>

        <a
          href={SYD_PROFILE.instagramReelsUrl}
          target="_blank"
          rel="noreferrer"
          className="pill-btn pill-btn--orange"
        >
          <Instagram size={15} />
          Follow @{SYD_PROFILE.handle}
        </a>
      </div>

      {/* Smooth 4-Col Desktop / Swipeable Mobile Carousel */}
      <div className="reels-grid">
        {reels.map((reel) => {
          const isPlaying = playingId === reel.id;
          const isMuted = mutedMap[reel.id] ?? false;

          return (
            <article key={reel.id} className="reel-card">
              <div
                className="reel-embed-stage"
                onClick={() => toggleCardPlay(reel)}
                style={{ cursor: 'pointer' }}
              >
                {reel.videoUrl ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoUrl}
                    poster={reel.thumbnailUrl || undefined}
                    className="reel-video-el"
                    playsInline
                    loop
                    preload="none"
                    muted={isMuted}
                    onEnded={() => setPlayingId((curr) => (curr === reel.id ? null : curr))}
                  />
                ) : reel.thumbnailUrl ? (
                  <img src={reel.thumbnailUrl} alt={reel.title} className="reel-thumb-img" />
                ) : null}

                <div className="reel-stage-scrim" aria-hidden="true" />

                {reel.views && (
                  <div className="reel-stage-top">
                    <span>{reel.views} plays</span>
                  </div>
                )}

                <div className={`reel-center-play ${isPlaying ? 'reel-center-play--hidden' : ''}`}>
                  <span className="release-play-circle" style={{ width: '54px', height: '54px' }}>
                    {isPlaying ? <Pause size={21} /> : <Play size={21} style={{ marginLeft: '2px' }} />}
                  </span>
                </div>

                <div className="reel-stage-bottom" onClick={(e) => e.stopPropagation()}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {reel.videoUrl && (
                      <button
                        type="button"
                        className="reel-mini-btn"
                        onClick={() => toggleMute(reel.id)}
                        aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
                      >
                        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      </button>
                    )}
                    <button
                      type="button"
                      className="reel-mini-btn"
                      onClick={() => handleOpenTheater(reel)}
                      aria-label={`Fullscreen ${reel.title}`}
                    >
                      <Maximize2 size={14} />
                    </button>
                  </div>

                  <a
                    href={reel.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="reel-mini-btn"
                    title="Open on Instagram"
                  >
                    IG <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="reel-card-body">
                <div>
                  <div className="reel-card-title">{reel.title}</div>
                  <div className="reel-card-audio">{reel.audioTitle}</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Reel Fullscreen Modal */}
      {selectedReel && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedReel.title}
          onClick={() => onSelectReel(null)}
        >
          <div className="modal-panel modal-panel--reel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>{selectedReel.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--accent-bright)' }}>
                  @{SYD_PROFILE.handle}
                </div>
              </div>
              <button
                type="button"
                className="pill-btn pill-btn--ghost"
                style={{ padding: '7px 11px' }}
                onClick={() => onSelectReel(null)}
                aria-label="Close reel modal"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ height: 'min(72vh, 620px)', width: '100%', borderRadius: '10px', overflow: 'hidden', background: '#000' }}>
              {selectedReel.videoUrl ? (
                <video
                  src={selectedReel.videoUrl}
                  poster={selectedReel.thumbnailUrl || undefined}
                  controls
                  autoPlay
                  playsInline
                  loop
                  style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }}
                />
              ) : (
                <iframe
                  src={selectedReel.embedUrl}
                  className="reel-embed-iframe"
                  title={selectedReel.title}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
              <a
                href={selectedReel.permalink}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--orange"
                style={{ padding: '8px 16px', fontSize: '13px' }}
              >
                Open on Instagram <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
