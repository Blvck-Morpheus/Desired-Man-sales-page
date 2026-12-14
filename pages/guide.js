import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const PIXEL_ID = '1421327899890186';
const CTA_LABEL = 'GET THE EBOOK · ₦5,850';

const PRODUCT = {
  content_ids: ['ebook-desired-man'],
  content_name: 'How to Become the Man Who Gets More From Women While Sacrificing Less',
  content_type: 'product',
  value: 5850,
  currency: 'NGN'
};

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

function PenFlourish() {
  return (
    <svg className="lesson-flourish" viewBox="0 0 220 26" fill="none" aria-hidden="true">
      <path
        d="M6 15 C60 6 150 22 196 11"
        stroke="#b33a32"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M196 11 l14 -6 M196 11 l13 7" stroke="#b33a32" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="30" cy="13" r="2.5" fill="#b33a32" opacity="0.7" />
    </svg>
  );
}

const INK = '#171717';

function ManAnxious() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 120 175" fill="none" aria-hidden="true">
      <circle cx="60" cy="40" r="17" stroke={INK} strokeWidth="3" />
      <path d="M44 36 l9 -4 M67 32 l9 4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="54" cy="39" r="1.8" fill={INK} />
      <circle cx="66" cy="39" r="1.8" fill={INK} />
      <path d="M53 50 q3 -3 6 0 q3 3 6 0" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M81 30 q6 8 0 11 q-6 -3 0 -11 Z" fill="#1f3a6b" opacity="0.75" />
      <path d="M56 57 L56 64 M64 57 L64 64" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M41 79 Q60 71 79 79 L85 133 Q60 142 35 133 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M51 70 L60 98 L69 70" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56.5 72 L60 82 L63.5 72 L60 76 Z" fill="#b33a32" stroke="#b33a32" strokeWidth="1.5" />
      <path d="M41 83 Q32 95 37 104 M79 83 Q88 99 84 117" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 138 L48 160 M70 138 L72 160" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M42 160 h13 M65 160 h13" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="88" y="112" width="21" height="16" rx="2" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

function ManCalm() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 120 175" fill="none" aria-hidden="true">
      <circle cx="60" cy="35" r="17" stroke={INK} strokeWidth="3" />
      <path d="M44 31 Q46 17 60 17 Q74 17 76 31" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M49 33 h8 M63 31 q5 -3 9 1" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="54" cy="36" r="1.8" fill={INK} />
      <circle cx="66" cy="36" r="1.8" fill={INK} />
      <path d="M55 46 q6 3 11 -1" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 53 L56 61 M64 53 L64 61" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M37 68 Q60 57 83 68 L89 130 Q60 139 31 130 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M51 66 L60 96 L69 66" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56.5 68 L60 78 L63.5 68 L60 72 Z" fill="#2e7d32" stroke="#2e7d32" strokeWidth="1.5" />
      <path d="M39 86 L79 99 M81 85 L41 98" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M49 134 L47 160 M71 134 L73 160" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M41 160 h13 M66 160 h13" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="90" y="108" width="22" height="17" rx="2" stroke={INK} strokeWidth="2.5" />
      <path d="M97 108 v-4 h8 v4" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

function ManNerd() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 120 175" fill="none" aria-hidden="true">
      <circle cx="60" cy="41" r="16" stroke={INK} strokeWidth="3" />
      <path d="M45 37 Q47 24 60 24 Q73 24 75 37" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g stroke={INK} strokeWidth="2.5" fill="none">
        <circle cx="55" cy="38" r="6" />
        <circle cx="67" cy="38" r="6" />
        <path d="M61 38 h-2 M49 37 l-7 -2 M73 37 l7 -2" />
      </g>
      <path d="M50 35 h8 M62 35 h8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M55 49 h10" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 59 L56 66 M64 59 L64 66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M42 82 Q60 75 78 82 L84 132 Q60 140 36 132 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M52 72 L60 98 L68 72" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M57 74 L60 82 L63 74 L60 77 Z" fill="#777777" stroke="#777777" strokeWidth="1.5" />
      <path d="M42 88 Q32 102 37 116 M78 88 Q88 102 83 116" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 136 L48 158 M70 136 L72 158" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M43 158 h12 M66 158 h12" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="30" y="104" width="18" height="13" rx="1.5" stroke={INK} strokeWidth="2.2" transform="rotate(-8 39 110)" />
    </svg>
  );
}

