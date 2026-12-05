import { processContactSubmission } from '../server/contactHandler.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { status, payload } = await processContactSubmission(req.body);
  return res.status(status).json(payload);
}
