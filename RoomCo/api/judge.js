// Vercel serverless function: AI judge proxy (Gemini). Set GEMINI_API_KEY in Vercel > Settings > Environment Variables.
module.exports = async (req, res) => {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') return res.status(200).json({ configured: !!key });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });
  if (!key) return res.status(503).json({ error: 'not configured' });
  try {
    const { prompt, image } = req.body || {};
    if (!prompt || typeof prompt !== 'string' || prompt.length > 8000) return res.status(400).json({ error: 'bad prompt' });
    const parts = [{ text: prompt }];
    const m = typeof image === 'string' && image.match(/^data:(image\/[a-z+]+);base64,(.+)$/i);
    if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.9 } })
    });
    if (r.status === 429) return res.status(429).json({ error: 'rate limited' });
    if (!r.ok) return res.status(502).json({ error: 'upstream ' + r.status });
    const j = await r.json();
    const text = (((j.candidates || [])[0] || {}).content || {}).parts?.map(p => p.text || '').join('') || '';
    const clean = text.replace(/```json|```/g, '').trim();
    return res.status(200).json(JSON.parse(clean));
  } catch (e) {
    return res.status(500).json({ error: 'judge failed' });
  }
};
