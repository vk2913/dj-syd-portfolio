import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  ExternalLink,
  Instagram,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
  Settings2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DEFAULT_REELS, ReelItem, ReelsApiResponse, SYD_PROFILE } from '../data/portfolio';

const STORAGE_KEY_FEED = 'dj_syd_reels_feed_url';

interface ReelsSectionProps {
  selectedReel: ReelItem | null;
  onSelectReel: (reel: ReelItem | null) => void;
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
        audioTitle: `@${SYD_PROFILE.handle} // Live Reel`,
        caption: caption || 'New Reel from @sydx.dj on Instagram.',
        timestamp: String(item.timestamp || new Date().toISOString()),
        thumbnailUrl: String(item.thumbnailUrl || item.thumbnail_url || ''),
        videoUrl: String(item.mediaUrl || item.media_url || ''),
        source: 'live-feed',
      };
    })
    .slice(0, 12);
}

export function ReelsSection({ selectedReel, onSelectReel }: ReelsSectionProps) {
  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS);
  const [syncMode, setSyncMode] = useState<string>('cached-mp4');
  const [syncNote, setSyncNote] = useState<string>(
    'Playing native HD Reels synced from @sydx.dj. Connect Behold.so or Meta API for automatic live updates.'
  );
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [syncModalOpen, setSyncModalOpen] = useState<boolean>(false);
  const [customFeedUrl, setCustomFeedUrl] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_FEED) || '';
    } catch {
      return '';
    }
  });
  const [draftFeedUrl, setDraftFeedUrl] = useState<string>(customFeedUrl);

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const loadReels = useCallback(
    async (forceRefresh = false, overrideFeedUrl?: string) => {
      setLoading(true);
      const feed = (overrideFeedUrl !== undefined ? overrideFeedUrl : customFeedUrl).trim();

      try {
        // 1. Try backend /api/reels first (Node / Vite / Vercel)
        const params = new URLSearchParams();
        if (forceRefresh) params.set('refresh', '1');
        if (feed) params.set('feedUrl', feed);

        const res = await fetch(`./api/reels?${params.toString()}`);
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as ReelsApiResponse;
          if (Array.isArray(data.reels) && data.reels.length > 0) {
            setReels(data.reels);
          }
          setSyncMode(data.syncMode || 'snapshot');
          setSyncNote(data.note || '');
          setUpdatedAt(data.updatedAt || '');
          return;
        }
        throw new Error('Static host fallback');
      } catch {
        // 2. Static host (e.g. GitHub Pages): fetch Behold JSON feed directly in browser if configured
        if (feed) {
          try {
            const directRes = await fetch(feed);
            if (directRes.ok) {
              const directJson = (await directRes.json()) as unknown;
              const parsed = normalizeDirectFeed(directJson);
              if (parsed.length > 0) {
                setReels(parsed);
                setSyncMode('live-feed');
                setSyncNote('Auto-synced live via Behold JSON feed.');
                setUpdatedAt(new Date().toISOString());
                return;
              }
            }
          } catch {
            // Fall through to cached MP4 reels
          }
        }
        setReels(DEFAULT_REELS);
        setSyncMode('cached-mp4');
        setSyncNote(
          'Native 60fps MP4 Reels synced from @sydx.dj. Connect Behold.so in Auto-Sync Setup for automatic future posts.'
        );
        setUpdatedAt(new Date().toISOString());
      } finally {
        setLoading(false);
      }
    },
    [customFeedUrl]
  );

  useEffect(() => {
    void loadReels(false);
  }, [loadReels]);

  const isLive = syncMode === 'live-feed' || syncMode === 'graph-api' || syncMode === 'instagram-public';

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
    pauseAllVideosExcept(null);
    setPlayingId(null);
    onSelectReel(reel);
  };

  const handleSaveFeedUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftFeedUrl.trim();
    try {
      if (trimmed) {
        window.localStorage.setItem(STORAGE_KEY_FEED, trimmed);
      } else {
        window.localStorage.removeItem(STORAGE_KEY_FEED);
      }
    } catch {
      // Ignore storage errors
    }
    setCustomFeedUrl(trimmed);
    setSyncModalOpen(false);
    await loadReels(true, trimmed);
  };

  return (
    <section id="instagram-reels" className="page-section reels-section">
      <div className="page-top-meta">
        <span className="section-label">// PAGE 02 — INSTAGRAM &amp; LIVE REELS</span>
        <span className="sync-badge" title={syncNote}>
          <span className={`sync-dot ${isLive ? 'sync-dot--live' : ''}`} />
          {isLive ? `AUTO-SYNC LIVE (${syncMode.toUpperCase()})` : 'HD REELS // @SYDX.DJ'}
        </span>
      </div>

      {/* Integrated Instagram Profile Card */}
      <div className="ig-profile-banner reveal-up">
        <div className="ig-profile-left">
          <div className="ig-avatar-ring">
            <img src="./media/syd-hero.jpg" alt="SYD | DJ profile" className="ig-avatar-img" />
          </div>
          <div>
            <div className="ig-handle-row">
              <span className="ig-handle">@{SYD_PROFILE.handle}</span>
              <BadgeCheck size={18} color="#3897f0" aria-label="Verified on Instagram" />
              <span className="ig-category-pill">{SYD_PROFILE.category}</span>
            </div>
            <h2 className="ig-display-name">{SYD_PROFILE.displayName}</h2>
            <p className="ig-bio">{SYD_PROFILE.igBio}</p>
            <div className="ig-stats-row">
              <span>
                <strong>{reels.length}</strong> Reels Loaded
              </span>
              <span>
                <strong>{SYD_PROFILE.followers}</strong> Followers
              </span>
              <span>
                Synced {updatedAt ? new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Ready'}
              </span>
            </div>
          </div>
        </div>

        <div className="reels-controls">
          <button
            type="button"
            className="pill-btn pill-btn--ghost"
            onClick={() => void loadReels(true)}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            {loading ? 'Syncing...' : 'Refresh Reels'}
          </button>

          <button
            type="button"
            className="pill-btn pill-btn--ghost"
            onClick={() => {
              setDraftFeedUrl(customFeedUrl);
              setSyncModalOpen(true);
            }}
          >
            <Settings2 size={14} />
            Auto-Sync Setup
          </button>

          <a
            href={SYD_PROFILE.instagramReelsUrl}
            target="_blank"
            rel="noreferrer"
            className="pill-btn pill-btn--orange"
          >
            <Instagram size={14} />
            Follow @{SYD_PROFILE.handle}
          </a>
        </div>
      </div>

      <p className="reels-sync-note">{syncNote}</p>

      {/* 4-Column Native Hardware-Accelerated Reels Grid */}
      <div className="reels-grid">
        {reels.map((reel, idx) => {
          const isPlaying = playingId === reel.id;
          const isMuted = mutedMap[reel.id] ?? false;

          return (
            <article key={reel.id} className="reel-card reveal-up">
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
                    preload="metadata"
                    muted={isMuted}
                    onEnded={() => setPlayingId((curr) => (curr === reel.id ? null : curr))}
                  />
                ) : reel.thumbnailUrl ? (
                  <img src={reel.thumbnailUrl} alt={reel.title} className="reel-thumb-img" />
                ) : null}

                {/* Subtle top & bottom gradient scrims for crisp overlays */}
                <div className="reel-stage-scrim" aria-hidden="true" />

                <div className="reel-stage-top">
                  <span>REEL // 0{idx + 1}</span>
                  <span>{reel.views ? `${reel.views} VIEWS` : '@SYDX.DJ'}</span>
                </div>

                <div className={`reel-center-play ${isPlaying ? 'reel-center-play--hidden' : ''}`}>
                  <span className="release-play-circle" style={{ width: '56px', height: '56px' }}>
                    {isPlaying ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: '2px' }} />}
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
                        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                    )}
                    <button
                      type="button"
                      className="reel-mini-btn"
                      onClick={() => handleOpenTheater(reel)}
                      aria-label={`Open ${reel.title} in theater mode`}
                    >
                      <Maximize2 size={13} />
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
                  <p className="reel-card-caption" style={{ marginTop: '6px' }}>
                    {reel.caption}
                  </p>
                </div>

                <div className="reel-card-footer">
                  <span>
                    {new Date(reel.timestamp).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <button
                    type="button"
                    style={{ color: 'var(--accent-bright)', fontWeight: 600 }}
                    onClick={() => handleOpenTheater(reel)}
                  >
                    Watch Full →
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Reel Theater Modal (Native MP4 if available, Embed fallback otherwise) */}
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
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                  @{SYD_PROFILE.handle} // {selectedReel.audioTitle}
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

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                {selectedReel.views ? `${selectedReel.views} plays on Instagram` : 'Instagram Reel'}
              </span>
              <a
                href={selectedReel.permalink}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--orange"
                style={{ padding: '7px 14px', fontSize: '12px' }}
              >
                Open on Instagram <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Auto-Sync Setup Modal */}
      {syncModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Instagram Auto-Sync Setup"
          onClick={() => setSyncModalOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div className="section-label">// INSTAGRAM AUTO-SYNC</div>
                <h3 style={{ fontSize: '20px', fontWeight: 600, marginTop: '4px' }}>
                  Connect @sydx.dj for Automatic Reel Updates
                </h3>
              </div>
              <button
                type="button"
                className="pill-btn pill-btn--ghost"
                style={{ padding: '7px 11px' }}
                onClick={() => setSyncModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.55 }}>
              Your current Reels play smoothly as native MP4 video. To automatically pull future Reels whenever SYD posts on Instagram:
            </p>

            <ul style={{ fontSize: '13px', color: 'rgba(255,255,255,0.86)', paddingLeft: '18px', marginBottom: '18px', lineHeight: 1.6 }}>
              <li>
                <strong>Fastest (Works even on static links, Free):</strong> Connect <strong>@sydx.dj</strong> on <code>behold.so</code>, copy the JSON Feed URL, and paste it below.
              </li>
              <li>
                <strong>Official Meta API (Node/Vercel):</strong> Set <code>IG_ACCESS_TOKEN</code> in <code>.env</code>.
              </li>
            </ul>

            <form onSubmit={(e) => void handleSaveFeedUrl(e)}>
              <div className="form-field">
                <label htmlFor="behold-feed-input">Behold / JSON Feed URL (Optional)</label>
                <input
                  id="behold-feed-input"
                  type="url"
                  placeholder="https://feeds.behold.so/YOUR_FEED_ID"
                  value={draftFeedUrl}
                  onChange={(e) => setDraftFeedUrl(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
                <button
                  type="button"
                  className="pill-btn pill-btn--ghost"
                  onClick={() => setSyncModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="pill-btn pill-btn--orange">
                  Save &amp; Sync Reels
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
