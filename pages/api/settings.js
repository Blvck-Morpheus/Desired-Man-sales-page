export default async function handler(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ error: 'Supabase not configured' });
  }

  if (req.method === 'GET') {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/settings?id=eq.1`, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`
        }
      });
      const data = await response.json();
      const settings = data[0] || {
        audio_url: '',
        backdrop_image_url: '',
        hero_image_url: '',
        nestuge_checkout_url: ''
      };
      return res.status(200).json({ settings });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = req.body;
      const response = await fetch(`${supabaseUrl}/rest/v1/settings?id=eq.1`, {
        method: 'PATCH',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          audio_url: body.audio_url || '',
          backdrop_image_url: body.backdrop_image_url || '',
          hero_image_url: body.hero_image_url || '',
          nestuge_checkout_url: body.nestuge_checkout_url || '',
          updated_at: new Date().toISOString()
        })
      });
      if (!response.ok) {
        const text = await response.text();
        return res.status(500).json({ error: text });
      }
      return res.status(200).json({ success: true });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
