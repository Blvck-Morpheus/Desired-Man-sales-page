import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const CONFIG = {
  API_URL: '/api/submit',
  SALES_PAGE_URL: '/sales',
  DEFAULT_COUNTRY: '+234'
};

const SUBTITLES = [
  {
    start: 0,
    end: 12,
    text: 'If you are listening to this voice tape in 2026, congrats, you are not late...'
  },
  {
    start: 12,
    end: 28,
    text: 'I am passing this message down because I am completely tired of watching successful, hard-working Nigerian men get completely cleaned out by a rigged system.'
  },
  {
    start: 28,
    end: 46,
    text: 'Look around you. You are paying for the bone straight hair. You are handling the bills, sending the urgent 50k alerts, and sponsoring the lifestyle.'
  },
  {
    start: 46,
    end: 64,
    text: 'But she makes you pass through fire just to get basic attention, while she folds effortlessly for a guy who leaves her on read for days.'
  },
  {
    start: 64,
    end: 90,
    text: 'By the time you finish this 10-minute intercept, you will understand exactly why she makes you work for what she gives another man freely.'
  },
  {
    start: 90,
    end: 120,
    text: 'And you will see why the men who flip this one switch never have to beg, explain, or sponsor attention again.'
  }
];

const PIXEL_ID = '1421327899890186';

