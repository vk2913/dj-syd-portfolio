// Shared Instagram Reels sync service used by Vite dev middleware, server.mjs, and Vercel api/reels.

export const DEFAULT_REELS = [
  {
    id: 'DfuATCZTRo2',
    shortcode: 'DfuATCZTRo2',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfuATCZTRo2/',
    embedUrl: 'https://www.instagram.com/reel/DfuATCZTRo2/embed/',
    title: 'O Meri Laila × Dilruba Dilnasheen',
    audioTitle: 'O Meri Laila x Dilruba Dilnasheen',
    caption:
      'Laila Majnu × Dil Se mashup — melodic transition engineered for peak-night singalong sets.',
    timestamp: '2026-11-15T06:20:16.000Z',
    views: '3,905',
    thumbnailUrl: './media/reels/DfuATCZTRo2.jpg',
    videoUrl: './media/reels/DfuATCZTRo2.mp4',
    source: 'snapshot',
  },
  {
    id: 'Dg-lXFpTZXO',
    shortcode: 'Dg-lXFpTZXO',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dg-lXFpTZXO/',
    embedUrl: 'https://www.instagram.com/reel/Dg-lXFpTZXO/embed/',
    title: 'Ilahi (Bollytech Simulation Remix)',
    audioTitle: 'Ilahii Bollytech Remix',
    caption:
      'India’s favorite travel anthem “Ilahi” flipped into a global festival drop.',
    timestamp: '2026-12-15T17:39:41.000Z',
    views: '3,423',
    thumbnailUrl: './media/reels/Dg-lXFpTZXO.jpg',
    videoUrl: './media/reels/Dg-lXFpTZXO.mp4',
    source: 'snapshot',
  },
  {
    id: 'Dgm7pm6v7LL',
    shortcode: 'Dgm7pm6v7LL',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dgm7pm6v7LL/',
    embedUrl: 'https://www.instagram.com/reel/Dgm7pm6v7LL/embed/',
    title: 'Feel So Close × Tera Hone Laga Hoon',
    audioTitle: 'Feel so close X Tera hone lga hoon',
    caption:
      'You left too early — The DJ dropped the Tera Hone Laga Hoon × Feel So Close club flip right after.',
    timestamp: '2026-12-06T13:12:37.000Z',
    views: '2,707',
    thumbnailUrl: './media/reels/Dgm7pm6v7LL.jpg',
    videoUrl: './media/reels/Dgm7pm6v7LL.mp4',
    source: 'snapshot',
  },
  {
    id: 'DfUNwkMTKYl',
    shortcode: 'DfUNwkMTKYl',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfUNwkMTKYl/',
    embedUrl: 'https://www.instagram.com/reel/DfUNwkMTKYl/embed/',
    title: 'Alfaaz — Live Controller Session',
    audioTitle: 'Hamza Malik, Zain Zohaib • Alfaaz',
    caption:
      'Outdoor Pioneer DJ controller flip — smooth melodic build and live vocal layering.',
    timestamp: '2026-11-04T10:14:28.000Z',
    views: '1,930',
    thumbnailUrl: './media/reels/DfUNwkMTKYl.jpg',
    videoUrl: './media/reels/DfUNwkMTKYl.mp4',
    source: 'snapshot',
  },
  {
    id: 'Dgsg4tZPtT3',
    shortcode: 'Dgsg4tZPtT3',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dgsg4tZPtT3/',
    embedUrl: 'https://www.instagram.com/reel/Dgsg4tZPtT3/embed/',
    title: 'Perfect × O Rangrez',
    audioTitle: 'Perfect x O Rangrez (Wedding Mashup)',
    caption:
      'Who came to your mind when you imagined this? Ed Sheeran × Shreya Ghoshal — soulful Hindi-English wedding mashup.',
    timestamp: '2026-12-08T17:17:50.000Z',
    views: '1,804',
    thumbnailUrl: './media/reels/Dgsg4tZPtT3.jpg',
    videoUrl: './media/reels/Dgsg4tZPtT3.mp4',
    source: 'snapshot',
  },
  {
    id: 'DhFjuPVzjmi',
    shortcode: 'DhFjuPVzjmi',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DhFjuPVzjmi/',
    embedUrl: 'https://www.instagram.com/reel/DhFjuPVzjmi/embed/',
    title: 'Christmas & New Year Bookings Open',
    audioTitle: 'Original audio',
    caption:
      'Bookings open for Christmas and New Year club nights & private sets.',
    timestamp: '2026-12-18T10:43:25.000Z',
    views: '1,308',
    thumbnailUrl: './media/reels/DhFjuPVzjmi.jpg',
    videoUrl: './media/reels/DhFjuPVzjmi.mp4',
    source: 'snapshot',
  },
];

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const cache = new Map();

