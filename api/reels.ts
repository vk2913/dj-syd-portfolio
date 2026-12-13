import { getInstagramReels } from '../server/reelsSync.mjs';

export default async function handler(req: { query?: Record<string, string> }, res: { status: (code: number) => { json: (body: unknown) => void }; setHeader: (k: string, v: string) => void }) {
  try {
    const feedUrl = req.query?.feedUrl || '';
    const forceRefresh = req.query?.refresh === '1';
    const data = await getInstagramReels({ feedUrl, forceRefresh });
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to sync reels', details: String(error) });
  }
}
