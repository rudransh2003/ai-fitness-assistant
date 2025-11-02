// src/utils/api.ts
async function toJSON<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

const FN = (name: string) => `/.netlify/functions/${name}`;

export async function generatePlan(profile: unknown) {
  return toJSON<{ plan: any }>(
    await fetch(FN('generatePlan'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile }),
    })
  );
}

export async function tts(text: string) {
  const res = await fetch(FN('tts'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error(await res.text());
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export async function genImage(prompt: string) {
  return toJSON<{ url: string }>(
    await fetch(FN('genImage'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })
  );
}

export async function getQuote() {
  return toJSON<{ quote: string }>(await fetch(FN('quote')));
}

export async function savePlanCloud(payload: unknown) {
  return toJSON<{ ok: true }>(
    await fetch(FN('supabaseSave'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  );
}