function extractShortcode(permalink = '') {
  const match = permalink.match(/\/reel\/([^/?#]+)/i) || permalink.match(/\/p\/([^/?#]+)/i);
  return match ? match[1] : '';
}

function normalizeCaptionTitle(caption = '', fallback = 'New Reel // @sydx.dj') {
  const firstLine = caption.split('\n')[0]?.trim() || '';
  const cleaned = firstLine.replace(/#\S+/g, '').trim();
  if (!cleaned) return fallback;
  return cleaned.length > 52 ? `${cleaned.slice(0, 49)}...` : cleaned;
}

function normalizeExternalFeed(raw, sourceLabel) {
  const items = Array.isArray(raw) ? raw : Array.isArray(raw?.posts) ? raw.posts : Array.isArray(raw?.data) ? raw.data : [];
  const reels = items
    .filter((item) => {
      const type = String(item.media_type || item.mediaType || item.type || '').toUpperCase();
      const product = String(item.media_product_type || '').toUpperCase();
      const permalink = String(item.permalink || item.url || '');
      return (
        type === 'VIDEO' ||
        type === 'REELS' ||
        product === 'REELS' ||
        permalink.includes('/reel/')
      );
    })
    .map((item) => {
      const permalink = item.permalink || item.url || '';
      const shortcode = extractShortcode(permalink) || String(item.id || '');
      const caption = item.caption || item.prunedCaption || '';
      return {
        id: String(item.id || shortcode),
        shortcode,
        permalink: permalink || `https://www.instagram.com/reel/${shortcode}/`,
        embedUrl: shortcode ? `https://www.instagram.com/reel/${shortcode}/embed/` : '',
        title: normalizeCaptionTitle(caption, 'DJ SYD Reel'),
        audioTitle: item.audioTitle || '@sydx.dj // Original Reel Audio',
        caption: caption || 'New Reel from @sydx.dj on Instagram.',
        timestamp: item.timestamp || new Date().toISOString(),
        views: item.views ? String(item.views) : '',
        thumbnailUrl: item.thumbnailUrl || item.thumbnail_url || item.sizes?.medium?.mediaUrl || item.mediaUrl || '',
        videoUrl: item.mediaUrl || item.media_url || '',
        source: sourceLabel,
      };
    })
    .filter((r) => r.shortcode || r.videoUrl);

  return reels.slice(0, 12);
}

async function fetchFromFeedUrl(feedUrl) {
  const res = await fetch(feedUrl, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Feed HTTP ${res.status}`);
  const data = await res.json();
  return normalizeExternalFeed(data, 'live-feed');
}

async function fetchFromGraphApi(token) {
  const fields = 'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp';
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=16&access_token=${encodeURIComponent(token)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Instagram Graph API HTTP ${res.status}`);
  const data = await res.json();
  return normalizeExternalFeed(data, 'graph-api');
}

async function fetchPublicProfile(username) {
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`;
  const res = await fetch(url, {
    headers: {
      'x-ig-app-id': '936619743392459',
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      Accept: '*/*',
    },
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error(`Instagram public web HTTP ${res.status}`);
  const json = await res.json();
  const edges = json?.data?.user?.edge_owner_to_timeline_media?.edges || [];
  const reels = edges
    .map((e) => e?.node)
    .filter((n) => n && (n.is_video || n.__typename === 'GraphVideo'))
    .map((n) => {
      const caption = n.edge_media_to_caption?.edges?.[0]?.node?.text || '';
      return {
        id: String(n.id || n.shortcode),
        shortcode: n.shortcode,
        permalink: `https://www.instagram.com/${username}/reel/${n.shortcode}/`,
        embedUrl: `https://www.instagram.com/reel/${n.shortcode}/embed/`,
        title: normalizeCaptionTitle(caption, 'DJ SYD Reel'),
        audioTitle: `@${username} // Reel`,
        caption,
        timestamp: n.taken_at_timestamp
          ? new Date(n.taken_at_timestamp * 1000).toISOString()
          : new Date().toISOString(),
        views: n.video_view_count ? Number(n.video_view_count).toLocaleString('en-US') : '',
        thumbnailUrl: n.thumbnail_src || n.display_url || '',
        videoUrl: n.video_url || '',
        source: 'instagram-public',
      };
    });
  if (reels.length === 0) throw new Error('No public video edges returned');
  return reels.slice(0, 12);
}

export async function getInstagramReels({ feedUrl, accessToken, username = 'sydx.dj', forceRefresh = false } = {}) {
  const envFeedUrl = feedUrl || process.env.REELS_FEED_URL || process.env.VITE_REELS_FEED_URL || '';
  const envToken = accessToken || process.env.IG_ACCESS_TOKEN || '';
  const targetUser = process.env.IG_USERNAME || username;
  const cacheKey = `${targetUser}|${envFeedUrl}|${Boolean(envToken)}`;

  const existing = cache.get(cacheKey);
  if (!forceRefresh && existing && Date.now() - existing.cachedAt < CACHE_TTL_MS) {
    return existing.payload;
  }

  let reels = null;
  let syncMode = 'snapshot';
  let note = 'Showing verified @sydx.dj reels snapshot. Connect Behold.so feed or Meta IG token for automatic live updates.';

  if (envFeedUrl) {
    try {
      const fetched = await fetchFromFeedUrl(envFeedUrl);
      if (fetched.length > 0) {
        reels = fetched;
        syncMode = 'live-feed';
        note = 'Auto-synced live via external Instagram JSON feed.';
      }
    } catch (err) {
      note = `Feed URL sync failed (${err.message}); showing verified @sydx.dj snapshot.`;
    }
  }

  if (!reels && envToken) {
    try {
      const fetched = await fetchFromGraphApi(envToken);
      if (fetched.length > 0) {
        reels = fetched;
        syncMode = 'graph-api';
        note = 'Auto-synced live via official Meta Instagram Graph API.';
      }
    } catch (err) {
      note = `Graph API sync failed (${err.message}); showing verified @sydx.dj snapshot.`;
    }
  }

  if (!reels) {
    try {
      const fetched = await fetchPublicProfile(targetUser);
      if (fetched.length > 0) {
        reels = fetched;
        syncMode = 'instagram-public';
        note = `Auto-synced from @${targetUser} public Instagram profile.`;
      }
    } catch {
      // Expected when Instagram enforces login/rate-limit on server IP
    }
  }

  const payload = {
    username: targetUser,
    profileUrl: `https://www.instagram.com/${targetUser}/reels/`,
    syncMode,
    note,
    updatedAt: new Date().toISOString(),
    reels: reels || DEFAULT_REELS,
  };

  cache.set(cacheKey, { cachedAt: Date.now(), payload });
  return payload;
}
