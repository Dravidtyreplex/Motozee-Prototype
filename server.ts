import 'dotenv/config';
import express from 'express';
import { generateAdvisorReply, type AdvisorHistoryItem } from './api/_advisorCore';

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.API_PORT || 3002);

app.post('/api/advisor', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({ fallback: true, error: 'GEMINI_API_KEY not configured' });
    return;
  }

  const { message, history } = req.body as {
    message?: string;
    history?: AdvisorHistoryItem[];
  };

  if (!message || typeof message !== 'string') {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  try {
    const result = await generateAdvisorReply(apiKey, message, history || []);
    res.json(result);
  } catch (err) {
    console.error('Gemini advisor error:', err);
    res.status(500).json({ fallback: true, error: 'Gemini request failed' });
  }
});

app.get('/api/health', (_req, res) => {
  const configured =
    Boolean(process.env.GEMINI_API_KEY) &&
    process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY';
  res.json({ ok: true, geminiConfigured: configured });
});

app.listen(PORT, () => {
  console.log(`Motozee Gemini Advisor API running on http://localhost:${PORT}`);
});
