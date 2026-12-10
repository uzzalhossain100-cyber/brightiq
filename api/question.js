export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST প্রয়োজন' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'Gemini API key configured নয়। Vercel Environment Variables-এ GEMINI_API_KEY যোগ করুন।' });
  const seen = Array.isArray(req.body?.seen) ? req.body.seen.filter(x => typeof x === 'string').slice(-80) : [];
  const prompt = `একটি সম্পূর্ণ নতুন, নির্ভুল এবং মজার বাংলা puzzle/IQ/গুগলি প্রশ্ন তৈরি করো, সাথে ঠিক পাঁচটি সংক্ষিপ্ত উত্তর অপশন। প্রশ্ন দ্ব্যর্থহীন হবে। আগের প্রশ্ন বা কাছাকাছি প্রশ্ন নয়: ${JSON.stringify(seen)}। JSON ছাড়া কিছু দেবে না। Schema: {"category":"ধাঁধা|আইকিউ|গুগলি","question":"...","options":["...","...","...","...","..."],"answer":0}। answer সঠিক অপশনের 0-based index।`;
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.95, responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: { category: { type: 'STRING' }, question: { type: 'STRING' }, options: { type: 'ARRAY', items: { type: 'STRING' } }, answer: { type: 'INTEGER' } }, required: ['category', 'question', 'options', 'answer'] } } })
    });
    if (!response.ok) { const detail = await response.text(); console.error('Gemini API error', response.status, detail.slice(0, 500)); return res.status(502).json({ error: 'Gemini থেকে প্রশ্ন আনা যায়নি। API key, billing/quota বা model access পরীক্ষা করুন।' }); }
    const data = await response.json(); const raw = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '{}'; const q = JSON.parse(raw);
    if (typeof q.question !== 'string' || !Array.isArray(q.options) || q.options.length !== 5 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) throw new Error('Invalid quiz JSON');
    q.id = q.question.toLocaleLowerCase('bn').replace(/\s+/g, ' ').trim();
    return res.status(200).json(q);
  } catch (error) { console.error(error); return res.status(500).json({ error: 'প্রশ্ন তৈরি করা যায়নি। আবার চেষ্টা করুন।' }); }
}