function NeckInHands() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 120 160" fill="none" aria-hidden="true">
      {/* shoulders bust */}
      <path d="M26 158 Q32 100 60 95 Q88 100 94 158" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {/* neck */}
      <path d="M54 78 L54 94 M66 78 L66 94" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      {/* head - strained */}
      <circle cx="60" cy="54" r="19" stroke={INK} strokeWidth="3" />
      <path d="M41 48 l8 5 M71 48 l-8 5" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="55" r="2" fill={INK} />
      <circle cx="70" cy="55" r="2" fill={INK} />
      <circle cx="60" cy="66" r="3" stroke={INK} strokeWidth="2.5" />
      <path d="M50 78 q10 -4 20 0" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* hands gripping the neck - red ink */}
      <g stroke="#b33a32" strokeWidth="3" strokeLinecap="round" fill="none">
        <ellipse cx="42" cy="92" rx="10" ry="14" transform="rotate(-18 42 92)" />
        <ellipse cx="78" cy="92" rx="10" ry="14" transform="rotate(18 78 92)" />
        <path d="M36 86 l-4 -5 M38 92 l-5 -2 M40 98 l-4 4" />
        <path d="M84 86 l4 -5 M82 92 l5 -2 M80 98 l4 4" />
      </g>
      {/* strain marks */}
      <path d="M30 60 l-6 -4 M30 72 l-7 0 M90 60 l6 -4 M90 72 l7 0" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

function WomanObserving() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 120 175" fill="none" aria-hidden="true">
      <path d="M38 44 Q34 12 60 12 Q86 12 82 44 Q88 58 80 66 Q74 50 60 48 Q46 50 40 66 Q32 58 38 44 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="60" cy="38" r="16" stroke={INK} strokeWidth="3" />
      <circle cx="55" cy="37" r="1.8" fill={INK} />
      <circle cx="66" cy="37" r="1.8" fill={INK} />
      <path d="M50 31 q5 -4 9 -1 M62 29 q5 -3 9 1" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 47 h8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 53 L56 59 M64 53 L64 59" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M40 64 Q60 57 80 64 L86 118 Q60 127 34 118 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M52 64 Q60 72 68 64" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42 86 Q58 100 76 90 M78 88 Q60 102 44 92" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 122 L48 158 M70 122 L72 158" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M42 160 h12 M66 160 h12" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M48 86 Q60 94 72 86" stroke="#2e7d32" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function CoinDrain() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 140 120" fill="none" aria-hidden="true">
      {/* tilted bucket pouring */}
      <g transform="rotate(-24 40 62)">
        <path d="M18 48 L52 48 L47 84 L23 84 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M18 48 Q35 30 52 48" stroke={INK} strokeWidth="3" />
      </g>
      {/* stream of coins */}
      <path d="M58 66 Q78 74 96 88" stroke={INK} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
      <circle cx="66" cy="70" r="4" stroke="#2e7d32" strokeWidth="2.2" />
      <circle cx="82" cy="80" r="4" stroke="#2e7d32" strokeWidth="2.2" />
      <circle cx="96" cy="90" r="4" stroke="#2e7d32" strokeWidth="2.2" />
      {/* floor + drain */}
      <path d="M8 108 h124" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="98" y="96" width="34" height="12" rx="2" stroke={INK} strokeWidth="2.5" />
      <path d="M106 96 v12 M114 96 v12 M122 96 v12" stroke={INK} strokeWidth="2" />
      {/* coins already lost */}
      <circle cx="60" cy="100" r="3.5" stroke="#2e7d32" strokeWidth="2" opacity="0.6" />
      <circle cx="74" cy="104" r="3.5" stroke="#2e7d32" strokeWidth="2" opacity="0.45" />
    </svg>
  );
}

