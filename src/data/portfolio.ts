import type { SpinHotspot } from '../components/SpinViewer';

export interface ReelItem {
  id: string;
  shortcode: string;
  permalink: string;
  embedUrl: string;
  title: string;
  audioTitle: string;
  caption: string;
  timestamp: string;
  views?: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  source?: string;
}

export interface ReelsApiResponse {
  username: string;
  profileUrl: string;
  syncMode: string;
  note: string;
  updatedAt: string;
  reels: ReelItem[];
}

export const SYD_PROFILE = {
  prefix: 'DJ',
  name: 'SYD',
  displayName: 'SYD | DJ',
  handle: 'sydx.dj',
  igBio: 'Hustling until I make it one day 🧿',
  followers: '260',
  instagramUrl: 'https://www.instagram.com/sydx.dj/',
  instagramReelsUrl: 'https://www.instagram.com/sydx.dj/reels/',
  taglineLeft: 'Afro · Techno · Bollywood',
  taglineRight: '@sydx.dj',
  heroSummary: 'Afro grooves, hypnotic techno, and peak-hour club sets built to move the room.',
  introHeadline: 'Afro grooves, hypnotic techno, and peak-hour club flips—built to move the room.',
  introBody: 'High-tension transitions, custom edits, and non-stop energy from open to close.',
  genres: ['Afro House', 'Techno', 'Melodic Techno', 'Bollytech', 'Open Format'],
  setupTags: ['Pioneer DDJ-FLX4', 'Rekordbox', 'Serato', 'Club Ready'],
  contact: {
    whatsappNumber: '919942389941',
    whatsappDisplay: '+91 99423 89941',
    email: 'vkworks.io@gmail.com',
    location: 'India · Available Worldwide',
  },
};

export function getWhatsAppBookingUrl(): string {
  const message = [
    "Hi DJ SYD, I'd like to book you for an event!",
    'Event Type: ',
    'Date: ',
    'City / Venue: ',
  ].join('\n');
  return `https://wa.me/${SYD_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const FLX4_HOTSPOTS: SpinHotspot[] = [
  {
    id: 'jog-wheels',
    label: 'Dual Jog Wheels',
    description: 'Tight beatmatching, backspins, and live pitch control on both decks.',
    position: [-1.63, 0.34, -0.22],
    normal: [0, 0.85, 0.5],
    targetAngle: -24,
  },
  {
    id: 'pads',
    label: 'Performance Pads',
    description: '8 tactile orange pads per deck for hot cues, loops, and live mashup drops.',
    position: [1.63, 0.28, 0.86],
    normal: [0.2, 0.8, 0.6],
    targetAngle: 26,
  },
  {
    id: 'mixer-fx',
    label: 'Smart Fader & Beat FX',
    description: '3-band EQ, Sound Color FX, and synced Beat FX for seamless Afro & Techno blends.',
    position: [0.05, 0.36, -0.15],
    normal: [0, 0.9, 0.4],
    targetAngle: 0,
  },
  {
    id: 'io-panel',
    label: 'USB-C & Master Out',
    description: 'Plug-and-play USB-C routing with RCA Master Out & dedicated Mic input.',
    position: [0.35, 0.08, -1.39],
    normal: [0, 0.15, -1],
    targetAngle: 180,
  },
];

export const DEFAULT_REELS: ReelItem[] = [
  {
    id: 'Dgsg4tZPtT3',
    shortcode: 'Dgsg4tZPtT3',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dgsg4tZPtT3/',
    embedUrl: 'https://www.instagram.com/reel/Dgsg4tZPtT3/embed/',
    title: 'Perfect × O Rangrez',
    audioTitle: 'Perfect x O Rangrez (Mashup)',
    caption: 'Ed Sheeran × Shreya Ghoshal — soulful Hindi-English mashup edit.',
    timestamp: '2026-12-08T17:17:50.000Z',
    views: '1,508',
    thumbnailUrl: './media/reels/Dgsg4tZPtT3.jpg',
    videoUrl: './media/reels/Dgsg4tZPtT3.mp4',
    source: 'cached-mp4',
  },
  {
    id: 'Dgm7pm6v7LL',
    shortcode: 'Dgm7pm6v7LL',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dgm7pm6v7LL/',
    embedUrl: 'https://www.instagram.com/reel/Dgm7pm6v7LL/embed/',
    title: 'Feel So Close × Tera Hone Laga Hoon',
    audioTitle: 'Feel So Close × Tera Hone Laga Hoon',
    caption: 'High-energy live transition dropped right at peak hour.',
    timestamp: '2026-12-06T13:12:37.000Z',
    views: '2,471',
    thumbnailUrl: './media/reels/Dgm7pm6v7LL.jpg',
    videoUrl: './media/reels/Dgm7pm6v7LL.mp4',
    source: 'cached-mp4',
  },
  {
    id: 'DfuATCZTRo2',
    shortcode: 'DfuATCZTRo2',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfuATCZTRo2/',
    embedUrl: 'https://www.instagram.com/reel/DfuATCZTRo2/embed/',
    title: 'O Meri Laila × Dilruba Dilnasheen',
    audioTitle: 'O Meri Laila × Dilruba Dilnasheen',
    caption: 'Melodic club mashup engineered for crowd singalongs.',
    timestamp: '2026-11-15T06:20:16.000Z',
    views: '3,731',
    thumbnailUrl: './media/reels/DfuATCZTRo2.jpg',
    videoUrl: './media/reels/DfuATCZTRo2.mp4',
    source: 'cached-mp4',
  },
  {
    id: 'DfUNwkMTKYl',
    shortcode: 'DfUNwkMTKYl',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfUNwkMTKYl/',
    embedUrl: 'https://www.instagram.com/reel/DfUNwkMTKYl/embed/',
    title: 'Alfaaz — Live Controller Session',
    audioTitle: 'Hamza Malik, Zain Zohaib • Alfaaz',
    caption: 'Live Pioneer controller flip with smooth vocal layering.',
    timestamp: '2026-11-04T10:14:28.000Z',
    views: '1,782',
    thumbnailUrl: './media/reels/DfUNwkMTKYl.jpg',
    videoUrl: './media/reels/DfUNwkMTKYl.mp4',
    source: 'cached-mp4',
  },
];
