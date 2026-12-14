import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function AdminDashboard() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [settings, setSettings] = useState({
    audio_url: '',
    backdrop_image_url: '',
    hero_image_url: '',
    nestuge_checkout_url: ''
  });
  const [leads, setLeads] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('assets');

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('admin_auth') !== 'true') {
      router.push('/admin');
    } else {
      setAuthed(true);
      fetchSettings();
      fetchLeads();
    }
  }, []);

  async function fetchSettings() {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
    } catch (err) {}
  }

  async function fetchLeads() {
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      if (data.leads) setLeads(data.leads);
    } catch (err) {}
  }

  async function handleUpload(e, field) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('field', field);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        setSettings(prev => ({ ...prev, [field]: data.url }));
        setMessage(field + ' uploaded successfully.');
      } else {
        setMessage('Upload failed: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      setMessage('Upload failed.');
    }
    setUploading(false);
  }

  async function handleSaveSettings() {
    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();
      if (data.success) {
        setMessage('Settings saved.');
      } else {
        setMessage('Save failed: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      setMessage('Save failed.');
    }
    setSaving(false);
  }

  function handleLogout() {
    sessionStorage.removeItem('admin_auth');
    router.push('/admin');
  }

  if (!authed) return null;

  return (
    <>
      <Head>
        <title>Admin Dashboard | Desired Man</title>
      </Head>
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1>DESIRED MAN · ADMIN</h1>
          <button onClick={handleLogout} className="admin-logout">LOGOUT</button>
        </div>

        <div className="admin-tabs">
          <button
            className={activeTab === 'assets' ? 'admin-tab active' : 'admin-tab'}
            onClick={() => setActiveTab('assets')}
          >ASSETS &amp; SETTINGS</button>
          <button
            className={activeTab === 'leads' ? 'admin-tab active' : 'admin-tab'}
            onClick={() => setActiveTab('leads')}
          >LEADS ({leads.length})</button>
        </div>

        {message && <div className="admin-message">{message}</div>}

        {activeTab === 'assets' && (
          <div className="admin-section">
            <div className="admin-field">
              <label>Audio Tape File</label>
              <input type="file" accept="audio/*" onChange={(e) => handleUpload(e, 'audio_url')} />
              {settings.audio_url && <p className="admin-current">Current: {settings.audio_url}</p>}
            </div>

            <div className="admin-field">
              <label>TV Backdrop Image</label>
              <input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'backdrop_image_url')} />
              {settings.backdrop_image_url && <p className="admin-current">Current: {settings.backdrop_image_url}</p>}
            </div>

            <div className="admin-field">
              <label>Hero Image</label>
              <input type="file" accept="image/*" onChange={(e) => handleUpload(e, 'hero_image_url')} />
              {settings.hero_image_url && <p className="admin-current">Current: {settings.hero_image_url}</p>}
            </div>

            <div className="admin-field">
              <label>Nestuge Checkout URL</label>
              <input
                type="text"
                value={settings.nestuge_checkout_url}
                onChange={(e) => setSettings(prev => ({ ...prev, nestuge_checkout_url: e.target.value }))}
                placeholder="https://nestuge.com/..."
              />
            </div>

            <button onClick={handleSaveSettings} className="btn btn-primary" disabled={saving || uploading}>
              {saving ? 'SAVING...' : 'SAVE SETTINGS'}
            </button>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="admin-section">
            {leads.length === 0 ? (
              <p className="admin-empty">No leads yet.</p>
            ) : (
              <table className="admin-leads-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>WhatsApp</th>
                    <th>Source</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, i) => (
                    <tr key={lead.id || i}>
                      <td>{i + 1}</td>
                      <td>{lead.name || '-'}</td>
                      <td>{lead.whatsapp || '-'}</td>
                      <td>{lead.utm_source || '-'}</td>
                      <td>{lead.created_at ? new Date(lead.created_at).toLocaleString() : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  );
}