export default function Home() {
  const [showBroadcast, setShowBroadcast] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [loaderWidth, setLoaderWidth] = useState(0);
  const [showCta, setShowCta] = useState(true);
  const [audioStarted, setAudioStarted] = useState(false);
  const [subtitles, setSubtitles] = useState('');
  const [playbackStatus, setPlaybackStatus] = useState('Playback Status: 0:00 / --:--');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(900);
  const [liveCount, setLiveCount] = useState(247);
  const [audioUrl, setAudioUrl] = useState('');
  const [backdropUrl, setBackdropUrl] = useState('');

  const canvasRef = useRef(null);
  const rainLeftRef = useRef(null);
  const rainRightRef = useRef(null);
  const audioRef = useRef(null);
  const milestones = useRef({ 25: false, 50: false, 75: false });
  const ctaShown = useRef(false);
  const redirectTimer = useRef(null);
  const utmParams = useRef({});

  function track(event, params) {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq(event, ...(params ? [params] : []));
    }
  }

  function getUtmParams() {
    if (typeof window === 'undefined') return {};
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get('utm_source') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || ''
    };
  }

  function normalizeWhatsApp(value) {
    const raw = value.trim().replace(/[^\d+]/g, '');
    if (!raw) return '';
    if (raw.startsWith('+')) return raw;
    if (raw.startsWith('0')) return CONFIG.DEFAULT_COUNTRY + raw.slice(1);
    if (raw.startsWith('234')) return '+' + raw;
    return CONFIG.DEFAULT_COUNTRY + raw;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function updateSubtitles(currentTime) {
    const cue = SUBTITLES.find(c => currentTime >= c.start && currentTime < c.end);
    setSubtitles(cue ? cue.text : '');
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;

    const current = audio.currentTime || 0;
    const duration = audio.duration || 0;
    const percent = duration ? (current / duration) * 100 : 0;

    setPlaybackStatus('Playback Status: ' + formatTime(current) + ' / ' + (duration ? formatTime(duration) : '--:--'));
    updateSubtitles(current);

    if (percent >= 25 && !milestones.current[25]) {
      track('trackCustom', 'Audio25Percent');
      milestones.current[25] = true;
    }
    if (percent >= 50 && !milestones.current[50]) {
      track('trackCustom', 'Audio50Percent');
      milestones.current[50] = true;
    }
    if (percent >= 75 && !milestones.current[75]) {
      track('trackCustom', 'Audio75Percent');
      milestones.current[75] = true;
    }
  }

  function handleAudioEnded() {
    track('trackCustom', 'AudioComplete');
    if (redirectTimer.current) clearTimeout(redirectTimer.current);
    redirectTimer.current = setTimeout(() => {
      if (typeof window !== 'undefined') {
        window.location.href = CONFIG.SALES_PAGE_URL;
      }
    }, 4000);
  }

  function bindAudioEvents() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleAudioEnded);
  }

  function handlePlayClick() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = audioUrl || 'YOUR_AUDIO_URL';
    audio.classList.remove('hidden');
    setAudioStarted(true);

    audio.addEventListener('loadedmetadata', () => {
      setPlaybackStatus('Playback Status: 0:00 / ' + formatTime(audio.duration));
    });

    audio.play().then(() => {
      track('trackCustom', 'AudioPlay');
      bindAudioEvents();
    }).catch(() => {});
  }

  useEffect(() => {
    utmParams.current = getUtmParams();

    // Fetch settings from admin
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.settings) {
          if (data.settings.audio_url) setAudioUrl(data.settings.audio_url);
          if (data.settings.backdrop_image_url) setBackdropUrl(data.settings.backdrop_image_url);
        }
      })
      .catch(() => {});

    function initRain(canvas, opacity) {
      if (!canvas) return null;
      const ctx = canvas.getContext('2d');
      const chars = '10';
      const fontSize = 14;
      let columns = 0;
      let drops = [];

      function resize() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        columns = Math.max(1, Math.floor(canvas.width / fontSize));
        drops = [];
        for (let i = 0; i < columns; i++) {
          drops[i] = Math.random() * -50;
        }
      }

      function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
        ctx.font = fontSize + 'px monospace';
        for (let i = 0; i < drops.length; i++) {
          const char = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          ctx.fillText(char, x, y);
          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      resize();
      const interval = setInterval(draw, 50);
      window.addEventListener('resize', resize);
      return { interval, resize };
    }

    // Background full-screen rain (subtle)
    const bgCanvas = canvasRef.current;
    if (bgCanvas) {
      const bgCtx = bgCanvas.getContext('2d');
      const chars = '10';
      const fontSize = 14;
      let columns = 0;
      let drops = [];

      function bgResize() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
        columns = Math.floor(bgCanvas.width / fontSize);
        drops = [];
        for (let i = 0; i < columns; i++) {
          drops[i] = Math.random() * -100;
        }
      }

      function bgDraw() {
        bgCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
        bgCtx.fillStyle = '#00ff41';
        bgCtx.font = fontSize + 'px monospace';
        for (let i = 0; i < drops.length; i++) {
          const char = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          bgCtx.fillText(char, x, y);
          if (y > bgCanvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      bgResize();
      window.addEventListener('resize', bgResize);
      const bgInterval = setInterval(bgDraw, 50);
    }

    // Side rain columns flanking the headline
    const leftRain = initRain(rainLeftRef.current, 0.85);
    const rightRain = initRain(rainRightRef.current, 0.85);

    return () => {
      if (leftRain) {
        clearInterval(leftRain.interval);
        window.removeEventListener('resize', leftRain.resize);
      }
      if (rightRain) {
        clearInterval(rightRain.interval);
        window.removeEventListener('resize', rightRain.resize);
      }
    };
  }, []);

  useEffect(() => {
    if (!showLoader) return;
    let width = 0;
    const id = setInterval(() => {
      width += 5;
      setLoaderWidth(width);
      if (width >= 100) {
        clearInterval(id);
        setTimeout(() => {
          setShowLoader(false);
          setShowContent(true);
        }, 400);
      }
    }, 80);
    return () => clearInterval(id);
  }, [showLoader]);

  useEffect(() => {
    return () => {
      if (redirectTimer.current) clearTimeout(redirectTimer.current);
    };
  }, []);

  useEffect(() => {
    if (showBroadcast) return;
    const timer = setInterval(() => {
      setCountdown(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [showBroadcast]);

  useEffect(() => {
    if (showBroadcast) return;
    const interval = setInterval(() => {
      setLiveCount(prev => prev + Math.floor(Math.random() * 3));
    }, 8000);
    return () => clearInterval(interval);
  }, [showBroadcast]);

  function formatCountdown(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    const input = e.target.whatsapp;
    const nameInput = e.target.name;
    const number = normalizeWhatsApp(input.value);
    const name = nameInput.value.trim();

    if (!name) {
      setFormError('Please enter your first name.');
      return;
    }

    if (number.length < 13 || !number.startsWith('+')) {
      setFormError('Please enter a valid WhatsApp number.');
      return;
    }

    setSubmitting(true);
    track('track', 'Lead');

    const payload = {
      name,
      whatsapp: number,
      source: 'Desired Man Intercepted Audio Tape',
      created_at: new Date().toISOString(),
      ...utmParams.current
    };

    try {
      const response = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      // Proceed to broadcast even if backend isn't configured yet
      setShowBroadcast(true);
      setShowLoader(true);
    } catch (err) {
      // Backend not configured — still proceed in preview mode
      setShowBroadcast(true);
      setShowLoader(true);
    }
  }

  function handleCtaClick() {
    track('trackCustom', 'MasterclassCTAClick');
    track('track', 'InitiateCheckout');
  }

  const pixelScript = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`;

  return (
    <>
      <Head>
        <title>REVEALED: Why a Millionaire's Status Only Buys Provider Title | Desired Man</title>
        <meta name="description" content="A private intercepted audio tape for successful Nigerian men." />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </Head>

      <Script id="meta-pixel" strategy="afterInteractive">
        {pixelScript}
      </Script>

      <canvas ref={canvasRef} className="matrix-bg" />
      <div className="scanlines" />
      <div className="brand-title">DESIRED MAN</div>

      <main className="page">
        {!showBroadcast && (
          <section className="gateway" id="gateway">
            <div className="alert-bar">
              <span className="alert-status-dot"></span>
              <span className="alert-text">PRIVATE AUDIO WARNING: Listen to this before you make the fatal mistake of entering marriage blindly...</span>
            </div>

            <div className="hero">
              <div className="hero-rain-wrap">
                <canvas ref={rainLeftRef} className="hero-rain hero-rain-left"></canvas>
                <div className="hero-content">
                  <h1>
                    <span className="hl-red">REVEALED:</span> Why a <span className="hl-red">Millionaire's Status</span> Only Buys <span className="hl-red">'Provider' Title</span>: The 6 Absurd Reasons She Makes the <span className="hl-red">Big Boy</span> Pass Through Fire, While <span className="hl-red">Folding Effortlessly</span> for a <span className="hl-red">'Small Rat'</span> Who Spends Nothing
                  </h1>
                  <p className="subhead">Tap below to listen to a private 10-minute audio tape. Discover the hidden behavioral flaws making Successful Nigerian men finance their own embarrassment, before you make the fatal mistake of entering marriage blindly.</p>
                  <button className="btn btn-primary btn-listen" onClick={() => document.getElementById('accessForm').scrollIntoView({ behavior: 'smooth' })}>🎧 LISTEN NOW</button>
                </div>
                <canvas ref={rainRightRef} className="hero-rain hero-rain-right"></canvas>
              </div>
            </div>

            <div className="teaser">
              <div className="crt-frame">
                <div className="waveform">
                  <span></span><span></span><span></span><span></span><span></span><span></span>
                  <span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
              </div>
              <div className="file-meta">
                <p><span className="meta-label">📁 Source:</span> Private Intercepted Audio Tape</p>
                <p><span className="meta-label">⏱️ Duration:</span> ~10 Minutes (Auto-Detected)</p>
                <p><span className="meta-label">🔒 Status:</span> Confidential · Not For Public Distribution</p>
              </div>
            </div>

            <div className="teaser-list">
              <div className="teaser-list-title">INSIDE THIS 10-MINUTE TAPE:</div>
              <ul>
                <li>Why paying her bills actively kills her desire for you</li>
                <li>The "Provider Script" she runs on you, and how to break it</li>
                <li>What the "small rat" does that you don't (it's not money)</li>
                <li>The one shift that makes her chase you instead of tolerating you</li>
              </ul>
            </div>

            <div className="countdown-timer">
              ⏱️ This private link expires in <span className="timer-value">{formatCountdown(countdown)}</span>
            </div>

            <form className="access-form" id="accessForm" onSubmit={handleSubmit}>
              <div className="form-title">🔒 ACCESS AUDIO TAPE</div>
              <p className="form-copy">To protect the privacy of this leaked audio and prevent bot spam, enter your primary WhatsApp number below to authorize immediate playback.</p>
              <div className="input-group">
                <span className="prefix">👤</span>
                <input type="text" id="name" name="name" placeholder="Your First Name" required />
              </div>
              <div className="input-group">
                <span className="prefix">+234</span>
                <input type="tel" id="whatsapp" name="whatsapp" placeholder="Your Active WhatsApp Number Here" required />
              </div>
              <button type="submit" className="btn btn-primary" id="grantBtn" disabled={submitting}>
                {submitting ? 'AUTHORIZING...' : '👉 GRANT ME ACCESS NOW'}
              </button>
              <p className="form-note">Your number is encrypted. No spam.</p>
              {formError && <p className="form-error" id="formError">{formError}</p>}
            </form>

            <div className="live-counter">
              <span className="live-counter-dot"></span>
              <span><span className="live-counter-num">{liveCount}</span> men have accessed this tape this week</span>
            </div>
          </section>
        )}

        {showBroadcast && (
          <section className="broadcast" id="broadcast">
            {showLoader && (
              <div className="loader" id="loader">
                <div className="loading-bar">
                  <div className="loading-fill" id="loadingFill" style={{ width: loaderWidth + '%' }}></div>
                </div>
                <p className="loading-text">AUTHORIZING SECURE STREAM...</p>
              </div>
            )}

            {showContent && (
              <div className="broadcast-content fade-in" id="broadcastContent">
                <div className="connection-status">
                  <span className="status-light status-light-red"></span>
                  <span>ACCESS AUTHORIZED. STREAMING PRIVATE AUDIO DIRECTORY...</span>
                </div>

                <div className="player">
                  <div className="tv-screen">
                    <div className="tv-backdrop">
                      <div className={audioStarted ? 'tv-waveform' : 'tv-waveform paused'}>
                        <span></span><span></span><span></span><span></span><span></span>
                        <span></span><span></span><span></span><span></span><span></span>
                        <span></span><span></span><span></span><span></span><span></span>
                        <span></span><span></span><span></span><span></span><span></span>
                      </div>
                    </div>
                    <div className="tv-overlay">
                      <div className="tv-top-bar">
                        <span className="tv-rec"><span className="tv-rec-dot"></span>REC</span>
                        <span className="tv-session">SESSION 09-2026-NGB</span>
                      </div>
                      <div className="tv-center">
                        {!audioStarted && (
                          <button className="tv-play-btn" onClick={handlePlayClick}>▶️ PLAY AUDIO TAPE</button>
                        )}
                      </div>
                      <div className="tv-subtitles">{subtitles || (audioStarted ? '' : 'Press play to begin transmission...')}</div>
                    </div>
                  </div>
                  <div className="tv-controls">
                    <audio ref={audioRef} id="revealAudio" controls className={audioStarted ? '' : 'hidden'} src={audioUrl || ''}></audio>
                    <p className="playback-status">{playbackStatus}</p>
                  </div>
                </div>

                <div className={showCta ? 'cta-drop fade-in' : 'cta-drop hidden'} id="ctaDrop">
                  <div className="cta-divider">============================================</div>
                  <p className="cta-title">👇 PRIVATE MASTERCLASS GATES: UNLOCKED</p>
                  <div className="cta-divider">============================================</div>
                  <a href={CONFIG.SALES_PAGE_URL} className="btn btn-sales" id="masterclassCta" onClick={handleCtaClick}>👉 STOP THE BILLING: BECOME A DESIRED MAN NOW</a>
                  <p className="cta-sub">(Secure Access Ticket)</p>
                  <p className="cta-copy">Get for dirt cheap what has cost other men millions of Naira, countless heartbreaks, and years of wasted effort to find out.</p>
                </div>

                <div className="privacy-advisory">
                  <p className="advisory-title">⚠️ CRITICAL SECURITY ADVISORY:</p>
                  <ol>
                    <li>Do NOT share this private link on public Twitter (X) threads or WhatsApp groups.</li>
                    <li>Plug in your headphones and listen to the entire 10 minutes alone before this temporary streaming session expires.</li>
                  </ol>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}