function GivingPair() {
  return (
    <svg className="lesson-sketch lesson-sketch-lg" viewBox="0 0 200 160" fill="none" aria-hidden="true">
      {/* heart between them */}
      <path d="M100 62 c-9 -11 -24 -5 -18 9 c4 8 18 15 18 15 c0 0 14 -7 18 -15 c6 -14 -9 -20 -18 -9 Z" fill="#b33a32" opacity="0.9" />
      {/* left man bust */}
      <circle cx="52" cy="52" r="17" stroke={INK} strokeWidth="3" />
      <path d="M36 48 Q38 35 52 35 Q66 35 68 48" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="47" cy="51" r="1.7" fill={INK} />
      <circle cx="58" cy="51" r="1.7" fill={INK} />
      <path d="M49 59 q3 3 6 0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M70 66 Q86 60 96 66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M28 120 Q34 86 52 82 Q70 86 74 120" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {/* right woman bust */}
      <circle cx="148" cy="52" r="16" stroke={INK} strokeWidth="3" />
      <path d="M132 46 Q134 28 148 28 Q162 28 164 46 Q168 56 162 62 Q156 50 148 49 Q140 50 134 62 Q128 56 132 46 Z" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="143" cy="50" r="1.7" fill={INK} />
      <circle cx="153" cy="50" r="1.7" fill={INK} />
      <path d="M145 58 q3 3 6 0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M104 66 Q118 60 128 66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M126 120 Q132 86 148 82 Q166 86 170 120" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function AdmissionTurnstile() {
  return (
    <svg className="lesson-sketch" viewBox="0 0 140 125" fill="none" aria-hidden="true">
      {/* base */}
      <rect x="18" y="108" width="104" height="9" rx="2" stroke={INK} strokeWidth="3" />
      {/* post */}
      <rect x="63" y="38" width="11" height="70" rx="2" stroke={INK} strokeWidth="3" />
      {/* rotating arm */}
      <path d="M68 46 L118 62" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <rect x="112" y="56" width="10" height="14" rx="2" stroke={INK} strokeWidth="2.5" transform="rotate(14 117 63)" />
      {/* coin slot */}
      <rect x="66" y="60" width="5" height="9" rx="1" stroke={INK} strokeWidth="2" />
      {/* coin above slot */}
      <circle cx="68" cy="50" r="4" stroke="#2e7d32" strokeWidth="2.2" />
      {/* path arrow */}
      <path d="M14 92 h100" stroke={INK} strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />
      <path d="M112 88 l8 4 -8 4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* red X over slot - rejected */}
      <path d="M60 44 l16 12 M76 44 l-16 12" stroke="#b33a32" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

const CHAPTERS = [
  {
    num: '1',
    title: 'THE BAD DEAL',
    body: 'Why being a good, responsible man and making sacrifices doesn\u2019t automatically produce the affection, respect and appreciation you expect. And why giving more is not always the answer.',
  },
  {
    num: '2',
    title: 'THE MISSING PIECE',
    body: 'What makes a man desirable beyond the usual conversation about looks, money and status. Understand the internal qualities that influence how you carry yourself and how people experience you.',
  },
  {
    num: '3',
    title: 'THE GOOD DEAL',
    green: true,
    body: 'What a healthier relationship should look like. Mutual effort, genuine appreciation, respect, affection and the freedom to give without feeling taken for granted.',
  },
  {
    num: '4',
    title: 'THE SECRET',
    body: 'An introduction to the private foundation of self-command that changed my own understanding of personal magnetism and how a man relates to his desires.',
  },
  {
    num: '5',
    title: 'IDENTITY RECALIBRATION',
    body: 'Why changing your behaviour alone may not be enough. Understand how your self-image influences what you tolerate, how you act and the identity you bring into relationships.',
  },
  {
    num: '6',
    title: 'FROM CUCKED TO DESIRED',
    green: true,
    body: 'How to take the ideas beyond reading and begin putting them into practice through a structured path of personal development.',
  },
];

const FOR_WHO = [
  'You are tired of feeling like you have to do more to receive basic respect.',
  'You want to be genuinely desired, not merely appreciated for what you provide.',
  'You sometimes question whether the sacrifices involved in relationships are worth it.',
  'You want to become more confident, composed and self-possessed around women.',
  'You want to love and commit without losing your identity.',
  'You want to understand attraction and relationships from a different perspective.',
];

const FAQS = [
  {
    q: 'Is this book only for single men?',
    a: 'No. The principles are relevant to men who are dating, considering marriage or already in relationships. The central focus is how you approach yourself and your relationships.',
  },
  {
    q: 'Is this another book about pickup lines and manipulation?',
    a: 'No. The focus is personal development, attraction, self-command and relationship dynamics. It is not about tricking women or pretending to be someone you\u2019re not.',
  },
  {
    q: 'Will reading this guarantee that women will desire me?',
    a: 'No book can guarantee another person\u2019s feelings or behaviour. This book offers a framework for understanding desirability and developing yourself. What you do with the ideas matters.',
  },
  {
    q: 'Is this a physical book?',
    a: 'This offer is for the digital ebook. You can access it through the purchase and delivery process on Nestuge.',
  },
  {
    q: 'What is the price?',
    a: 'The current promotional price is \u20A65,850.',
  },
  {
    q: 'How do I get the book?',
    a: 'Click the button below to proceed to Nestuge. Complete your purchase and follow the access instructions provided there.',
  },
];

export default function Guide() {
  const [nestugeUrl, setNestugeUrl] = useState('');
  const [showSticky, setShowSticky] = useState(false);
  const [now, setNow] = useState(null);
  const finalCtaRef = useRef(null);

  const checkoutHref = nestugeUrl || '#';

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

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
    const onScroll = () => setShowSticky(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = finalCtaRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowSticky(entry.isIntersecting ? false : showSticky),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [showSticky]);

  useEffect(() => {
    let attempts = 0;
    const fire = setInterval(() => {
      attempts += 1;
      if (window.fbq) {
        window.fbq('track', 'ViewContent', PRODUCT);
        clearInterval(fire);
      } else if (attempts > 20) {
        clearInterval(fire);
      }
    }, 250);
    return () => clearInterval(fire);
  }, []);

  function trackCheckout(label) {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', label);
      window.fbq('track', 'InitiateCheckout', PRODUCT);
    }
  }

  function Cta({ label = CTA_LABEL }) {
    return (
      <a
        href={checkoutHref}
        className="lesson-btn"
        onClick={() => trackCheckout('EbookCTAClick')}
      >
        {label}
      </a>
    );
  }

  return (
    <>
      <Head>
        <title>How to Become the Man Who Gets More From Women While Sacrificing Less | Desired Man</title>
        <meta
          name="description"
          content="A practical guide to understanding desirability, self-command, identity and relationships. The man she genuinely desires, respects and appreciates \u2014 without chasing or overgiving. Promotional price \u20A65,850."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&family=Caveat:wght@500;600;700&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </Head>

      <Script id="meta-pixel-guide" strategy="afterInteractive">
        {pixelScript}
      </Script>

      <header className="lesson-topbar">
        <div className="lesson-brand">
          <span className="lesson-brand-name">DESIRED MAN</span>
        </div>
        <div className="lesson-datetime">
          <span className="lesson-date-top">
            {now ? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : ''}
          </span>
          <span className="lesson-time-top">
            {now ? now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : ''}
          </span>
        </div>
      </header>

      <main className="lesson">
        <div className="lesson-wrap">

          {/* HERO */}
          <header className="lesson-hero">
            <p className="lesson-topline">
              <span className="lesson-rec-dot"></span>
              read this before you spend another kobo.
            </p>
            <p className="hw hw-note">start here.</p>
            <h1 className="lesson-h1">
              HOW TO BECOME THE MAN WHO<br />
              <span className="lesson-uw">GETS MORE FROM WOMEN</span><br />
              WHILE <span className="lesson-uw lesson-uw-red">SACRIFICING LESS</span>
            </h1>
            <p className="lesson-sub">
              You worked hard. You provided. You protected. You did everything a good man is
              supposed to do, and it still wasn&rsquo;t enough. This is how to become
              the man she genuinely desires, not the one she uses, then leaves.
            </p>
            <img
              className="lesson-hero-img"
              src="/hero-guide.png"
              alt="How to Become the Man Who Gets More From Women While Sacrificing Less - book cover"
            />
            <div className="lesson-cta-row">
              <Cta />
            </div>
            <ul className="lesson-benefits">
              <li>Six chapters</li>
              <li>Digital ebook &middot; instant access</li>
              <li>Promotional price &middot; {'\u20A6'}5,850</li>
            </ul>
            <p className="hw hw-price-note">one payment. no subscription.</p>
          </header>

          <PenFlourish />
          <hr className="lesson-rule" />

          {/* OPENING QUESTIONS */}
          <section className="lesson-section">
            <p className="lesson-p lesson-p-strong lesson-h2-as-p">Let me ask you something.</p>
            <p className="lesson-p">
              Have you ever looked at the amount of effort some men put into relationships and
              wondered whether it&rsquo;s actually worth it?
            </p>
            <p className="lesson-p">
              Think about it. A man can spend years building himself. He works hard. Makes
              money. Becomes responsible. Takes care of his appearance. Learns to provide.
              Makes himself available. Gives his time, attention, resources and commitment.
            </p>
            <p className="lesson-p">
              He does everything he believes a good man is supposed to do. And when he finally
              gets into a relationship, he expects something reasonable in return. Respect.
              Appreciation. Affection. A woman who genuinely wants to be with him. A woman who
              considers his feelings, values his presence and makes an effort to keep the
              relationship healthy.
            </p>
            <p className="lesson-p">
              But what happens when that&rsquo;s not what he gets? What happens when his
              sacrifices become expected? When his generosity is taken for granted? When he has
              to keep asking for the attention he once received freely?
            </p>
            <p className="lesson-p">
              When he finds himself working harder and harder just to maintain a position he
              thought he had already earned? And perhaps the most painful part: what
              happens when a man gives a woman his best, only to discover that she doesn&rsquo;t
              value him the way he expected?
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <WomanObserving />
                <p className="hw lesson-fig-cap">not valued.</p>
              </div>
            </div>
            <p className="lesson-emphasis lesson-emphasis-red">
              The worst feeling isn&rsquo;t necessarily what you spent on her. It&rsquo;s
              discovering that all your investment meant very little to her.
            </p>
            <p className="lesson-p">
              And it is not rare. Men who worked, provided and protected for years still get
              rejected, cheated on and betrayed. Some of them only fully understand it
              when the divorce papers arrive. It happens in the richest neighborhoods and the
              humblest ones. It does not care how much you earn.
            </p>
            <p className="lesson-p">And that can change how a man sees relationships.</p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <CoinDrain />
                <p className="hw lesson-fig-cap">all that effort. for what?</p>
              </div>
            </div>
            <p className="lesson-p">He starts asking himself questions.</p>
            <ul className="lesson-ul">
              <li>Is commitment really worth it?</li>
              <li>Should I keep giving this much?</li>
              <li>Why do some men seem to receive so much affection and consideration without constantly proving themselves?</li>
              <li>Why does being responsible, successful and generous not automatically make me the man she wants?</li>
            </ul>
            <p className="lesson-p">
              These are legitimate questions. And I think there&rsquo;s something important that
              most men never stop to examine.
            </p>
          </section>

          {/* WRONG PROBLEM */}
          <section className="lesson-section">
            <h2 className="lesson-h2">You may be trying to solve the wrong problem.</h2>
            <p className="lesson-p">
              Most men are taught that the way to become a better option for a woman is to
              improve their circumstances. Make more money. Dress better. Get in shape. Buy
              nicer things. Be more generous. Be more accommodating. Become the man who can
              provide everything she needs.
            </p>
            <p className="lesson-p">
              Now, there&rsquo;s nothing inherently wrong with these things. A man should
              develop himself. He should work towards financial stability. He should take
              responsibility for his life.
            </p>
            <p className="lesson-p">
              But there&rsquo;s a problem with believing these things automatically translate
              into desire. Being a good man doesn&rsquo;t automatically make you a desirable
              man. <span className="lesson-uw">And being needed is not the same as being wanted.</span>
            </p>
            <p className="lesson-p">
              A woman can appreciate what you provide without necessarily experiencing the kind
              of attraction, admiration and desire you want from her. You can be useful to
              someone without being their first choice. You can be responsible without being
              respected. You can make sacrifices without receiving genuine appreciation. And
              you can do everything you believe is right, yet still find yourself trying to earn
              something that should be freely given in a healthy relationship.
            </p>
            <p className="hw hw-arrow-note">&#8628; this is where men get caught</p>
            <p className="lesson-p">
              This is where many men get caught. They assume the answer is to give more. So
              they give more. They become more available. They become more accommodating. They
              overlook things they shouldn&rsquo;t overlook. They suppress their opinions to
              avoid conflict. They negotiate their boundaries because they&rsquo;re afraid of
              losing the relationship.
            </p>
            <p className="lesson-p">
              And slowly, without realising it, they begin to make their own happiness dependent
              on how a woman treats them. They become so concerned with keeping her that they
              forget to consider whether the relationship is actually good for them.
            </p>
            <p className="lesson-p lesson-p-circled">
              Without realising it, he has put his neck in her hands.
            </p>
            <p className="hw hw-sm hw-readagain">read that again.</p>
            <p className="lesson-p lesson-p-strong">
              And that&rsquo;s not the position you want to be in.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <NeckInHands />
                <p className="hw lesson-fig-cap">literal.</p>
              </div>
            </div>
          </section>

          {/* TWO MEN */}
          <section className="lesson-section">
            <h2 className="lesson-h2">There is a different kind of man.</h2>
            <p className="lesson-p">
              Consider two men. Both have money. Both are responsible. Both are interested in
              women. Both want a meaningful relationship. But observe how differently they
              operate.
            </p>
            <p className="lesson-p">
              The first man is constantly concerned about how he&rsquo;s being perceived. He
              wants to impress. He worries about saying the wrong thing. He gives more when he
              senses distance. He struggles to express dissatisfaction because he doesn&rsquo;t
              want to upset her. When she withdraws, he becomes anxious. When she doesn&rsquo;t
              reciprocate, he tries harder. His decisions are often influenced by one
              underlying fear: What if I lose her?
            </p>
            <p className="lesson-p">
              Now consider the second man. He is interested in her, but he doesn&rsquo;t
              abandon himself in the process. He can express affection without becoming
              desperate for it to be returned immediately. He can give without feeling entitled
              to control her. He can disagree without becoming afraid. He has his own
              standards, direction and priorities. He doesn&rsquo;t need to manufacture an
              impressive personality to earn approval. And when something doesn&rsquo;t work for
              him, he can acknowledge it instead of negotiating against himself.
            </p>
            <p className="lesson-p lesson-p-strong">Notice the difference?</p>
            <p className="lesson-p">
              It&rsquo;s not necessarily their income. It&rsquo;s not necessarily their
              appearance. It&rsquo;s not even how much they spend on women. It&rsquo;s the
              position they occupy within themselves. One man approaches relationships hoping to
              be chosen. The other approaches relationships <span className="lesson-uw">knowing that he is also choosing.</span>
            </p>
            <p className="lesson-p">
              And that difference changes the way they behave. It changes what they tolerate.
              It changes how they communicate. It changes how they give. It changes the kind of
              relationship they are willing to participate in.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <ManAnxious />
                <p className="hw lesson-fig-cap">hoping to be chosen</p>
              </div>
              <div className="lesson-figcol">
                <ManCalm />
                <p className="hw lesson-fig-cap">knowing he is also choosing</p>
              </div>
            </div>
            <p className="lesson-p lesson-p-strong">
              This is the distinction I want you to understand.
            </p>
          </section>

          {/* DESIRABLE */}
          <section className="lesson-section">
            <h2 className="lesson-h2">What makes a man genuinely desirable?</h2>
            <p className="lesson-p">
              Let&rsquo;s get something straight. Being desirable doesn&rsquo;t mean becoming
              rich enough to purchase someone&rsquo;s attention. It doesn&rsquo;t mean becoming
              physically perfect. It doesn&rsquo;t mean learning a collection of tricks to
              manipulate women. And it certainly doesn&rsquo;t mean becoming a man who treats
              women badly.
            </p>
            <p className="lesson-p">
              It means developing the qualities that make your presence attractive and your
              character worthy of respect. Think about the men you naturally respect. The ones
              who don&rsquo;t constantly seek approval. The ones who can stand their ground
              without throwing tantrums. The ones who are comfortable expressing what they
              think. The ones who have direction. The ones who aren&rsquo;t easily shaken by
              every opinion, disagreement or change in someone&rsquo;s mood.
            </p>
            <p className="lesson-p">
              The ones who can be playful without being foolish, affectionate without being
              needy and generous without abandoning their own interests.
            </p>
            <p className="lesson-p">
              These qualities have something in common. They come from a man who is not
              constantly fighting an internal battle for approval. He is not trying to convince
              everyone that he is enough. He is not desperately looking outside himself for
              permission to feel valuable. He has a sense of himself that doesn&rsquo;t collapse
              every time somebody fails to validate him.
            </p>
            <p className="lesson-p">
              And this is important because people experience more than the words you say. They
              experience how you carry yourself. How you respond under pressure. Whether you
              can express a disagreement. Whether you are comfortable with silence. Whether
              your actions reflect your actual convictions.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <WomanObserving />
                <p className="hw lesson-fig-cap">how you carry yourself</p>
              </div>
            </div>
            <p className="lesson-emphasis">
              You can try to perform confidence, but eventually your behaviour will reveal
              whether you actually possess it. The goal isn&rsquo;t to look like a confident
              man. It&rsquo;s to become a man who no longer needs to perform confidence.
            </p>
          </section>

          {/* PERSONAL STORY */}
          <section className="lesson-section">
            <h2 className="lesson-h2">I didn&rsquo;t always understand this.</h2>
            <p className="lesson-p lesson-dropcap">
              There was a time when I felt almost invisible around women. I could dress well. I
              could make an effort. I could read about confidence and try to improve how I
              presented myself. But something still felt missing.
            </p>
            <p className="lesson-p">
              I remember being at university and having an experience that made me question how
              I was perceived. A female friend described me as a nerd. It made me feel out of
              place, especially around the kind of social environment I wanted to be
              comfortable in. I didn&rsquo;t like how I felt.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <ManNerd />
                <p className="hw lesson-fig-cap">me, at university</p>
              </div>
            </div>
            <p className="lesson-p">
              So I began looking for answers. I read books. I changed aspects of my lifestyle. I
              studied confidence. I tried affirmations and different approaches to changing how
              I saw myself. I was looking for a real internal shift, not just another way to
              impress people.
            </p>
            <p className="lesson-p">
              Eventually, I discovered <span className="hw hw-phrase">a private practice</span> that changed the way I
              approached myself. What surprised me wasn&rsquo;t simply what happened around me.
              It was what began happening within me.
            </p>
            <p className="lesson-p">
              I started feeling more self-possessed. Less concerned with how people perceived
              me. More comfortable in my own presence. I noticed changes in how I spoke, how I
              carried myself and how I responded to situations that previously made me
              uncomfortable. I began noticing different reactions from people too. I felt more
              visible. More comfortable being seen. More willing to express myself.
            </p>
            <p className="lesson-p">
              I don&rsquo;t present my personal experience as a guarantee that everyone will
              experience the same reactions. But it made me question something important: What
              if the man who struggles to receive the treatment he wants is not necessarily
              missing another external achievement? What if part of the answer lies in the
              relationship he has with himself?
            </p>
            <p className="lesson-emphasis lesson-green">
              That question changed the direction of my thinking. And it is the reason I put
              these ideas together.
            </p>
          </section>

          {/* INTERNAL TRANSFORMATION */}
          <section className="lesson-section">
            <h2 className="lesson-h2">The real transformation is internal.</h2>
            <p className="lesson-p">I want you to imagine something.</p>
            <p className="lesson-p lesson-imagine">
              Imagine being able to enter a relationship without feeling that you must
              constantly prove your worth. Imagine being able to express what you want without
              rehearsing every sentence because you&rsquo;re afraid of her reaction. Imagine
              giving a woman something because you genuinely want to, not because you&rsquo;re
              hoping it will make her love you more.
            </p>
            <p className="lesson-p lesson-imagine">
              Imagine being able to recognise when your effort is not being reciprocated without
              desperately trying to negotiate a different outcome. Imagine being able to love
              deeply without making another person&rsquo;s decisions the foundation of your
              self-worth.
            </p>
            <p className="lesson-p lesson-p-strong">
              That&rsquo;s a different experience of relationships. And it&rsquo;s a much
              better position from which to make decisions about commitment.
            </p>
            <p className="lesson-p">
              Because the objective isn&rsquo;t to stop loving. It&rsquo;s not to stop
              providing. It&rsquo;s not to become selfish or emotionally unavailable. It&rsquo;s
              to stop abandoning yourself in the process of loving someone else.
            </p>
            <p className="lesson-emphasis lesson-green">
              You should be able to give your best without feeling that you&rsquo;ve handed
              someone else control over your entire life. And you should be able to expect
              mutual respect without begging for it.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <GivingPair />
                <p className="hw lesson-fig-cap">give your best. keep yourself.</p>
              </div>
            </div>
            <p className="lesson-p">
              Of course, no personal development method can guarantee that another person will
              never betray you, reject you or leave. You cannot control another person&rsquo;s
              character. But you can change the position from which you choose, love, give and
              respond.
            </p>
            <p className="lesson-p">
              You can become more discerning about whom you commit to. You can stop treating
              every relationship as something you must preserve at any cost. And you can build a
              life in which your entire sense of value does not depend on whether a woman
              chooses to stay.
            </p>
          </section>

          <PenFlourish />
          <hr className="lesson-rule" />

          {/* WHAT'S INSIDE */}
          <section className="lesson-section">
            <h2 className="lesson-h2">This is what I want you to discover.</h2>
            <p className="lesson-p">
              I put these ideas into a practical, concise guide:{' '}
              <em>How to Become the Man Who Gets More From Women While Sacrificing Less</em>.
            </p>
            <p className="lesson-p">
              This isn&rsquo;t another collection of generic dating tips. It is an introduction
              to a different way of understanding attraction, relationships and the man you need
              to become to experience them differently.
            </p>
            <p className="hw hw-chapters-note">inside, you&rsquo;ll discover:</p>
            <div className="lesson-chapters">
              {CHAPTERS.map((ch) => (
                <div className="lesson-chapter" key={ch.num}>
                  <p className="lesson-ch-num">Chapter {ch.num}</p>
                  <h3 className={ch.green ? 'lesson-ch-title lesson-green' : 'lesson-ch-title'}>{ch.title}</h3>
                  <p className="lesson-p">{ch.body}</p>
                </div>
              ))}
            </div>
            <p className="lesson-emphasis lesson-green">
              The objective is simple: to help you stop approaching relationships as a man who
              must constantly prove himself, and begin operating as a man who understands his
              own value.
            </p>
          </section>

          {/* WHO FOR */}
          <section className="lesson-section">
            <h2 className="lesson-h2">Who is this book for?</h2>
            <p className="lesson-p">This book is for you if:</p>
            <ul className="lesson-ul">
              {FOR_WHO.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="lesson-p">
              It is not a promise that every woman will desire you. It is not a guide to
              controlling women. And it is not an excuse to avoid responsibility or become a
              selfish man. It is about developing yourself so that you can participate in
              relationships from a healthier position.
            </p>
          </section>

          {/* TESTIMONIALS - reader stories */}
          <section className="lesson-section">
            <h2 className="lesson-h2">But don&rsquo;t just take my word for it&hellip;</h2>
            <p className="lesson-p">
              Sometimes, the most convincing evidence isn&rsquo;t what a man says about his own
              transformation. It&rsquo;s what the people closest to him begin to notice.
            </p>
            <p className="lesson-p">
              One client shared something his wife said after she began noticing a difference
              in him.
            </p>
            <p className="lesson-p">Her words?</p>
            <blockquote className="lesson-t-quote lesson-testimonial">
              &ldquo;Somehow, I didn&rsquo;t want to believe it, but I now started seeing my
              husband as hot. How did that happen? What did you do to my man?&rdquo;
            </blockquote>
            <p className="lesson-p">Think about that for a moment.</p>
            <p className="lesson-p">
              She wasn&rsquo;t responding to a new outfit, an expensive gift or some elaborate
              attempt to impress her.
            </p>
            <p className="lesson-p">
              She was noticing something different about the man himself.
            </p>
            <p className="lesson-p">
              And then there was another client who had previously described feeling invisible,
              as though he constantly had to overperform just to get noticed.
            </p>
            <p className="lesson-p">
              By the third day of beginning the practice, he reported feeling a noticeable shift.
              He described it as:
            </p>
            <blockquote className="lesson-t-quote lesson-testimonial">
              &ldquo;Like everyone now notices him.&rdquo;
            </blockquote>
            <p className="lesson-p lesson-p-strong">
              These are individual experiences, not promises that everyone will experience the
              same results.
            </p>
            <p className="lesson-p">
              But they point towards something worth understanding:
            </p>
            <p className="lesson-emphasis lesson-emphasis-red">
              There&rsquo;s a difference between trying harder to get attention and becoming a
              man who is comfortable in himself and no longer depends on that attention to feel
              worthy.
            </p>
            <p className="lesson-p lesson-p-strong">And that&rsquo;s exactly what DESIRED MAN is about.</p>
          </section>

          {/* NEXT STEP */}
          <section className="lesson-section">
            <h2 className="lesson-h2">Your next step</h2>
            <p className="lesson-p">
              You can continue doing what you&rsquo;ve always done. Keep assuming that more
              money, more attention, more sacrifice and more accommodation will eventually
              produce the treatment you want.
            </p>
            <p className="lesson-p">
              Or you can take some time to understand the possibility that you&rsquo;ve been
              overlooking something important. You don&rsquo;t need another five years of trial
              and error to begin examining a different approach. You can start with this book.
              Read it. Question your existing assumptions. Understand the principles. And
              decide what you need to change.
            </p>
            <div className="lesson-cta-row">
              <Cta />
            </div>
          </section>

          {/* PRICE */}
          <section className="lesson-section" id="offer">
            <h2 className="lesson-h2">Get the ebook today</h2>
            <p className="lesson-p lesson-p-strong">
              How to Become the Man Who Gets More From Women While Sacrificing Less
            </p>
            <p className="lesson-p">
              <s className="lesson-was">Regular price</s>
            </p>
            <p className="hw hw-promo-label">PROMOTIONAL PRICE</p>
            <p className="lesson-price lesson-price-circled">
              {'\u20A6'}5,850
            </p>
            <p className="lesson-sub">
              A practical guide to understanding desirability, self-command, identity and
              relationships. Delivered through Nestuge after purchase.
            </p>
            <div className="lesson-cta-row">
              <Cta />
            </div>
          </section>

          {/* FAQ */}
          <section className="lesson-section">
            <h2 className="lesson-h2">Frequently asked questions</h2>
            <div className="lesson-faq">
              {FAQS.map((faq, i) => (
                <details className="lesson-faq-item" key={i}>
                  <summary>{faq.q}</summary>
                  <p className="lesson-p">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <PenFlourish />

          {/* FINAL CLOSE */}
          <section className="lesson-section" ref={finalCtaRef}>
            <h2 className="lesson-h2">You did everything they told you to do. It still wasn&rsquo;t enough.</h2>
            <p className="lesson-p">
              You worked. You provided. You protected. You made yourself useful, available,
              dependable, the kind of man every woman says she wants. And somewhere
              along the way, the respect became expectation, the expectation became
              entitlement, and the marriage became a transaction you were slowly losing.
            </p>
            <p className="lesson-p">
              Then came the divorce papers. Or the betrayal. Or the moment you realized she
              never saw you, only what you could give her.
            </p>
            <p className="lesson-p">
              Here is the part nobody tells you: this is not a you problem. It does not matter
              how much money you make or how high you climb. Men with fame, fortune and
              everything money can buy have stood exactly where you are standing, at
              the end of a relationship where everything they gave counted for nothing.
              Nobody is exempt.
            </p>
            <div className="lesson-figrow">
              <div className="lesson-figcol">
                <AdmissionTurnstile />
                <p className="hw lesson-fig-cap">everything you gave. still not enough.</p>
              </div>
            </div>
            <p className="lesson-p">
              But there is another way not to lose. It is called being a Desired Man.
            </p>
            <p className="lesson-p">
              Here is the part most men never understand: when a woman desires <em>you</em>,
              not what you provide, not what you can do for her, but you, you no
              longer have to offer as much to keep her. Your person is already desired. That is
              the moat. While other men are pouring money, time and energy into a relationship
              just to stay relevant, you are already wanted for who you are.
            </p>
            <p className="lesson-emphasis lesson-emphasis-red">
              Being desired means you give because you choose to, not because you have
              to prove your worth.
            </p>
            <p className="lesson-p lesson-p-strong">
              Get your copy of <em>How to Become the Man Who Gets More From Women While
              Sacrificing Less</em>.
            </p>
            <p className="hw hw-promo-label">PROMOTIONAL PRICE</p>
            <p className="lesson-price">{'\u20A6'}5,850</p>
            <div className="lesson-cta-row">
              <Cta />
            </div>
          </section>

          <footer className="lesson-footer">
            <p>DESIRED MAN &middot; desiredman.com.ng</p>
          </footer>
        </div>

        {/* STICKY MOBILE BAR */}
        {showSticky && (
          <div className="lesson-sticky">
            <span className="lesson-sticky-price">{'\u20A6'}5,850</span>
            <a
              href={checkoutHref}
              className="lesson-sticky-btn"
              onClick={() => trackCheckout('StickyBarCTAClick')}
            >
              GET THE EBOOK
            </a>
          </div>
        )}
      </main>
    </>
  );
}
