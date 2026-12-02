import { generateAdvisorReply, type AdvisorHistoryItem } from './_advisorCore';

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({ fallback: true, error: 'GEMINI_API_KEY not configured' });
    return;
  }

  let bodyObj: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      bodyObj = JSON.parse(req.body);
    } catch {
      res.status(400).json({ error: 'Invalid JSON body' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    bodyObj = req.body as Record<string, unknown>;
  }

  const message = bodyObj.message;
  const history = Array.isArray(bodyObj.history)
    ? (bodyObj.history as AdvisorHistoryItem[])
    : [];

  if (!message || typeof message !== 'string') {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  try {
    const result = await generateAdvisorReply(apiKey, message, history);
    res.status(200).json(result);
  } catch (err) {
    console.error('Gemini advisor error:', err);
    res.status(500).json({ fallback: true, error: 'Gemini request failed' });
  }
}
