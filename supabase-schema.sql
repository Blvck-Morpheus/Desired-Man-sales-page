-- Supabase SQL: Run this in your Supabase SQL Editor

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  name TEXT,
  whatsapp TEXT,
  source TEXT,
  utm_source TEXT,
  utm_campaign TEXT,
  utm_medium TEXT,
  utm_content TEXT,
  utm_term TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Settings table (for admin dashboard)
CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  audio_url TEXT DEFAULT '',
  backdrop_image_url TEXT DEFAULT '',
  hero_image_url TEXT DEFAULT '',
  nestuge_checkout_url TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings row
INSERT INTO settings (id, audio_url, backdrop_image_url, hero_image_url, nestuge_checkout_url)
VALUES (1, '', '', '', '')
ON CONFLICT (id) DO NOTHING;

-- Storage bucket for file uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('funnel-assets', 'funnel-assets', true)
ON CONFLICT (id) DO NOTHING;

-- RLS policies for leads (service role bypasses RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Allow public to insert leads (for the form)
CREATE POLICY "Anyone can insert leads" ON leads
  FOR INSERT WITH (true);

-- Allow public to read settings (the landing page needs them)
CREATE POLICY "Anyone can read settings" ON settings
  FOR SELECT WITH (true);

-- Storage policies for public read (so uploaded files are accessible)
CREATE POLICY "Public read access to funnel-assets" ON storage.objects
  FOR SELECT USING (bucket_id = 'funnel-assets');
