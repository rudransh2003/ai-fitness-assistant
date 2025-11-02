import 'dotenv/config';
import type { Handler } from '@netlify/functions';

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

export const handler: Handler = async () => {
  try {
    if (!GEMINI_KEY) return { statusCode: 400, body: 'GEMINI_API_KEY missing' };

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_MODEL
    )}:generateContent?key=${GEMINI_KEY}`;

    const body = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text:
                'Give a single short motivational fitness quote (max 18 words). Return JSON: {"quote": "..."} and nothing else.',
            },
          ],
        },
      ],
      generationConfig: { response_mime_type: 'application/json', temperature: 0.7 },
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) return { statusCode: res.status, body: await res.text() };

    const data = await res.json();
    const part = data?.candidates?.[0]?.content?.parts?.[0];
    const raw = part?.text ?? part ?? '{}';
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;

    return { statusCode: 200, body: JSON.stringify({ quote: obj?.quote || 'Keep going.' }) };
  } catch (e: any) {
    return { statusCode: 500, body: e?.message || 'Server error' };
  }
};