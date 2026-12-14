import type { FlexCarouselItem } from '../components/FlexCarousel';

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

export interface TrackCardItem extends FlexCarouselItem {
  id: string;
  audioSrc: string;
  durationLabel: string;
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

export const MY_TRACKS: TrackCardItem[] = [
  {
    id: 'yeh-dil-deewana',
    src: './media/tracks/cover-2.jpg',
    alt: 'Yeh Dil Deewana Extended Remix cover art',
    title: 'Yeh Dil Deewana (Extended Remix)',
    subtitle: 'Afro · Techno · 03:08',
    audioSrc: './media/tracks/yeh-dil-deewana-remix.mp3',
    durationLabel: '03:08',
  },
  {
    id: 'ilahi-simulation',
    src: './media/tracks/cover-4.jpg',
    alt: 'Ilahi Simulation Club Edit cover art',
    title: 'Ilahi (Simulation Edit)',
    subtitle: 'Melodic · Club · 00:47',
    audioSrc: './media/tracks/ilahi-simulation-edit.mp3',
    durationLabel: '00:47',
  },
  {
    id: 'maniac-saki-saki',
    src: './media/tracks/cover-1.jpg',
    alt: 'Maniac x Saki Saki Club Mashup cover art',
    title: 'Maniac × Saki Saki',
    subtitle: 'Bollytech Mashup · 01:22',
    audioSrc: './media/tracks/maniac-x-saki-saki.mp3',
    durationLabel: '01:22',
  },
  {
    id: 'gehra-hua-remix',
    src: './media/tracks/cover-3.jpg',
    alt: 'Gehra Hua SYD Remix cover art',
    title: 'Gehra Hua (SYD Remix)',
    subtitle: 'Late Night Edit · 01:06',
    audioSrc: './media/tracks/gehra-hua-remix.mp3',
    durationLabel: '01:06',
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
