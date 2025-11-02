import 'dotenv/config';
import type { Handler } from '@netlify/functions';

const API_KEY = process.env.ELEVENLABS_API_KEY || '';
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';

export const handler: Handler = async (event) => {
  try {
    const { text } = JSON.parse(event.body || '{}') as { text?: string };
    if (!text || !text.trim()) {
      return { statusCode: 400, body: 'Missing text' };
    }

    if (!API_KEY) {
      // Don’t attempt a fetch with an undefined header—return a clear code
      return { statusCode: 400, body: 'TTS_DISABLED_NO_API_KEY' };
    }

    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(VOICE_ID)}?optimize_streaming_latency=2`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      }
    );

    if (!res.ok) {
      const errTxt = await res.text();
      return { statusCode: res.status, body: `ELEVENLABS_ERROR: ${errTxt}` };
    }

    const arrayBuffer = await res.arrayBuffer();
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' },
      body: Buffer.from(arrayBuffer).toString('base64'),
      isBase64Encoded: true,
    };
  } catch (e: any) {
    return { statusCode: 500, body: e?.message || 'TTS server error' };
  }
};
