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
  category: 'Musician / Band',
  igBio: 'Hustling until I make it one day 🧿',
  followers: '260',
  postsCount: '4',
  instagramUrl: 'https://www.instagram.com/sydx.dj/',
  instagramReelsUrl: 'https://www.instagram.com/sydx.dj/reels/',
  taglineLeft: 'AFRO, TECHNO & BOLLYWOOD DJ',
  taglineRight: '[ SPEC: AFRO // TECHNO // LIVE SETS ]',
  heroBullets: [
    'Afro-house grooves, hypnotic techno & custom Bollywood club flips.',
    'Resident & touring bookings // Clubs, Festivals & Private Events.',
  ],
  introHeadline:
    'Rooted in high-energy crossover club culture, SYD blends Afro-house grooves, hypnotic techno, and custom Bollywood flips built for peak-hour dancefloors.',
  introBody:
    'Every transition is engineered around harmonic phrasing, driving percussive tension, and crowd-reading precision—moving effortlessly from sunset Afro grooves to relentless late-night techno and peak club anthems.',
  genres: ['Afro House', 'Techno', 'Melodic Techno', 'Bollytech', 'Open Format'],
  equipment: ['Pioneer CDJ-3000', 'DJM-A9', 'Rekordbox', 'Ableton Live'],
  contact: {
    whatsappNumber: '', // Add digits with country code, e.g. '919876543210'
    whatsappDisplay: '+91 [Add WhatsApp Number]',
    email: '', // Add booking email, e.g. 'bookings@sydxdj.com'
    emailDisplay: '[Add Booking Email]',
    location: 'India // Available Worldwide',
    bookingNote: 'Available for Clubs, College Fests, Destination Weddings & Private Events.',
  },
};

export const DEFAULT_REELS: ReelItem[] = [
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
    audioTitle: 'Feel so close X Tera hone lga hoon',
    caption:
      'You left too early — The DJ dropped the Tera Hone Laga Hoon × Feel So Close club flip right after.',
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
    audioTitle: 'O Meri Laila x Dilruba Dilnasheen',
    caption:
      'Laila Majnu × Dil Se mashup — melodic transition engineered for peak-night singalong sets.',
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
    caption:
      'Outdoor Pioneer DJ controller flip — smooth melodic build and live vocal layering.',
    timestamp: '2026-11-04T10:14:28.000Z',
    views: '1,782',
    thumbnailUrl: './media/reels/DfUNwkMTKYl.jpg',
    videoUrl: './media/reels/DfUNwkMTKYl.mp4',
    source: 'cached-mp4',
  },
];
