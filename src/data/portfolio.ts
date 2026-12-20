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

export interface TrackCardItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  audioSrc: string;
  durationLabel: string;
  background?: string;
  color?: string;
}

export const SYD_PROFILE = {
  prefix: 'DJ',
  name: 'SYD',
  displayName: 'SYD | DJ',
  handle: 'sydx.dj',
  igBio: 'Hustling until I make it one day 🧿',
  followers: '281',
  instagramUrl: 'https://www.instagram.com/sydx.dj/',
  instagramReelsUrl: 'https://www.instagram.com/sydx.dj/reels/',
  taglineLeft: 'Afro · Techno · Bollywood',
  taglineRight: '@sydx.dj',
  heroSummary: 'Afro grooves, hypnotic techno, and peak-hour club sets built to move the room.',
  introHeadline: 'Afro grooves, hypnotic techno, and peak-hour club flips—built to move the room.',
  introBody: 'High-tension transitions, custom edits, and non-stop energy from open to close.',
  genres: ['Afro House', 'Techno', 'Melodic Techno', 'Bollytech', 'Open Format'],
  setupTags: ['Pioneer DDJ-FLX4', 'Rekordbox', 'Club Ready'],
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

export const MY_TRACKS: TrackCardItem[] = [
  {
    id: 'rec-2026-12-20',
    src: './media/tracks/syd-track-4.jpg',
    alt: 'DJ SYD Live Mix ID Dec 20 cover',
    title: 'Live Mix ID (Dec 20)',
    subtitle: 'Afro · Techno · 02:03',
    audioSrc: './media/tracks/rec-2026-12-20.m4a',
    durationLabel: '02:03',
    background: '#110804',
    color: '#ff8b47',
  },
  {
    id: 'yeh-dil-deewana',
    src: './media/tracks/syd-track-1.jpg',
    alt: 'DJ SYD Yeh Dil Deewana Extended Remix cover',
    title: 'Yeh Dil Deewana',
    subtitle: 'Extended Remix · 03:08',
    audioSrc: './media/tracks/yeh-dil-deewana-remix.mp3',
    durationLabel: '03:08',
    background: '#09090d',
    color: '#ffffff',
  },
  {
    id: 'ilahi-simulation',
    src: './media/tracks/syd-track-2.jpg',
    alt: 'DJ SYD Ilahi Simulation Edit cover',
    title: 'Ilahi (Simulation Edit)',
    subtitle: 'Melodic · Club · 00:47',
    audioSrc: './media/tracks/ilahi-simulation-edit.mp3',
    durationLabel: '00:47',
    background: '#140b06',
    color: '#ffd1b3',
  },
  {
    id: 'maniac-saki-saki',
    src: './media/tracks/syd-track-3.jpg',
    alt: 'DJ SYD Maniac x Saki Saki cover',
    title: 'Maniac × Saki Saki',
    subtitle: 'Club Mashup · 01:22',
    audioSrc: './media/tracks/maniac-x-saki-saki.mp3',
    durationLabel: '01:22',
    background: '#0a0c12',
    color: '#f5f5f5',
  },
];

export const DEFAULT_REELS: ReelItem[] = [
  {
    id: 'DfuATCZTRo2',
    shortcode: 'DfuATCZTRo2',
    permalink: 'https://www.instagram.com/sydx.dj/reel/DfuATCZTRo2/',
    embedUrl: 'https://www.instagram.com/reel/DfuATCZTRo2/embed/',
    title: 'O Meri Laila × Dilruba Dilnasheen',
    audioTitle: 'O Meri Laila × Dilruba Dilnasheen',
    caption: 'Melodic club mashup engineered for crowd singalongs.',
    timestamp: '2026-11-15T06:20:16.000Z',
    views: '3,905',
    thumbnailUrl: './media/reels/DfuATCZTRo2.jpg',
    videoUrl: './media/reels/DfuATCZTRo2.mp4',
    source: 'cached-mp4',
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
    views: '3,423',
    thumbnailUrl: './media/reels/Dg-lXFpTZXO.jpg',
    videoUrl: './media/reels/Dg-lXFpTZXO.mp4',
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
    views: '2,707',
    thumbnailUrl: './media/reels/Dgm7pm6v7LL.jpg',
    videoUrl: './media/reels/Dgm7pm6v7LL.mp4',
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
    views: '1,930',
    thumbnailUrl: './media/reels/DfUNwkMTKYl.jpg',
    videoUrl: './media/reels/DfUNwkMTKYl.mp4',
    source: 'cached-mp4',
  },
  {
    id: 'Dgsg4tZPtT3',
    shortcode: 'Dgsg4tZPtT3',
    permalink: 'https://www.instagram.com/sydx.dj/reel/Dgsg4tZPtT3/',
    embedUrl: 'https://www.instagram.com/reel/Dgsg4tZPtT3/embed/',
    title: 'Perfect × O Rangrez',
    audioTitle: 'Perfect x O Rangrez (Mashup)',
    caption: 'Ed Sheeran × Shreya Ghoshal — soulful Hindi-English mashup edit.',
    timestamp: '2026-12-08T17:17:50.000Z',
    views: '1,804',
    thumbnailUrl: './media/reels/Dgsg4tZPtT3.jpg',
    videoUrl: './media/reels/Dgsg4tZPtT3.mp4',
    source: 'cached-mp4',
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
    views: '1,308',
    thumbnailUrl: './media/reels/DhFjuPVzjmi.jpg',
    videoUrl: './media/reels/DhFjuPVzjmi.mp4',
    source: 'cached-mp4',
  },
];
