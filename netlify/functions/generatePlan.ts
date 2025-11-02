import type { Handler } from '@netlify/functions';
import 'dotenv/config';
const PROVIDER = (process.env.LLM_PROVIDER || '').toLowerCase();
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

const system = `
You are a certified fitness coach and nutritionist.
Return ONLY JSON matching this TypeScript (no prose outside JSON):
interface Plan { workout: DayPlan[]; diet: DietPlan; tips: string[]; motivation: string; }
interface DayPlan { day: string; exercises: Exercise[] }
interface Exercise { name: string; sets: number; reps: string; rest: string; equipment?: string; tips?: string[] }
interface DietPlan { breakfast: Meal[]; lunch: Meal[]; dinner: Meal[]; snacks: Meal[] }
interface Meal { name: string; calories?: number; macros?: { protein?: string; carbs?: string; fat?: string }; recipe?: string }
Rules:
- Personalize to the given profile (goal, level, location, diet, medical/stress)
- Create a 7-day workout plan, realistic sets/reps/rest
- Diet includes all four sections with plausible calories/macros
- Safety first; no unsafe advice
- Output valid JSON only.
`.trim();

export const handler: Handler = async (event) => {
  try {
    const { profile } = JSON.parse(event.body || '{}');

    if (PROVIDER !== 'gemini' || !GEMINI_KEY) {
      return { statusCode: 400, body: 'Gemini not configured. Set LLM_PROVIDER=gemini and GEMINI_API_KEY.' };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_MODEL
    )}:generateContent?key=${GEMINI_KEY}`;

    const body = {
      system_instruction: { parts: [{ text: system }] },
      contents: [
        {
          role: 'user',
          parts: [{ text: `Profile: ${JSON.stringify(profile)}\nReturn ONLY JSON.` }],
        },
      ],
      generationConfig: {
        temperature: 0.6,
        // Ask for strict JSON back:
        response_mime_type: 'application/json',
      },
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
    const plan = typeof raw === 'string' ? JSON.parse(raw) : raw;

    return { statusCode: 200, body: JSON.stringify({ plan }) };
  } catch (e: any) {
    return { statusCode: 500, body: e?.message || 'Server error' };
  }
};
