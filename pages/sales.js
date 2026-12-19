import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const PIXEL_ID = '1421327899890186';
const NESTUGE_URL = 'https://nestuge.com/desiredman';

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

export default function Sales() {
  const canvasRef = useRef(null);
  const [nestugeUrl, setNestugeUrl] = useState('');

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.settings && data.settings.nestuge_checkout_url) {
          setNestugeUrl(data.settings.nestuge_checkout_url);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const chars = '10';
    const fontSize = 14;
    let columns = 0;
    let drops = [];
    let interval = null;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = [];
      for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
      }
    }

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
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
    window.addEventListener('resize', resize);
    interval = setInterval(draw, 50);

    return () => {
      window.removeEventListener('resize', resize);
      if (interval) clearInterval(interval);
    };
  }, []);

  function handleCheckoutClick() {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
  }

  return (
    <>
      <Head>
        <title>Become A Desired Man | Private WhatsApp Masterclass</title>
        <meta name="description" content="Stop the billing. Learn the exact operational shifts to stop paying for attention and become her absolute craving." />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </Head>

      <Script id="meta-pixel-sales" strategy="afterInteractive">
        {pixelScript}
      </Script>

      <canvas ref={canvasRef} className="matrix-bg"></canvas>
      <div className="scanlines"></div>
      <div className="brand-title">DESIRED MAN</div>

      <main className="page">
        <div className="alert-bar">
          <span>🚨</span>
          <span>ENCRYPTED CHECKOUT: SESSION 08-2026-NGB</span>
        </div>

        <div className="hero">
          <h1>STOP THE BILLING.<br />BECOME A DESIRED MAN.</h1>
          <p className="subhead">You just heard the WHY. Now here is the HOW.</p>
        </div>

        <div className="teaser">
          <div className="file-meta">
            <p><span className="meta-label">🔒 Access:</span> Private 2-Hour WhatsApp Masterclass</p>
            <p><span className="meta-label">⏱️ Duration:</span> 2 Hours, Live &amp; Interactive</p>
            <p><span className="meta-label">👥 Slots:</span> Only 15 Men Per Session</p>
            <p><span className="meta-label">📱 Platform:</span> WhatsApp (Private Group)</p>
          </div>
        </div>

        <div className="access-form">
          <div className="form-title">THE MANDATE</div>
          <p className="form-copy">
            Inside this 2-hour class, we are completely dismantling the "Provider Script"
            that has been draining your pocket. You will learn the exact operational shifts
            required to stop paying for attention, escape the platonics, and instantly become
            her absolute craving.
          </p>
        </div>

        <div className="privacy-advisory">
          <p className="advisory-title">⚠️ RULES OF ENGAGEMENT:</p>
          <ol>
            <li>Strict confidentiality is required. No screenshots allowed outside the room.</li>
            <li>Only 15 slots are available for this session to ensure direct implementation access.</li>
            <li>Secure your seat now before the gate closes permanently.</li>
          </ol>
        </div>

        <div className="cta-drop">
          <div className="cta-divider">============================================</div>
          <p className="cta-title">👇 PRIVATE MASTERCLASS GATES: UNLOCKED</p>
          <div className="cta-divider">============================================</div>
          <a
            href={nestugeUrl || NESTUGE_URL}
            className="btn btn-sales"
            onClick={handleCheckoutClick}
          >
            👉 STOP THE BILLING: BECOME A DESIRED MAN NOW
          </a>
          <p className="cta-sub">(Secure Access Ticket)</p>
          <p className="cta-copy">
            Get for dirt cheap what has cost other men millions of Naira, countless heartbreaks,
            and years of wasted effort to find out.
          </p>
        </div>
      </main>
    </>
  );
}
