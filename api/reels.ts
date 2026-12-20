import { getInstagramReels } from '../server/reelsSync.mjs';

// Note: GitHub Pages deploys statically and does not run this serverless handler.
export default async function handler(
  req: { query?: Record<string, string> },
  res: { status: (code: number) => { json: (body: unknown) => void }; setHeader: (k: string, v: string) => void }
) {
  try {
    const forceRefresh = req.query?.refresh === '1';
    const data = await getInstagramReels({ forceRefresh });
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'Unable to load reels feed.' });
  }
}
