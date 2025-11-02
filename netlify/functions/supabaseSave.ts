import type { Handler } from '@netlify/functions';
import 'dotenv/config';
export const handler: Handler = async (event) => {
  try {
    const { profile, plan } = JSON.parse(event.body || '{}');
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      return { statusCode: 200, body: JSON.stringify({ ok: true, note: 'Supabase not configured' }) };
    }

    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

    const { error } = await supabase.from('plans').insert({ profile, plan });
    if (error) throw error;

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e: any) {
    return { statusCode: 500, body: e?.message || 'Server error' };
  }
};
