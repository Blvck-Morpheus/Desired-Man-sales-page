export const config = {
  runtime: 'edge'
};

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS
    });
  }

  try {
    const data = await req.json();
    const whatsapp = (data.whatsapp || '').trim();

    if (!whatsapp || whatsapp.length < 7) {
      return new Response(JSON.stringify({ error: 'WhatsApp number required' }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const table = process.env.SUPABASE_TABLE || 'leads';

    if (!supabaseUrl || !supabaseKey) {
      return new Response(JSON.stringify({ error: 'Server not configured' }), {
        status: 500,
        headers: CORS_HEADERS
      });
    }

    const row = {
      name: data.name || '',
      whatsapp,
      source: data.source || '',
      utm_source: data.utm_source || '',
      utm_campaign: data.utm_campaign || '',
      utm_medium: data.utm_medium || '',
      utm_content: data.utm_content || '',
      utm_term: data.utm_term || '',
      created_at: data.created_at || new Date().toISOString()
    };

    const response = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    });

    if (!response.ok) {
      const text = await response.text();
      return new Response(JSON.stringify({ error: text }), {
        status: 500,
        headers: CORS_HEADERS
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: CORS_HEADERS
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
}
