# DJ SYD® — Portfolio & Live Instagram Reels Feed

Editorial DJ portfolio built for **DJ SYD (`@sydx.dj`)**, inspired by the dark/amber visual architecture of the reference design.

## Features
- **Edited Studio Hero Portrait** (`public/media/syd-hero.jpg`) & **Custom Release Artwork** (`public/media/syd-release-cover.jpg`)
- **Playable Tracklist Deck**: Full playback and drop-cue seeking for SYD's studio mixes (`Maniac X Saki Saki` and `Gehra Hua Remix`) plus direct links into his viral Instagram Reel mashups
- **Live Instagram Reels Section (`@sydx.dj`)**: Embedded 9:16 Reels cards + Theater Modal backed by `/api/reels`
- **Tour & Booking Schedule**: Structured gig availability table with interactive booking inquiry modal

## Run Locally
```bash
npm install
npm run dev
```
Or build and run the production Node server (includes Range audio streaming + `/api/reels`):
```bash
npm run build
npm start
```

## Automatic Instagram Reels Sync (`@sydx.dj`)
Because Instagram blocks anonymous browser scraping, `/api/reels` supports automatic live updates whenever a new Reel is posted to `@sydx.dj`:

### Option A — Zero-Code Free Sync (Recommended, 30 seconds)
1. Go to [behold.so](https://behold.so/), connect **@sydx.dj**, and create a JSON feed.
2. Copy the feed URL (e.g. `https://feeds.behold.so/...`) and either:
   - Click **Auto-Sync Setup** directly in the portfolio's Reels section and paste it, **or**
   - Set `REELS_FEED_URL=https://feeds.behold.so/...` in `.env` / hosting environment variables.

### Option B — Official Meta Instagram Graph API
1. Set `IG_ACCESS_TOKEN=<long-lived-instagram-token>` in `.env` or your hosting environment (Vercel, Render, Railway).
2. `/api/reels` automatically queries `https://graph.instagram.com/me/media` and updates the portfolio whenever a new Reel is published.
