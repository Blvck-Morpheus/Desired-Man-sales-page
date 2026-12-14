export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ error: 'Supabase not configured' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const FormData = require('form-data');
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks);
    const boundary = req.headers['content-type'].split('boundary=')[1];
    const formData = new FormData();
    formData.append('file', raw, { filename: 'upload', contentType: req.headers['content-type'] });

    const field = req.url.split('field=')[1] || 'file';
    const ext = req.headers['content-type'].includes('audio') ? 'mp3' : 'jpg';
    const fileName = `${field}-${Date.now()}.${ext}`;

    const uploadRes = await fetch(`${supabaseUrl}/storage/v1/object/funnel-assets/${fileName}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': req.headers['content-type']
      },
      body: raw
    });

    if (!uploadRes.ok) {
      const text = await uploadRes.text();
      return res.status(500).json({ error: text });
    }

    const publicUrl = `${supabaseUrl}/storage/v1/object/public/funnel-assets/${fileName}`;
    return res.status(200).json({ url: publicUrl });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
