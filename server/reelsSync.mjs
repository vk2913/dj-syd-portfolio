// Shared Instagram Reels sync service used by local Vite dev/preview middleware and Node server.mjs.
// Note: GitHub Pages is pure static hosting and does NOT execute server.mjs, api/reels.ts, or this module.

export const DEFAULT_REELS = [
  {
    id: 'DfuATCZTRo2',
    shortcode: 'DfuATCZTRo2',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfuATCZTRo2/',
    embedUrl: 'https://www.instagram.com/reel/DfuATCZTRo2/embed/',
    title: 'O Meri Laila × Dilruba Dilnasheen',
    audioTitle: 'O Meri Laila × Dilruba Dilnasheen',
    caption:
      'Laila Majnu × Dil Se mashup — melodic transition engineered for peak-night singalong sets.',
    timestamp: '2026-11-15T06:20:16.000Z',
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
    caption: 'India’s favorite travel anthem “Ilahi” flipped into a global festival drop.',
    timestamp: '2026-12-15T17:39:41.000Z',
    thumbnailUrl: './media/reels/Dg-lXFpTZXO.jpg',
    videoUrl: './media/reels/Dg-lXFpTZXO.mp4',
    source: 'snapshot',
  },
  {
    id: 'DhFjuPVzjmi',
    shortcode: 'DhFjuPVzjmi',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DhFjuPVzjmi/',
    embedUrl: 'https://www.instagram.com/reel/DhFjuPVzjmi/embed/',
    title: 'Christmas & New Year Bookings Open',
    audioTitle: 'Original audio',
    caption: 'Bookings open for Christmas and New Year club nights & private sets.',
    timestamp: '2026-12-18T10:43:25.000Z',
    thumbnailUrl: './media/reels/DhFjuPVzjmi.jpg',
    videoUrl: './media/reels/DhFjuPVzjmi.mp4',
    source: 'snapshot',
  },
];

const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_FEED_BYTES = 512 * 1024;
const TRUSTED_FEED_HOSTS = new Set(['feeds.behold.so', 'graph.instagram.com']);
const cache = new Map();

function extractShortcode(permalink = '') {
  const match = permalink.match(/\/reel\/([^/?#]+)/i) || permalink.match(/\/p\/([^/?#]+)/i);
  return match ? match[1] : '';
}

function normalizeCaptionTitle(caption = '', fallback = 'DJ SYD Reel') {
  const firstLine = caption.split('\n')[0]?.trim() || '';
  const cleaned = firstLine.replace(/#\S+/g, '').trim();
  if (!cleaned) return fallback;
  return cleaned.length > 52 ? `${cleaned.slice(0, 49)}...` : cleaned;
}

function validateTrustedUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid feed configuration');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Feed URL must use HTTPS');
  }
  if (parsed.username || parsed.password || parsed.port) {
    throw new Error('Disallowed URL components');
  }
  const host = parsed.hostname.toLowerCase();
  if (!TRUSTED_FEED_HOSTS.has(host)) {
    throw new Error('Untrusted feed host');
  }
  return parsed.toString();
}

async function readJsonWithLimit(res) {
  const contentLength = Number(res.headers.get('content-length') || 0);
  if (contentLength > MAX_FEED_BYTES) {
    throw new Error('Upstream response exceeded size limit');
  }
  const reader = res.body?.getReader();
  if (!reader) {
    const text = await res.text();
    if (Buffer.byteLength(text, 'utf8') > MAX_FEED_BYTES) {
      throw new Error('Upstream response exceeded size limit');
    }
    return JSON.parse(text);
  }
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_FEED_BYTES) {
      await reader.cancel();
      throw new Error('Upstream response exceeded size limit');
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function normalizeExternalFeed(raw, sourceLabel) {
  const items = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.posts)
      ? raw.posts
      : Array.isArray(raw?.data)
        ? raw.data
        : [];

  return items
    .filter((item) => {
      const type = String(item.media_type || item.mediaType || item.type || '').toUpperCase();
      const product = String(item.media_product_type || '').toUpperCase();
      const permalink = String(item.permalink || item.url || '');
      return type === 'VIDEO' || type === 'REELS' || product === 'REELS' || permalink.includes('/reel/');
    })
    .map((item) => {
      const permalink = String(item.permalink || item.url || '');
      const shortcode = extractShortcode(permalink) || String(item.id || '');
      const caption = String(item.caption || item.prunedCaption || '');
      return {
        id: String(item.id || shortcode),
        shortcode,
        permalink: permalink || `https://www.instagram.com/reel/${shortcode}/`,
        embedUrl: shortcode ? `https://www.instagram.com/reel/${shortcode}/embed/` : '',
        title: normalizeCaptionTitle(caption, 'DJ SYD Reel'),
        audioTitle: String(item.audioTitle || '@sydx.dj'),
        caption: caption || 'Reel from @sydx.dj on Instagram.',
        timestamp: String(item.timestamp || new Date().toISOString()),
        thumbnailUrl: String(item.thumbnailUrl || item.thumbnail_url || item.sizes?.medium?.mediaUrl || ''),
        videoUrl: String(item.mediaUrl || item.media_url || ''),
        source: sourceLabel,
      };
    })
    .filter((r) => r.shortcode || r.videoUrl)
    .slice(0, 6);
}

async function fetchFromFeedUrl(feedUrl) {
  const safeUrl = validateTrustedUrl(feedUrl);
  const res = await fetch(safeUrl, {
    headers: { Accept: 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error('Feed request failed');
  const data = await readJsonWithLimit(res);
  return normalizeExternalFeed(data, 'live-feed');
}

async function fetchFromGraphApi(token) {
  const fields = 'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp';
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=10&access_token=${encodeURIComponent(token)}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error('Graph API request failed');
  const data = await readJsonWithLimit(res);
  return normalizeExternalFeed(data, 'graph-api');
}

export async function getInstagramReels({ forceRefresh = false } = {}) {
  const envFeedUrl = process.env.REELS_FEED_URL || '';
  const envToken = process.env.IG_ACCESS_TOKEN || '';
  const targetUser = (process.env.IG_USERNAME || 'sydx.dj').replace(/[^a-zA-Z0-9._]/g, '');
  const cacheKey = `${targetUser}|${Boolean(envFeedUrl)}|${Boolean(envToken)}`;

  const existing = cache.get(cacheKey);
  if (!forceRefresh && existing && Date.now() - existing.cachedAt < CACHE_TTL_MS) {
    return existing.payload;
  }

  let reels = null;
  let syncMode = 'snapshot';
  let note = 'Serving curated @sydx.dj reels snapshot.';

  if (envFeedUrl) {
    try {
      const fetched = await fetchFromFeedUrl(envFeedUrl);
      if (fetched.length > 0) {
        reels = fetched;
        syncMode = 'live-feed';
        note = 'Auto-synced via server feed configuration.';
      }
    } catch {
      note = 'External feed unavailable; serving verified @sydx.dj snapshot.';
    }
  }

  if (!reels && envToken) {
    try {
      const fetched = await fetchFromGraphApi(envToken);
      if (fetched.length > 0) {
        reels = fetched;
        syncMode = 'graph-api';
        note = 'Auto-synced via Instagram Graph API.';
      }
    } catch {
      note = 'Graph API unavailable; serving verified @sydx.dj snapshot.';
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
