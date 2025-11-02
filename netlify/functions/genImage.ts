import 'dotenv/config';
import type { Handler } from '@netlify/functions';

const PROVIDER = (process.env.IMAGE_PROVIDER || '').toLowerCase();
const SD_URL = process.env.SD_API_URL || 'http://127.0.0.1:7860';

async function getJSON(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}: ${await r.text()}`);
  return r.json();
}

export const handler: Handler = async (event) => {
  try {
    const { prompt, options } = JSON.parse(event.body || '{}') as {
      prompt?: string;
      options?: Partial<{
        width: number; height: number; steps: number; cfgScale: number;
        sampler: string; seed: number; negativePrompt: string;
      }>;
    };

    if (!prompt) return { statusCode: 400, body: 'prompt required' };
    if (PROVIDER !== 'local_sd') {
      return { statusCode: 400, body: 'IMAGE_PROVIDER must be local_sd' };
    }

    // 1) connectivity / model sanity check (gives nice errors instead of 500)
    let models: any[] = [];
    try {
      models = await getJSON(`${SD_URL}/sdapi/v1/sd-models`);
    } catch (e: any) {
      return { statusCode: 502, body: `SD_CONNECT_ERROR: ${e.message}` }; // A1111 not running / wrong URL
    }
    if (!Array.isArray(models) || models.length === 0) {
      return { statusCode: 503, body: 'SD_NO_MODEL: Load a checkpoint in A1111 UI first.' };
    }

    // 2) generate
    const payload = {
      prompt,
      negative_prompt: options?.negativePrompt ?? '',
      sampler_name: options?.sampler ?? 'DPM++ 2M',
      steps: options?.steps ?? 25,
      width: options?.width ?? 768,
      height: options?.height ?? 576,
      cfg_scale: options?.cfgScale ?? 7,
      seed: options?.seed ?? -1,
    };

    const r = await fetch(`${SD_URL}/sdapi/v1/txt2img`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!r.ok) {
      const t = await r.text();
      return { statusCode: r.status, body: `SD_API_ERROR: ${t}` };
    }

    const data = await r.json();
    const b64 = data?.images?.[0];
    if (!b64) return { statusCode: 502, body: 'SD_EMPTY_IMAGE' };

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: `data:image/png;base64,${b64}` }),
    };
  } catch (e: any) {
    // Make sure the client sees the real reason
    return { statusCode: 500, body: `GENIMAGE_SERVER_ERROR: ${e?.message || 'Unknown'}` };
  }
};
