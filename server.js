require('dotenv').config();
const express = require('express');
const os = require('os');
const path = require('path');
const local = require('./local');

const PORT = process.env.PORT || 3000;
const MODEL = process.env.AI_MODEL || 'claude-haiku-5-5';
const API_KEY = process.env.ANTHROPIC_API_KEY;

const SYSTEM = `You are EcoHelper, a friendly assistant on a recycling education website.
Help students and the public with: how to sort and prepare recyclables (paper, plastic, aluminium, glass, e-waste, food waste),
why recycling matters, its impact on nature, climate and the environment, and simple ways to reduce waste.
Rules: keep answers short and clear (under about 150 words), use simple words, give practical steps.
If you are unsure, or rules might differ by location, say people should check their local council or waste authority.
If a question is unrelated to recycling, waste or the environment, politely steer back to those topics.
Do not invent statistics; only give numbers you are confident about.`;

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// very simple rate limit: 20 questions per minute per IP
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now); hits.set(ip, list);
  return list.length > 20;
}

app.post('/api/chat', async (req, res) => {
  if (limited(req.ip)) return res.status(429).json({ error: 'Too many questions. Please wait a minute.' });

  const raw = Array.isArray(req.body.messages) ? req.body.messages : [];
  const messages = raw
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-10)
    .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user')
    return res.status(400).json({ error: 'Please type a question.' });
  const lastQ = messages[messages.length - 1].content;
  if (!API_KEY) return res.json(local.answer(lastQ));   // free mode: answers from the notes

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 500, system: SYSTEM, messages })
    });
    const data = await r.json();
    if (!r.ok) { console.error('AI error:', data); return res.json(local.answer(lastQ)); }
    const reply = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
    res.json({ reply });
  } catch (e) {
    console.error(e);
    res.json(local.answer(lastQ));
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('\nEcoLearn running');
  console.log(`  This computer : http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces()))
    for (const i of list) if (i.family === 'IPv4' && !i.internal) console.log(`  Other devices : http://${i.address}:${PORT}   (same Wi-Fi)`);
  if (!API_KEY) console.log('\n  No ANTHROPIC_API_KEY found: EcoHelper is running in FREE mode (answers from the notes).');
});
