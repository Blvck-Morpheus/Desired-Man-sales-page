import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const PIXEL_ID = '1421327899890186';
const NESTUGE_URL = 'https://nestuge.com/desiredman';
const WHATSAPP_URL = 'https://wa.me/2349162379782?text=' + encodeURIComponent('Hi, I just read the Desired Man page and I have a question');
const LAUNCH_PRICE = '\u20A610,499.5';
const REGULAR_PRICE = '\u20A620,999';
const SAVINGS = '50%';
const LAUNCH_PRICE_VALUE = 10499.5;
const REGULAR_PRICE_VALUE = 20999;
const LAUNCH_DEADLINE = new Date('2027-01-17T00:00:00+01:00').getTime();
const BOOK_TITLE = 'DESIRED MAN';
const HEADLINE = '7 DEADLY REASONS WHY MEN LOSE HEAVILY WITH WOMEN, AND HOW TO BECOME THE MAN SHE DOESN\u2019T WANT TO LOSE.';
const PROMISE = 'Uncover what you\u2019ve been missing about women, attraction and the kind of man who gets more affection, respect and consideration without constantly having to prove his worth, overgive or sacrifice himself to keep her interested.';

const PRODUCT = {
  content_ids: ['ebook-desired-man'],
  content_name: 'DESIRED MAN — How To Become The Man Who Gets More Out Of Her While Doing Less',
  content_type: 'product',
  currency: 'NGN'
};

const pixelScript = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');`;

function getCountdownState(now) {
  const diff = Math.max(0, LAUNCH_DEADLINE - now);
  return {
    expired: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000)
  };
}

function useLaunchCountdown(serverNow) {
  const [countdown, setCountdown] = useState(() => getCountdownState(serverNow || Date.now()));

  useEffect(() => {
    function update() {
      setCountdown(getCountdownState(Date.now()));
    }

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return countdown;
}

const HERO_IMG = '/Desired%20Man%20Luxury%20Book%20Mockup.png';
const INTRO_IMG = '/Desired%20Man_%20Luxury%20Relationship%20Guide%20Mockup.png';
const OFFER_IMG = '/Desired%20Man%20Book%20and%20Tablet%20Mockup.png';

const REASONS = [
  {
    title: 'YOU HAVE NO LIFE OR PURPOSE OUTSIDE THE RELATIONSHIP.',
    paras: [
      'When a woman becomes the centre of your existence, it\u2019s easy to begin organising your entire life around her.',
      'Your priorities become secondary. Your goals get postponed. Your personal development takes a back seat.',
      'Before long, your happiness and sense of direction become heavily dependent on how things are going with her.',
      'You begin to sacrifice parts of yourself just to keep the relationship comfortable.',
      'And the more you abandon your own life, the more difficult it becomes to maintain a healthy sense of independence.'
    ],
    echo: 'You check her mood before you decide what kind of day you\u2019re going to have.'
  },
  {
    title: 'YOU DON\u2019T UNDERSTAND WOMEN, ATTRACTION AND WHAT YOU\u2019RE ACTUALLY GETTING INTO.',
    paras: [
      'You may know how to impress a woman without knowing how to assess whether she\u2019s right for you.',
      'You may be so focused on winning her affection that you overlook her character, values, intentions and behaviour.',
      'You don\u2019t pay enough attention to consistency, compatibility or the way she treats people.',
      'You assume that because she\u2019s beautiful, affectionate or interested in you, she\u2019s automatically someone worth investing heavily in.',
      'And sometimes, you discover important things only after you\u2019ve already committed a significant amount of time, money and emotion.'
    ],
    echo: 'You found out who she really was only after you had already paid for the answer.'
  },
  {
    title: 'YOUR LOW SELF-ESTEEM MAKES YOU ACCEPT LESS THAN YOU DESERVE.',
    paras: [
      'The way you see yourself influences the treatment you\u2019re willing to tolerate.',
      'If you secretly believe you\u2019re lucky to have a particular woman, you may become afraid to challenge behaviour that makes you uncomfortable.',
      'You may struggle to express your opinions, communicate your needs or walk away from situations that violate your standards.',
      'You begin accepting things you would advise another man never to tolerate.',
      'Not necessarily because you don\u2019t recognise the problem, but because you\u2019re afraid of what might happen if you stand up for yourself.'
    ],
    echo: 'You rehearse the conversation in your head for days. Then the moment comes, and you say nothing.'
  },
  {
    title: 'YOU CANNOT SAY NO.',
    paras: [
      'You agree when you don\u2019t want to agree. You accommodate when you\u2019re uncomfortable. You keep giving even when your resources are stretched.',
      'You abandon your preferences to avoid disappointing her.',
      'You may call it being a good man, but generosity without boundaries can gradually become self-abandonment.',
      'A healthy relationship should leave room for both people to have preferences, boundaries and individual needs.'
    ],
    echo: 'Your account balance knows the word yes better than you do.'
  },
  {
    title: 'YOU WANT TO BE LOVED SO BADLY THAT YOU FORGET THE IMPORTANCE OF RESPECT.',
    paras: [
      'You become so focused on receiving affection that you overlook the importance of how you\u2019re treated.',
      'You tolerate disrespect because you don\u2019t want to lose her. You avoid difficult conversations because you\u2019re afraid she might become upset.',
      'You constantly try to keep her happy, even when it means suppressing your own feelings.',
      'You begin measuring the success of the relationship by whether she\u2019s pleased with you, rather than whether the relationship is healthy and mutually fulfilling.'
    ],
    echo: 'You laughed it off in front of everyone. It stayed with you for weeks.'
  },
  {
    title: 'YOU THINK MONEY AND MATERIAL THINGS ARE ENOUGH.',
    paras: [
      'You assume that being financially successful, generous and capable of providing will automatically make you desirable.',
      'So you keep spending. You buy gifts, pay bills, organise outings and provide comfort.',
      'And while these things can be meaningful expressions of love, they don\u2019t automatically create romantic or sexual attraction.',
      'You can be financially valuable to someone\u2019s life without necessarily being the man she genuinely desires.'
    ],
    echo: 'The gifts kept getting bigger. The warmth didn\u2019t.'
  },
  {
    title: 'YOU DON\u2019T UNDERSTAND THE IMPORTANCE OF BEING DESIRABLE.',
    paras: [
      'You spend so much time thinking about what you can do for a woman that you overlook the importance of the man you are in her presence.',
      'You focus on your money, appearance, achievements and what you can offer.',
      'But you pay very little attention to the internal qualities that influence how you carry yourself.',
      'Your confidence. Your certainty. Your identity. Your ability to express yourself without constantly seeking approval. Your comfort with who you are.',
      'And until you begin to understand this dimension of attraction, you may continue trying to improve your position through external investment alone.'
    ],
    echo: 'She appreciates everything you do. Some part of you already senses it isn\u2019t the same thing.'
  }
];

const DISCOVER = [
  'Why doing more for a woman doesn\u2019t automatically make her desire you more.',
  'The difference between being appreciated for what you provide and being genuinely desired for who you are.',
  'Why men sometimes become excessively invested in women and relationships.',
  'How your self-perception influences your confidence, decisions and the treatment you\u2019re willing to accept.',
  'What it means to become FULL OF YOURSELF without becoming arrogant or conceited.',
  'The unusual practice at the heart of this philosophy and how to put it into practice.',
  'How to develop greater self-command, certainty and comfort in your own skin.',
  'How to approach women without making their approval the measure of your worth.'
];

const IMAGINE = [
  'Become more comfortable around women, even exceptionally attractive women, without feeling intimidated or putting them on a pedestal.',
  'Stop overthinking every interaction, worrying about what to say, how to behave or whether you\u2019re impressing her.',
  'Carry yourself with greater certainty, knowing who you are, what you want and what you\u2019re willing to accept.',
  'Become more decisive, bold and expressive, comfortable making decisions and standing by your convictions.',
  'Stop depending on female validation to feel worthy, confident or masculine.',
  'Express your sexual interest without desperation or pressure.',
  'Enjoy the ease of a man who is comfortable in his own skin rather than constantly trying to perform confidence.'
];

const FAQ = [
  {
    q: 'Is this book only for men who are struggling with women?',
    a: 'No. It\u2019s for men who want to understand attraction better, become more comfortable with themselves and develop the qualities that support healthier, more reciprocal relationships. You don\u2019t have to be struggling to benefit from learning a different approach.'
  },
  {
    q: 'Do I need to be rich or exceptionally good-looking?',
    a: 'No. The central teaching is about your internal position and how you carry yourself. Improving your finances and appearance can still be worthwhile, but those things aren\u2019t substitutes for self-assurance and identity.'
  },
  {
    q: 'Is this another book about acting like you don\u2019t care?',
    a: 'No. Pretending not to care is not the same as genuinely being comfortable with yourself. The objective isn\u2019t to become cold, rude or emotionally unavailable. It\u2019s to develop a stronger sense of self so you can care about someone without losing yourself.'
  },
  {
    q: 'Will this guarantee that women will desire me?',
    a: 'No honest book can guarantee another person\u2019s attraction or behaviour. Women have their own preferences and agency. DESIRED MAN introduces an approach to developing your own confidence, self-assurance and presence, qualities that can support more positive interactions and mutual attraction.'
  },
  {
    q: 'What if I\u2019ve already read books about confidence?',
    a: 'Then you probably understand why simply being told to believe in yourself isn\u2019t always enough. This book introduces a different practical approach to the philosophy of being FULL OF YOURSELF.'
  },
  {
    q: 'How do I receive the book?',
    a: 'It\u2019s a digital PDF eBook. You\u2019ll get access after completing your purchase. No physical book will be shipped.'
  },
  {
    q: 'Is the 7-Day Challenge a group programme?',
    a: 'No. It\u2019s self-paced. You work through the challenge individually after getting your book. There\u2019s no fixed cohort start date.'
  },
  {
    q: 'What if I complete the challenge and don\u2019t experience a benefit?',
    a: 'The 7-Day Put It Into Practice Guarantee covers you. Genuinely complete the challenge and contact us on WhatsApp within seven days of purchase to request a full refund if you don\u2019t experience a tangible personal benefit.'
  }
];

export default function Guide({ serverNow }) {
  const countdown = useLaunchCountdown(serverNow);
  const expired = countdown.expired;
  const PRICE = expired ? REGULAR_PRICE : LAUNCH_PRICE;
  const REF_PRICE = REGULAR_PRICE;
  const priceValue = expired ? REGULAR_PRICE_VALUE : LAUNCH_PRICE_VALUE;
  const product = { ...PRODUCT, value: priceValue };
  const [nestugeUrl, setNestugeUrl] = useState('');
  const [showSticky, setShowSticky] = useState(false);
  const finalCtaRef = useRef(null);

  const checkoutHref = nestugeUrl || NESTUGE_URL;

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
    const onScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = finalCtaRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShowSticky(false); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let attempts = 0;
    const fire = setInterval(() => {
      attempts += 1;
      if (window.fbq) {
        window.fbq('track', 'ViewContent', product);
        clearInterval(fire);
      } else if (attempts > 20) {
        clearInterval(fire);
      }
    }, 250);
    return () => clearInterval(fire);
  }, [priceValue]);

  function trackCheckout(label) {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', label);
      window.fbq('track', 'InitiateCheckout', product);
    }
  }

  function Cta({ label = 'GET DESIRED MAN NOW' }) {
    return (
      <a
        href={checkoutHref}
        className="sp-btn"
        onClick={() => trackCheckout('EbookCTAClick')}
      >
        {label}
      </a>
    );
  }

  function TrustRow() {
    return (
      <div className="sp-trust">
        <span>Instant digital access</span>
        <span>Secure checkout</span>
        <span>7-day practice guarantee</span>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <Head>
        <title>{`${HEADLINE} | Desired Man`}</title>
        <meta name="description" content={PROMISE} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="DESIRED MAN — How To Become The Man Who Gets More Out Of Her While Doing Less" />
        <meta property="og:description" content={PROMISE} />
        <meta property="og:url" content="https://desiredman.com.ng/guide" />
        <meta property="og:image" content={`https://desiredman.com.ng${HERO_IMG}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DESIRED MAN — How To Become The Man Who Gets More Out Of Her While Doing Less" />
        <meta name="twitter:description" content={PROMISE} />
        <meta name="twitter:image" content={`https://desiredman.com.ng${HERO_IMG}`} />
      </Head>

      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <Script id="meta-pixel-guide" strategy="afterInteractive">
        {pixelScript}
      </Script>

      <a href="/" className="sp-brand" style={{ textDecoration: 'none' }}>
        <img src="/favicon.jpg" alt="Desired Man logo" className="sp-brand-logo" />
        <span>Desired Man</span>
      </a>

      <div className="sp-alertbar">
        <span className="sp-alert-dot" aria-hidden="true"></span>
        {expired ? 'Read this before you spend another year paying for attention.' : 'Read this before you make another New Year resolution about becoming a better man.'}
      </div>

      {/* ================= HERO ================= */}
      <header className="sp-hero">
        <div className="sp-wrap">
          <h1 className="sp-h1">
            <span className="sp-h1-num">7</span> DEADLY REASONS WHY MEN{' '}
            <span className="sp-h1-red">LOSE HEAVILY</span> WITH{' '}
            <span className="sp-h1-blue">WOMEN</span>, AND HOW TO BECOME THE{' '}
            <span className="sp-h1-red">MAN</span> SHE DOESN&rsquo;T WANT TO{' '}
            <span className="sp-h1-red">LOSE</span>.
          </h1>

          <video
            className="sp-video"
            src="/opening-video.mp4"
            controls
            playsInline
            preload="metadata"
          />

          <p className="sp-subhero">
            Discover the difference between being the man who keeps trying to earn her
            affection and the man she genuinely desires.
          </p>
          <p className="sp-p sp-lead" style={{ marginLeft: 'auto', marginRight: 'auto', marginTop: 18 }}>
            Uncover what you&rsquo;ve been missing about women, attraction and the kind of man
            who gets more affection, respect and consideration without constantly having to
            prove his worth, overgive or sacrifice himself to keep her interested.
          </p>
          <p className="sp-byline">Written by Morpheus</p>

          <div className="sp-hero-offer">
            <div className="sp-hero-details">
              <p className="sp-book-title">{BOOK_TITLE}</p>
              <p className="sp-book-subtitle-hero">How To Become The Man Who Gets More Out of Women While Doing Less.</p>
              <p className="sp-price">
                {!expired && <s className="sp-was">{REF_PRICE}</s>} {PRICE}
                {!expired && <span className="sp-save-inline">Save {SAVINGS}</span>}
              </p>
              <div className="sp-cta-row">
                <Cta label="GET DESIRED MAN NOW" />
              </div>
              <p className="sp-reassurance">PDF eBook &middot; One-time payment &middot; Instant digital access</p>
              <TrustRow />
            </div>
            <div className="sp-hero-visual">
              <img
                className="sp-book"
                src={HERO_IMG}
                alt="DESIRED MAN — How To Become The Man Who Gets More Out Of Her While Doing Less"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ================= PRIVATE PROOF ================= */}
      <section className="sp-section sp-proof-section">
        <div className="sp-wrap">
          <p className="sp-kicker">Private proof</p>
          <h2 className="sp-h2">THIS IS THE KIND OF SHIFT I MEAN</h2>
          <p className="sp-p">
            I&rsquo;m sharing these private exchanges not to promise that every woman will respond in a particular way, but to show you the shift that can happen when desire, affection and investment begin flowing back towards you.
          </p>
          <div className="sp-proof-grid">
            <figure>
              <img src="/desired-man-proof-1.jpg" alt="Private WhatsApp exchange showing affection and initiative" loading="eager" />
              <figcaption>Personal experience · shared privately</figcaption>
            </figure>
            <figure>
              <img src="/desired-man-proof-2.jpg" alt="Private WhatsApp exchange showing affection, care and sexual interest" loading="eager" />
              <figcaption>Personal experience · individual results vary</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ================= THE FEAR ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">The problem</p>
          <h2 className="sp-h2">THE FEAR OF LOSING HEAVILY WITH WOMEN IS REAL. BUT HAVE YOU UNDERSTOOD WHY YOU&rsquo;RE SO VULNERABLE TO IT?</h2>

          <p className="sp-hinge">Imagine giving a woman the best years of your life.</p>
          <p className="sp-p">
            You support her, spend on her, make sacrifices, put her needs into consideration
            and do everything you believe a good man should do.
          </p>
          <p className="sp-p">
            You invest your money, time, attention, affection and emotional energy into
            building a relationship.
          </p>
          <p className="sp-p">
            Yet, somewhere deep down, you still have this uncomfortable fear:
          </p>
          <p className="sp-pull">
            What if, despite everything I&rsquo;ve invested, she doesn&rsquo;t genuinely desire me?
          </p>
          <p className="sp-p">What if she appreciates what I provide but doesn&rsquo;t feel that special attraction towards me?</p>
          <p className="sp-p">What if another man comes along and receives the affection, attention, excitement and consideration I&rsquo;ve been struggling to get?</p>
          <p className="sp-p">What if I&rsquo;m giving her my best while she doesn&rsquo;t particularly feel compelled to give me hers?</p>
          <p className="sp-p">And what if, after everything, she cheats, betrays me, disrespects me or simply walks away?</p>
          <p className="sp-hinge">That&rsquo;s the fear behind negative relationship ROI.</p>
          <p className="sp-p">It&rsquo;s not just the money you could lose.</p>
          <p className="sp-p">It&rsquo;s the years, effort, emotional investment and sacrifices that may never be reciprocated.</p>
          <p className="sp-p">
            It&rsquo;s the possibility of giving a woman everything you have, only to discover
            that you never occupied the place in her heart you thought you did.
          </p>
          <p className="sp-p">
            And if you&rsquo;ve experienced anything like this, you probably understand why
            some men become afraid of investing deeply in relationships.
          </p>
          <ul className="sp-list">
            <li>They don&rsquo;t want to be the man who does everything and still gets treated like an option.</li>
            <li>They don&rsquo;t want to be the man who provides everything but struggles to receive affection.</li>
            <li>They don&rsquo;t want to be the man who discovers that another man can receive more from the same woman without making half the sacrifices.</li>
          </ul>
          <p className="sp-hinge">But here&rsquo;s something I want you to consider.</p>
          <p className="sp-p">
            What if this fear is telling you something important about the position you&rsquo;re
            operating from?
          </p>
          <p className="sp-p">
            What if you&rsquo;re worried about losing so heavily because you understand, perhaps
            without consciously admitting it, that your investment alone doesn&rsquo;t give you
            the leverage you need?
          </p>
          <p className="sp-hinge">Let me explain.</p>
          <div className="sp-cta-row">
            <Cta label="GET THE BOOK NOW" />
          </div>
        </div>
      </section>

      {/* ================= THE LEVERAGE ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">The leverage</p>
          <h2 className="sp-h2">THE MAN WHO HAS THE LEVERAGE OF DESIRABILITY DOESN&rsquo;T HAVE TO KEEP CHASING THE SAME RETURNS.</h2>

          <p className="sp-hinge">Think about the difference between being needed and being desired.</p>
          <p className="sp-p">
            A woman can appreciate a man because he&rsquo;s responsible. She can value him
            because he&rsquo;s financially supportive. She can enjoy the comfort, stability and
            convenience he brings into her life.
          </p>
          <p className="sp-p">And those things can matter in a relationship.</p>
          <p className="sp-p">
            But being appreciated for what you provide isn&rsquo;t necessarily the same as being
            genuinely desired for who you are.
          </p>
          <p className="sp-p">
            There&rsquo;s a difference between a woman who appreciates having you around because
            of what you do for her and a woman who genuinely enjoys your presence, feels
            attracted to you and willingly wants to invest in the relationship.
          </p>
          <p className="sp-hinge">And this distinction matters more than many men realise.</p>
          <p className="sp-p">
            Because genuine desire can influence how willingly a woman expresses affection,
            attention, enthusiasm and consideration towards the man she&rsquo;s with.
          </p>
          <p className="sp-p">Think about the men you&rsquo;ve seen whose women seem genuinely happy to be around them.</p>
          <ul className="sp-list">
            <li>She initiates affection. She makes time for him. She enjoys his company.</li>
            <li>She wants to be close to him. She takes an interest in his life and willingly contributes to the relationship.</li>
            <li>He doesn&rsquo;t have to constantly manufacture reasons for her to show affection.</li>
          </ul>
          <p className="sp-p">
            Of course, every healthy relationship requires effort from both people. Desire
            doesn&rsquo;t eliminate disagreements, difficulties or the need to invest.
          </p>
          <p className="sp-p">
            But there&rsquo;s a meaningful difference between investing in a relationship where
            affection and effort flow both ways and constantly trying to earn the affection of
            someone who isn&rsquo;t meeting you halfway.
          </p>
          <p className="sp-hinge">Now, here&rsquo;s where things get interesting.</p>
          <p className="sp-p">The man who is genuinely desired has something many men overlook.</p>
          <p className="sp-hinge">He has leverage.</p>
          <p className="sp-p">Not leverage to control a woman. Not leverage to force her to stay or make her do things against her will.</p>
          <p className="sp-p">But the leverage that comes from being a man she genuinely wants to be with.</p>
          <p className="sp-p">
            He doesn&rsquo;t have to rely entirely on what he provides to make himself valuable
            in her eyes. His presence, identity, confidence and the way he carries himself are
            part of what makes him desirable.
          </p>
          <p className="sp-p">
            And because he isn&rsquo;t approaching the relationship from a position of
            desperation, he doesn&rsquo;t have to constantly overcompensate just to feel secure.
          </p>
          <ul className="sp-list">
            <li>He can invest without feeling that he&rsquo;s buying affection.</li>
            <li>He can give without feeling that he&rsquo;s begging for appreciation.</li>
            <li>He can enjoy a woman&rsquo;s attention without becoming dependent on it.</li>
          </ul>
          <p className="sp-pull">This is the leverage of desirability.</p>
          <p className="sp-p">And it changes the way you experience relationships.</p>

          <h3 className="sp-h3">SO WHAT IF YOU BECAME THAT MAN?</h3>
          <p className="sp-p">Imagine being with a woman who genuinely enjoys your presence.</p>
          <ul className="sp-list">
            <li>She initiates affection. She makes time for you. She expresses her interest.</li>
            <li>She wants to know what&rsquo;s happening in your life. She willingly contributes to the relationship.</li>
          </ul>
          <p className="sp-p">
            You aren&rsquo;t constantly wondering where you stand or trying to figure out what
            else you need to do to keep her interested.
          </p>
          <p className="sp-p">
            You can love her without losing yourself. Provide without feeling exploited. Make
            sacrifices without feeling that you&rsquo;re the only one investing.
          </p>
          <p className="sp-p">
            And perhaps most importantly, you can enjoy what a woman brings into your life
            without feeling that you must continually prove that you&rsquo;re worthy of
            receiving it.
          </p>
          <p className="sp-pull">You begin to experience more without constantly having to do more.</p>
          <p className="sp-p">
            That&rsquo;s the position we&rsquo;re talking about. The position of a man who is
            genuinely desired, respected and appreciated.
          </p>
          <p className="sp-p">And it raises one very important question:</p>
          <p className="sp-hinge">What does it take to become that man?</p>
        </div>
      </section>

      {/* ================= 7 DEADLY REASONS ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">Be honest with yourself</p>
          <h2 className="sp-h2">THE 7 DEADLY REASONS WHY MEN LOSE HEAVILY WITH WOMEN</h2>
          <p className="sp-p">
            Before we get to the answer, you need to understand some of the ways men unknowingly
            put themselves on the losing end of relationships.
          </p>
          <p className="sp-p">
            These are not necessarily the same problems every man experiences. But if you
            recognise yourself in several of them, you may begin to understand why your
            investment doesn&rsquo;t always translate into the affection and consideration you
            want.
          </p>

          <div className="sp-reasons">
            {REASONS.map((r, i) => (
              <div className="sp-reason" key={i}>
                <p className="sp-reason-num">{`REASON ${String(i + 1).padStart(2, '0')}`}</p>
                <p className="sp-reason-title">{r.title}</p>
                {r.paras.map((p, j) => (
                  <p className="sp-p" key={j}>{p}</p>
                ))}
                {r.echo && <p className="sp-echo">{r.echo}</p>}
              </div>
            ))}
          </div>

          <p className="sp-pull">
            The common thread is not that you should stop being generous, successful or loving.
          </p>
          <p className="sp-p">
            It&rsquo;s that these things cannot replace the leverage of genuine desirability.
          </p>
          <p className="sp-p">And that&rsquo;s the part I want you to understand.</p>
          <div className="sp-cta-row">
            <Cta label="I WANT TO BECOME THE DESIRED MAN" />
          </div>
        </div>
      </section>

      {/* ================= THE CONFIDENT MAN ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">The overlooked man</p>
          <h2 className="sp-h2">WHAT DOES THE DESIRED MAN UNDERSTAND THAT OTHER MEN OVERLOOK?</h2>

          <p className="sp-hinge">Think about that man you&rsquo;ve probably seen before.</p>
          <p className="sp-p">The one who seems remarkably comfortable around women.</p>
          <p className="sp-p">He isn&rsquo;t intimidated by their beauty. He doesn&rsquo;t struggle to express himself. He isn&rsquo;t constantly trying to impress them or worrying about whether they&rsquo;re impressed.</p>
          <ul className="sp-list">
            <li>He&rsquo;s relaxed. He&rsquo;s decisive. He&rsquo;s playful. He&rsquo;s bold.</li>
            <li>He knows what he wants and isn&rsquo;t afraid to pursue it.</li>
            <li>He doesn&rsquo;t beg for attention, desperately chase approval or act as though a woman&rsquo;s acceptance is the ultimate validation of his worth.</li>
          </ul>
          <p className="sp-p">There&rsquo;s something about him that makes him appear completely comfortable with himself.</p>
          <p className="sp-p">And women often describe men like this using one particular word:</p>
          <p className="sp-pull">CONFIDENT.</p>
          <p className="sp-hinge">But here&rsquo;s the problem.</p>
          <p className="sp-p">
            Most men already know women are attracted to confidence. They&rsquo;ve heard it
            countless times. They&rsquo;ve read about it, watched videos about it and probably
            tried to develop it themselves.
          </p>
          <p className="sp-p">I know because I&rsquo;ve been there.</p>
          <p className="sp-p">
            I&rsquo;ve tried to become more confident around women. I&rsquo;ve tried to develop
            that swagger, that boldness, that ease that makes a man naturally comfortable in his
            own skin.
          </p>
          <p className="sp-p">
            But there&rsquo;s a difference between knowing confidence is attractive and actually
            experiencing it.
          </p>
          <p className="sp-p">You can tell yourself to stop caring what people think, but still find yourself worrying about how you&rsquo;re being perceived.</p>
          <p className="sp-p">You can read a book about self-esteem, watch motivational videos and repeat positive affirmations, yet still feel anxious when you&rsquo;re around a woman you really like.</p>
          <p className="sp-p">You can imitate the outward behaviour of a confident man without experiencing the internal certainty that makes those behaviours natural.</p>
          <p className="sp-hinge">So what if confidence isn&rsquo;t the deepest thing you&rsquo;re looking for?</p>
          <p className="sp-p">
            What if the qualities women often describe as confidence, boldness, self-assurance,
            decisiveness and charisma are expressions of something much deeper?
          </p>
          <p className="sp-pull">
            What if the secret is being so full of yourself that you no longer need to look
            outside yourself to feel complete?
          </p>
          <p className="sp-hinge">Think about what that means.</p>
          <p className="sp-p">
            A man who is genuinely full of himself knows who he is. He has his own identity,
            standards, preferences and convictions.
          </p>
          <p className="sp-p">He knows what he wants and is comfortable pursuing it.</p>
          <p className="sp-p">He doesn&rsquo;t need to beg a woman to choose him, constantly chase her attention or sacrifice his identity to maintain her interest.</p>
          <p className="sp-p">He can desire a woman without becoming desperate for her. He can express sexual interest without pressuring her or making her response responsible for his sense of worth.</p>
          <p className="sp-p">He isn&rsquo;t trying to extract validation from every interaction.</p>
          <p className="sp-hinge">He&rsquo;s simply comfortable being himself.</p>
          <p className="sp-p">And that comfort changes the way he carries himself.</p>
          <p className="sp-p">He&rsquo;s relaxed rather than anxious. Decisive rather than hesitant. Expressive rather than inhibited. Bold rather than intimidated.</p>
          <p className="sp-p">
            He doesn&rsquo;t have to manufacture an appearance of confidence because he&rsquo;s no
            longer operating from that internal sense of inadequacy.
          </p>
          <p className="sp-pull">That&rsquo;s the kind of man we&rsquo;re talking about.</p>
          <p className="sp-p">Not an arrogant man. Not a man who believes women are beneath him. Not a man who treats relationships like a competition.</p>
          <p className="sp-p">
            A man who is so grounded in his own identity that he doesn&rsquo;t have to abandon
            himself to be accepted by someone else.
          </p>
          <p className="sp-p">And this brings me to something that changed my understanding of attraction.</p>
        </div>
      </section>

      {/* ================= MY STORY ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">My story</p>
          <h2 className="sp-h2">I WAS LOOKING FOR ANSWERS EVERYWHERE. THEN AN UNLIKELY ENCOUNTER INTRODUCED ME TO A PRACTICE I HAD NEVER CONSIDERED.</h2>

          <p className="sp-p">A few years ago, I wasn&rsquo;t the man I&rsquo;m describing.</p>
          <p className="sp-p">I remember feeling invisible around people.</p>
          <p className="sp-p">Back in university, I was the nerd among my friends.</p>
          <p className="sp-p">
            I wasn&rsquo;t naturally comfortable in the way I wanted to be. I would sometimes
            walk around with my head bent, looking down at the floor.
          </p>
          <p className="sp-p">
            And when it came to women, particularly women I found attractive, I could feel that
            underlying anxiety.
          </p>
          <p className="sp-p">I wanted to become more confident. I wanted to carry myself differently. I wanted to stop feeling intimidated and overlooked.</p>
          <p className="sp-hinge">So I tried the usual things.</p>
          <p className="sp-p">
            I consumed confidence advice. I tried affirmations. I looked for ways to improve my
            self-esteem. I even experimented with acting detached and pretending not to care.
          </p>
          <p className="sp-p">
            Sometimes I could imitate the behaviour, but it didn&rsquo;t feel natural. I was
            still performing confidence rather than experiencing it.
          </p>
          <p className="sp-hinge">Eventually, I became frustrated.</p>
          <p className="sp-p">
            I was tired of searching, tired of trying to piece everything together and almost
            ready to give up.
          </p>
          <p className="sp-p">
            Then I encountered someone who changed what I thought I understood about women and
            attraction.
          </p>
          <p className="sp-pull">A top pimp.</p>
          <p className="sp-hinge">Yes, a pimp.</p>
          <p className="sp-p">
            Now, you might wonder why I would take lessons about attraction from a pimp. Think
            about it. These were men who had spent years navigating interactions with women and
            studying the dynamics of attraction.
          </p>
          <p className="sp-p">
            But what really caught my attention was that he didn&rsquo;t simply tell me to act
            confident, pretend not to care or learn another way to impress women.
          </p>
          <p className="sp-p">He introduced me to a practice.</p>
          <p className="sp-p">A literal practice connected to the philosophy of being FULL OF YOURSELF.</p>
          <p className="sp-p">At first, it sounded almost too simple. Even strange.</p>
          <p className="sp-p">But I decided to try it. And what followed was something I hadn&rsquo;t anticipated.</p>

          <h3 className="sp-h3">WHAT HAPPENED WHEN I PUT THE PRACTICE INTO ACTION</h3>
          <p className="sp-p">I began noticing changes in the way I carried myself.</p>
          <ul className="sp-list">
            <li>My posture became naturally upright. I no longer had to consciously push out my chest or remind myself to stand tall. It simply became my natural disposition.</li>
            <li>Previously, I would walk with my head bent, looking down at the floor. Now, I found myself looking straight ahead, making eye contact with people without feeling intimidated or worrying so much about what they might think of me.</li>
            <li>I also noticed a change in how I approached everyday situations. Even when playing football, I noticed a new sense of certainty. I could make mistakes without getting caught up in them or allowing them to shake my confidence. I simply moved on.</li>
          </ul>
          <p className="sp-p">And then I began noticing changes in some of my interactions with women.</p>
          <p className="sp-p">Some seemed hesitant to maintain eye contact. Others stumbled over their words or appeared unusually flustered around me.</p>
          <p className="sp-p">
            I couldn&rsquo;t know exactly what they were thinking, but these interactions felt
            different from what I had been accustomed to.
          </p>
          <p className="sp-p">I remember thinking:</p>
          <p className="sp-pull">Something about the way I was showing up had changed.</p>
          <p className="sp-p">But perhaps the most profound discovery was what I began to understand about myself.</p>
          <p className="sp-p">
            When a man doesn&rsquo;t feel whole within himself, he constantly looks outside
            himself for something to fill the gap. He seeks approval, validation, affection and
            reassurance, often without even realising how much he depends on them.
          </p>
          <p className="sp-p">
            But when he develops a stronger sense of wholeness, his entire approach changes. He
            no longer moves through life desperately seeking something to complete him. He has
            something within himself to express, rather than an emptiness he needs someone else
            to fill.
          </p>
          <ul className="sp-list">
            <li>I felt less needy. I felt more comfortable being myself.</li>
            <li>I wasn&rsquo;t constantly thinking about what to say, how to impress or whether someone approved of me.</li>
          </ul>
          <p className="sp-p">And I began to understand something I had previously overlooked.</p>
          <p className="sp-pull">
            The qualities people often describe as confidence, boldness, self-assurance and
            charisma can become much more natural when a man is genuinely comfortable with
            himself.
          </p>
          <p className="sp-p">
            That practice changed the way I saw myself, the way I understood attraction and
            ultimately, my relationship with my own masculinity.
          </p>

          <h3 className="sp-h3">AND I WASN&rsquo;T THE ONLY PERSON WHO HAD AN EXPERIENCE TO SHARE.</h3>
          <div className="sp-testimonial">
            <p className="sp-p">There&rsquo;s also Uche.</p>
            <p className="sp-p">
              When I asked him about his experience with the practice, he told me he had been
              at it for approximately two to three months.
            </p>
            <p className="sp-p">I asked him how he would describe his certainty during that period.</p>
            <p className="sp-p">His response?</p>
            <p className="sp-vibe">&ldquo;Fucking sure. Like, fucking sure.&rdquo;</p>
            <p className="sp-p">I tried to put what he was describing into words:</p>
            <p className="sp-p">
              &ldquo;You&rsquo;re not second-guessing yourself. There&rsquo;s no doubt.&rdquo;
            </p>
            <p className="sp-p">And he added:</p>
            <p className="sp-vibe">&ldquo;I live right now.&rdquo;</p>
            <p className="sp-attr">Uche</p>
          </div>
          <p className="sp-p">Different experiences. But an interesting common thread.</p>
          <p className="sp-p">A stronger sense of certainty. Being present. Carrying yourself differently.</p>
          <p className="sp-p">
            These are personal experiences, not a guarantee that every man will experience the
            same changes or that every woman will respond in a particular way.
          </p>
          <p className="sp-p">
            But they reveal why I became so interested in understanding this practice and
            putting its underlying philosophy into a practical guide.
          </p>
          <p className="sp-hinge">
            I wanted other men to discover what it means to become genuinely FULL OF YOURSELF.
          </p>
        </div>
      </section>

      {/* ================= THE PHILOSOPHY ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">The philosophy</p>
          <h2 className="sp-h2">SO WHAT EXACTLY DOES IT MEAN TO BECOME FULL OF YOURSELF?</h2>

          <p className="sp-p">It doesn&rsquo;t mean becoming arrogant. It doesn&rsquo;t mean believing you&rsquo;re better than everybody else. And it certainly doesn&rsquo;t mean treating women as though they&rsquo;re beneath you.</p>
          <p className="sp-hinge">It means developing a stronger relationship with yourself.</p>
          <ul className="sp-list">
            <li>A man who knows his worth without needing constant external confirmation.</li>
            <li>A man who has his own identity. A man who can stand by his convictions.</li>
            <li>A man who can appreciate a beautiful woman without feeling intimidated by her beauty.</li>
            <li>A man who can express his desires without becoming desperate for a particular response.</li>
            <li>A man who can give affection without begging for affection in return.</li>
            <li>A man who can make decisions without constantly second-guessing himself.</li>
            <li>A man who can be generous without abandoning his standards.</li>
          </ul>
          <p className="sp-pull">
            In other words, a man who is no longer looking for a woman to make him feel like a
            complete man.
          </p>
          <p className="sp-p">And here&rsquo;s what makes this important.</p>
          <p className="sp-p">
            You could spend years trying to collect external advantages, memorise techniques and
            perform the behaviours you believe women want, while overlooking the internal state
            that influences how you show up in the first place.
          </p>
          <p className="sp-p">
            The point isn&rsquo;t to stop building your career, improving your appearance or
            becoming financially successful. It&rsquo;s to stop assuming those things alone will
            make you desirable.
          </p>
          <p className="sp-p">You need to understand the man behind those external advantages.</p>
          <p className="sp-p">
            Because the real difference isn&rsquo;t always what a man possesses. It&rsquo;s also
            the certainty with which he carries himself.
          </p>
          <p className="sp-p">
            And what if you could develop that certainty through a practical approach rather
            than spending the rest of your life trying to convince yourself to be confident?
          </p>
          <p className="sp-hinge">That&rsquo;s what I want to introduce you to in this book.</p>
          <div className="sp-cta-row">
            <Cta label="GET DESIRED MAN NOW" />
          </div>
        </div>
      </section>

      {/* ================= INTRODUCING THE BOOK ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">The book</p>
          <h2 className="sp-h2">INTRODUCING: DESIRED MAN</h2>

          <img
            className="sp-book"
            src={INTRO_IMG}
            alt="DESIRED MAN book mockup"
            loading="lazy"
            decoding="async"
          />

          <p className="sp-book-title" style={{ margin: '10px 0 8px' }}>HOW TO BECOME THE MAN WHO GETS MORE OUT OF HER WHILE DOING LESS</p>
          <p className="sp-p">
            DESIRED MAN takes you beyond simply being told to &ldquo;be confident.&rdquo;
          </p>
          <p className="sp-p">
            It introduces you to the underlying philosophy and practical process of developing
            that internal state of self-assurance, so you can become genuinely comfortable with
            yourself and experience the confidence, certainty and presence that can make a man
            attractive.
          </p>

          <p className="sp-hinge">Inside, you&rsquo;ll discover:</p>
          <ul className="sp-list">
            {DISCOVER.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="sp-p">
            This isn&rsquo;t another book telling you to believe in yourself, stand tall or
            repeat motivational statements in the mirror.
          </p>
          <p className="sp-p">
            It&rsquo;s an introduction to a different way of approaching yourself, your
            masculinity and your interactions with women.
          </p>
          <p className="sp-pull">
            Because the objective isn&rsquo;t to spend your life performing confidence or
            working harder to earn a woman&rsquo;s desire. It&rsquo;s to develop the kind of
            inner certainty that makes you a more grounded and desirable man.
          </p>

          <h3 className="sp-h3">IMAGINE WHAT COULD CHANGE WHEN YOU START SHOWING UP DIFFERENTLY.</h3>
          <p className="sp-hinge">Imagine being able to:</p>
          <ul className="sp-list">
            {IMAGINE.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="sp-p">
            And as you begin to carry yourself differently, you may find yourself experiencing
            more positive interactions with women.
          </p>
          <ul className="sp-list">
            <li>More ease in conversations. More comfort expressing interest.</li>
            <li>More opportunities for mutual attraction.</li>
            <li>More confidence in assessing whether a woman is genuinely compatible with you.</li>
            <li>And, where the attraction is mutual, the possibility of experiencing more reciprocal affection, attention and effort.</li>
          </ul>
          <p className="sp-p">
            Most importantly, imagine being able to enjoy a woman&rsquo;s affection without
            becoming dependent on it for your sense of worth.
          </p>
          <ul className="sp-list">
            <li>You can want her without desperately needing her.</li>
            <li>You can appreciate her without putting her above yourself.</li>
            <li>You can give without feeling used. You can love without losing yourself.</li>
          </ul>
          <p className="sp-hinge">
            And you can begin working towards that through the practical approach introduced in
            DESIRED MAN.
          </p>
          <div className="sp-cta-row">
            <Cta label="I WANT MY COPY" />
          </div>
        </div>
      </section>

      {/* ================= WHY THIS IS WORTH YOUR ATTENTION ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">The value</p>
          <h2 className="sp-h2">WHY THIS IS WORTH YOUR ATTENTION</h2>

          <p className="sp-hinge">
            Think about how much time you&rsquo;ve probably spent trying to figure out what
            makes a man attractive to women.
          </p>
          <p className="sp-p">
            The books you&rsquo;ve read. The videos you&rsquo;ve watched. The advice you&rsquo;ve
            collected. The techniques you&rsquo;ve tried. The money you&rsquo;ve spent trying to
            improve your appearance, lifestyle and overall appeal.
          </p>
          <p className="sp-p">And there&rsquo;s nothing wrong with wanting to improve yourself.</p>
          <p className="sp-p">
            But how much of that effort has actually helped you develop the kind of natural
            confidence and certainty we&rsquo;ve been talking about?
          </p>
          <p className="sp-p">
            How much has helped you become genuinely comfortable around women, without
            constantly worrying about what they think of you or feeling the need to prove
            yourself?
          </p>
          <p className="sp-p">
            Because you can spend years collecting advice about confidence without understanding
            how to develop the state you&rsquo;re trying so hard to achieve.
          </p>
          <p className="sp-hinge">That&rsquo;s why this discovery is worth paying attention to.</p>
          <p className="sp-p">
            You&rsquo;re not simply getting another collection of motivational ideas.
          </p>
          <p className="sp-p">
            You&rsquo;re getting access to an unusual practical approach, introduced to me by a
            man whose experience with women led him to understand something I hadn&rsquo;t
            discovered through all my previous attempts.
          </p>
          <ul className="sp-list">
            <li>One practice. A different way of approaching yourself.</li>
            <li>A practical mechanism for developing the internal assurance behind the confidence, ease and presence you&rsquo;ve been trying to cultivate.</li>
          </ul>
          <p className="sp-p">
            And consider what that could mean beyond your next date or your next interaction
            with a woman.
          </p>
          <p className="sp-p">
            Imagine no longer having to fight yourself every time you meet someone you&rsquo;re
            attracted to. Imagine being able to express yourself without constantly monitoring
            her reaction. Imagine carrying that same certainty into your decisions, your work
            and your life.
          </p>
          <p className="sp-p">
            You don&rsquo;t have to wait until you&rsquo;ve become richer, more successful or more
            accomplished before you begin working on this part of yourself. You can start now.
          </p>
          <p className="sp-hinge">I noticed my first changes within three days of putting the practice into action.</p>
          <p className="sp-p">
            That doesn&rsquo;t mean I&rsquo;ll promise you the exact same timeline. But you can
            begin implementing the principles immediately and observe what changes in how you
            carry yourself, respond to situations and interact with people.
          </p>
          <p className="sp-hinge">That&rsquo;s why I put this book together.</p>
          <p className="sp-p">Not to give you another collection of theories about women.</p>
          <p className="sp-pull">But to show you how to become a man who is genuinely FULL OF HIMSELF.</p>
          <ul className="sp-list">
            <li>A man whose sense of worth doesn&rsquo;t depend on how much attention, affection or approval a woman gives him.</li>
            <li>A man who doesn&rsquo;t have to sacrifice his self-respect to secure a woman&rsquo;s interest.</li>
            <li>A man who brings his own confidence, identity and presence into the relationship.</li>
            <li>A man who has the leverage of being desirable.</li>
          </ul>
          <div className="sp-cta-row">
            <Cta label="GET THE BOOK NOW" />
          </div>
        </div>
      </section>

      {/* ================= BONUS ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">Your free bonus</p>
          <h2 className="sp-h2">YOUR FREE BONUS: THE 7-DAY FULL OF YOURSELF CHALLENGE</h2>

          <div className="sp-bonus">
            <p className="sp-bonus-tag">FREE BONUS</p>
            <p className="sp-bonus-title">The 7-Day Full of Yourself Challenge</p>
            <p className="sp-bonus-value">Included free with your purchase</p>
            <p className="sp-pull" style={{ marginTop: 0 }}>
              Don&rsquo;t just read about becoming FULL OF YOURSELF. Start putting it into
              practice.
            </p>
            <p className="sp-p">
              I don&rsquo;t want you to buy this book, read it, feel inspired for a few minutes
              and then return to exactly the same habits.
            </p>
            <p className="sp-p">
              That&rsquo;s why your purchase includes FREE access to the 7-Day Full of Yourself
              Challenge.
            </p>
            <p className="sp-p">
              It&rsquo;s a self-paced implementation programme designed to help you take the
              principles in DESIRED MAN beyond reading and begin applying them in your everyday
              life.
            </p>
            <p className="sp-p">
              Over the seven days, you&rsquo;ll have an opportunity to practise the ideas, pay
              attention to how you show up and build consistency in your approach.
            </p>
            <ul className="sp-list">
              <li>This isn&rsquo;t a cohort. You don&rsquo;t have to wait for a particular start date.</li>
              <li>You begin on your own, at your own pace, and work through the challenge yourself.</li>
            </ul>
            <p className="sp-p sp-strong">Your bonus is included FREE when you purchase DESIRED MAN.</p>
          </div>
        </div>
      </section>

      {/* ================= GUARANTEE ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">Zero risk</p>
          <h2 className="sp-h2">WHAT IF YOU COMPLETE THE CHALLENGE AND DON&rsquo;T EXPERIENCE A TANGIBLE BENEFIT?</h2>

          <p className="sp-p">I understand that buying another book can feel like taking another chance.</p>
          <ul className="sp-list">
            <li>Perhaps you&rsquo;ve bought books before. Perhaps you&rsquo;ve watched countless videos and courses.</li>
            <li>Perhaps you&rsquo;ve been promised transformation before, only to find yourself back where you started.</li>
          </ul>
          <p className="sp-p">
            I don&rsquo;t want you to purchase DESIRED MAN and leave it sitting unread on your
            phone. I want you to read it and put the principles into practice.
          </p>
          <p className="sp-hinge">That&rsquo;s why I&rsquo;m backing this offer with the:</p>

          <div className="sp-guarantee">
            <p className="sp-guarantee-icon">&#10003;</p>
            <p className="sp-guarantee-title">7-Day Put It Into Practice Guarantee</p>
            <p className="sp-p" style={{ marginBottom: 16 }}>
              Here&rsquo;s how it works. Purchase DESIRED MAN and get the book together with the
              FREE 7-Day Full of Yourself Challenge.
            </p>
            <p className="sp-p" style={{ marginBottom: 16 }}>
              Read the book. Genuinely complete the seven-day challenge. Put the daily
              practices into action and give yourself an honest opportunity to experience the
              process.
            </p>
            <p className="sp-p" style={{ marginBottom: 16 }}>
              If you complete the challenge as instructed and don&rsquo;t experience a tangible
              personal benefit, you can{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--sp-gold)' }}>
                contact me on WhatsApp
              </a>{' '}
              within seven days of your purchase to request a full refund.
            </p>
            <ul className="sp-list" style={{ textAlign: 'left', maxWidth: '480px', margin: '0 auto 16px' }}>
              <li>No need to pretend you benefited.</li>
              <li>No need to keep a book you don&rsquo;t believe has helped you.</li>
            </ul>
            <p className="sp-p" style={{ marginBottom: 16 }}>
              The condition is simple: you must genuinely complete the challenge and contact us
              within the seven-day refund window.
            </p>
            <ul className="sp-gcheck">
              <li>Full refund within the seven-day window if you complete the challenge and feel no tangible benefit.</li>
              <li>No complicated process. One WhatsApp message and it&rsquo;s done.</li>
              <li>Instant access to the book and the challenge the moment payment is confirmed.</li>
              <li>Secure checkout through Nestuge.</li>
            </ul>
            <p className="sp-p" style={{ marginBottom: 0 }}>
              I want you to approach this as an opportunity to implement something, not merely
              another purchase.
            </p>
          </div>

          <p className="sp-hinge" style={{ marginTop: 34 }}>
            You get the book, the challenge and the opportunity to put the teaching into
            practice with this guarantee behind you.
          </p>
        </div>
      </section>

      {/* ================= THE DECISION ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">The decision</p>
          <h2 className="sp-h2">HOW MUCH LONGER WILL YOU KEEP COLLECTING ADVICE WITHOUT PUTTING A DIFFERENT APPROACH INTO PRACTICE?</h2>

          <p className="sp-hinge">Think about it.</p>
          <ul className="sp-list">
            <li>You can continue doing what you&rsquo;ve always done. Continue trying to impress. Continue trying to prove your worth.</li>
            <li>Continue increasing your investment and hoping it eventually translates into the affection, desire and respect you want.</li>
          </ul>
          <p className="sp-p">
            Or you can begin working on the one thing that could fundamentally change the
            position from which you approach women:
          </p>
          <p className="sp-pull">YOUR DESIRABILITY.</p>
          <p className="sp-p">You don&rsquo;t need to have everything figured out before you begin.</p>
          <ul className="sp-list">
            <li>You don&rsquo;t need to become a millionaire first. You don&rsquo;t need to become the best-looking man in the room.</li>
            <li>You don&rsquo;t need to pretend to be someone you&rsquo;re not.</li>
          </ul>
          <p className="sp-p">
            You need to understand what it means to become FULL OF YOURSELF and discover how to
            put that philosophy into practice.
          </p>
          <p className="sp-hinge">That&rsquo;s what DESIRED MAN is here to help you do.</p>
        </div>
      </section>

      {/* ================= THE BRIDGE: WHY A BOOK, WHY THIS PRICE, WHY NOW ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">Before you decide</p>
          <h2 className="sp-h2">WHY A BOOK? WHY THIS PRICE? WHY NOW?</h2>

          <p className="sp-hinge">Let me be honest with you about all three.</p>

          <h3 className="sp-h3">Why a book?</h3>
          <p className="sp-p">
            Because what you need is not twelve hours of video you will never finish, another
            course login you will abandon, or a motivational speech that fades by morning.
          </p>
          <p className="sp-p">
            You need an understanding you can read in one sitting and a practice you can begin
            the same day.
          </p>
          <p className="sp-p">
            A book you can return to whenever you need it. On your phone. In your quiet moments.
            Before a difficult decision. After a painful experience.
          </p>
          <p className="sp-p">
            The heart of DESIRED MAN is a practice. And a practice does not need a cinematic
            production. It needs to be understood clearly and applied consistently.
          </p>

          <h3 className="sp-h3">Why this price?</h3>
          <p className="sp-hinge">
            Because I wanted it to be cheap enough to be an easy decision, and expensive enough
            that you take it seriously.
          </p>
          <p className="sp-p">
            Think about what the problem itself has already cost you.
          </p>
          <p className="sp-p">
            One date that led nowhere. One gift given to buy affection. One month of
            over-investing in someone who never met you halfway.
          </p>
          <p className="sp-p">
            Most men have already spent far more than {PRICE} learning this lesson the hard
            way. They just never got anything back for it.
          </p>
          <p className="sp-pull">
            {PRICE} is not the cost of the book. It is the cost of finally understanding the
            game you have been losing.
          </p>

          <h3 className="sp-h3">Why now?</h3>
          {!expired ? (
            <>
              <p className="sp-p">
                Because this is a New Year resolution package. Instead of simply promising yourself that next year will be different, you can begin the year understanding what has been keeping you stuck. {REF_PRICE} slashed to {PRICE}, with the 7-Day Challenge included free.
              </p>
              <p className="sp-p">
                And because the deadline is real. The 50% discount closes on my birthday, January 16th.
              </p>
            </>
          ) : (
            <p className="sp-p">
              The New Year resolution offer ended on January 16th, but the real cost is still another year of
              repeating the same pattern. DESIRED MAN is now available at its regular price of {PRICE},
              with the 7-Day Challenge included.
            </p>
          )}
          <p className="sp-p">
            But more than that: because another year of the same pattern is the most expensive
            option on this page. You have already paid for it in time, money and self-respect.
            You do not need another year of proof that doing more does not work.
          </p>
          <p className="sp-hinge">
            The information will still be here in January. The question is whether you will be
            any different.
          </p>
        </div>
      </section>

      {/* ================= GET DESIRED MAN TODAY (OFFER) ================= */}
      <section className="sp-section sp-section-alt" id="offer">
        <div className="sp-wrap">
          <p className="sp-kicker">Get the book</p>
          <h2 className="sp-h2">GET DESIRED MAN TODAY</h2>

          <img
            className="sp-book"
            src={OFFER_IMG}
            alt="DESIRED MAN book and tablet mockup"
            loading="lazy"
            decoding="async"
          />

          <p className="sp-book-title" style={{ margin: '14px 0 8px' }}>DESIRED MAN</p>
          <p className="sp-book-subtitle-hero" style={{ marginBottom: 26 }}>
            How To Become The Man Who Gets More Out of Women While Doing Less.
          </p>
          <p className="sp-p">Get the complete guide and your FREE 7-Day Full of Yourself Challenge.</p>

          {!expired && (
            <p className="sp-price" style={{ marginBottom: 6 }}>
              <s className="sp-was">Regular price: {REF_PRICE}</s>
            </p>
          )}
          <p className="sp-price sp-price-big" style={{ marginTop: 0 }}>{PRICE}</p>
          {!expired ? (
            <>
              <p className="sp-save">NEW YEAR RESOLUTION PACKAGE &middot; YOU SAVE {SAVINGS}</p>
              <p className="sp-xmas-note">50% off until my birthday, January 16th.</p>
            </>
          ) : (
            <p className="sp-save">NEW YEAR OFFER ENDED JANUARY 16, 2027</p>
          )}

          <div className="sp-vtable">
            <div className="sp-vtable-head">
              <span>What&rsquo;s included</span>
              <span>Your price</span>
            </div>
            <div className="sp-vtable-row">
              <span>DESIRED MAN PDF eBook</span>
              <span>Included</span>
            </div>
            <div className="sp-vtable-row">
              <span>7-Day Full of Yourself Challenge</span>
              <span className="sp-vtable-free">FREE</span>
            </div>
            <div className="sp-vtable-row">
              <span>Instant digital access</span>
              <span>Included</span>
            </div>
            <div className="sp-vtable-row">
              <span>7-Day Put It Into Practice Guarantee</span>
              <span>Included</span>
            </div>
            <div className="sp-vtable-total">
              <span>Total to pay today</span>
              <span>{PRICE}</span>
            </div>
          </div>

          <p className="sp-p sp-strong" style={{ textAlign: 'center' }}>One-time payment. Instant access. No subscription.</p>

          <div className="sp-cta-row">
            <Cta label={`GET DESIRED MAN FOR ${PRICE}`} />
          </div>
          <p className="sp-reassurance">PDF eBook &middot; One-time payment &middot; Instant download &middot; Secure checkout</p>
          <TrustRow />

          <p className="sp-deadline">{expired ? 'The New Year resolution offer has ended.' : 'This special price expires January 16, 2027.'}</p>

          <p className="sp-p" style={{ marginTop: 34 }}>
            You can spend another year making the same resolutions about becoming a better man.
          </p>
          <p className="sp-p">
            Or you can use the remaining days of this year to start working on a different
            approach.
          </p>
          <p className="sp-p">Don&rsquo;t just make another promise to yourself.</p>
          <p className="sp-hinge">Start putting something into practice.</p>
        </div>
      </section>

      {/* ================= WHAT HAPPENS AFTER YOU PAY ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">After checkout</p>
          <h2 className="sp-h2">WHAT HAPPENS AFTER YOU PAY?</h2>

          <div className="sp-steps">
            <div className="sp-step">
              <p className="sp-step-num">1</p>
              <p className="sp-step-title">COMPLETE YOUR PURCHASE</p>
              <p className="sp-step-body">Click the button above and complete your payment securely.</p>
            </div>
            <div className="sp-step">
              <p className="sp-step-num">2</p>
              <p className="sp-step-title">GET YOUR BOOK</p>
              <p className="sp-step-body">Your DESIRED MAN PDF eBook will be made available for digital access after checkout.</p>
            </div>
            <div className="sp-step">
              <p className="sp-step-num">3</p>
              <p className="sp-step-title">START THE CHALLENGE</p>
              <p className="sp-step-body">Get your FREE 7-Day Full of Yourself Challenge and begin putting the principles into practice.</p>
            </div>
          </div>

          <p className="sp-p" style={{ marginTop: 30 }}>
            Need help with your purchase or access?{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--sp-gold)' }}>
              Contact us on WhatsApp
            </a>{' '}
            with your payment receipt.
          </p>
        </div>
      </section>

      {/* ================= THE AUTHOR ================= */}
      <section className="sp-section sp-section-alt">
        <div className="sp-wrap">
          <p className="sp-kicker">The man behind the pen name</p>
          <h2 className="sp-h2">WHO IS MORPHEUS?</h2>

          <p className="sp-p">
            Morpheus is the pen name of a technology founder, and the number one private coach
            in Nigeria for successful entrepreneurs who want to discover their leverage in
            dating, relationships and marriage.
          </p>
          <p className="sp-p">
            His work is simple to describe and difficult to master: showing accomplished men how
            to stop ending up with the shorter end of the stick with women.
          </p>
          <p className="sp-p">
            His education was unusual. He spent five years studying intersexual dynamics, at one
            point taking personal coaching from an African American pimp, a man whose entire
            understanding of women was built on what makes them give their best treatment to a
            man, all while building technology products that are gaining real traction.
          </p>
          <p className="sp-p">
            He does not perform on social media. He does not coach publicly. His clients come
            privately, because the men he serves have reputations to protect and no interest in
            becoming content.
          </p>
          <p className="sp-p">
            DESIRED MAN is the private platform he built so that men he may never meet can
            access the same understanding, anonymously. A place where ordinary men regain their
            leverage with women, and begin receiving the best treatment women have to offer,
            without having to pay for it or perform for it.
          </p>
          <ul className="sp-author-facts">
            <li>Tech founder</li>
            <li>5 years studying intersexual dynamics</li>
            <li>Private clients, by referral</li>
          </ul>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="sp-section">
        <div className="sp-wrap">
          <p className="sp-kicker">Questions answered</p>
          <h2 className="sp-h2">YOU ASKED. HERE&rsquo;S THE TRUTH.</h2>

          <div className="sp-faq">
            {FAQ.map((item, i) => (
              <details className="sp-faq-item" key={i}>
                <summary>{item.q}</summary>
                <p className="sp-p">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="sp-section" ref={finalCtaRef}>
        <div className="sp-wrap">
          <p className="sp-kicker">Last step</p>
          <h2 className="sp-h2">YOU DON&rsquo;T HAVE TO KEEP APPROACHING WOMEN FROM THE SAME LOSING POSITION.</h2>

          <p className="sp-p">You now understand the difference.</p>
          <p className="sp-p">
            You can keep believing that the answer is always to do more, give more, spend more
            and sacrifice more.
          </p>
          <p className="sp-p">
            Or you can begin developing the leverage that comes from being a man who is
            genuinely desirable.
          </p>
          <ul className="sp-list">
            <li>A man who knows himself. A man who is comfortable in his own skin.</li>
            <li>A man who can appreciate a woman without putting her above himself.</li>
            <li>A man who can give without abandoning his standards.</li>
            <li>A man who can experience genuine desire and reciprocal effort without constantly trying to earn every little expression of affection.</li>
          </ul>
          <p className="sp-pull">That is the man I want you to work towards becoming.</p>
          <p className="sp-p">And that&rsquo;s why I wrote DESIRED MAN.</p>
          <p className="sp-p">
            Get your copy today for {PRICE} and receive the FREE 7-Day Full of Yourself
            Challenge.
          </p>
          <div className="sp-cta-row">
            <Cta label={`GET YOUR COPY NOW \u00B7 ${PRICE}`} />
          </div>
          <p className="sp-reassurance">PDF eBook &middot; One-time payment &middot; Instant access &middot; Secure checkout</p>
          <TrustRow />

          <h3 className="sp-h3" style={{ marginTop: 56 }}>P.S.</h3>
          <p className="sp-p">Think about the fear that brought you to this page.</p>
          <ul className="sp-list">
            <li>The fear of investing heavily in a woman only to discover that she doesn&rsquo;t genuinely desire you.</li>
            <li>The fear of being taken for granted. The fear of being betrayed, disrespected or replaced.</li>
            <li>The fear of giving your best and receiving very little in return.</li>
          </ul>
          <p className="sp-p">You don&rsquo;t have to pretend those fears aren&rsquo;t real.</p>
          <p className="sp-p">
            But you should ask yourself whether you&rsquo;re giving enough attention to the
            thing that could change your position.
          </p>
          <p className="sp-pull">The leverage of being desirable.</p>
          <p className="sp-p">
            The man who develops that leverage doesn&rsquo;t have to approach every relationship
            as though he must continually prove that he&rsquo;s worth choosing.
          </p>
          <p className="sp-p">
            He can bring his own identity, confidence and presence into the relationship.
          </p>
          <p className="sp-p">
            And he can begin experiencing the difference between constantly trying to earn
            affection and being genuinely wanted.
          </p>
          <p className="sp-p">
            Get DESIRED MAN today for {PRICE}. Your FREE 7-Day Full of Yourself Challenge is
            included.
          </p>
          <p className="sp-deadline">{expired ? 'The New Year resolution offer has ended.' : 'Special price expires January 16, 2027.'}</p>
          <div className="sp-cta-row">
            <Cta label="GET DESIRED MAN NOW" />
          </div>
        </div>
      </section>

      <footer className="sp-footer">
        <div className="sp-wrap">
          <p style={{ fontWeight: 700, letterSpacing: '0.22em', color: 'var(--sp-gold)', marginBottom: 10 }}>
            DESIRED MAN
          </p>
          <p style={{ marginBottom: 6 }}>How To Become The Man Who Gets More Out of Women While Doing Less.</p>
          <p style={{ marginBottom: 6 }}>desiredman.com.ng &middot; Written by Morpheus</p>
          <p style={{ marginBottom: 6, fontSize: '0.72rem', opacity: 0.7 }}>
            Experiences described on this page are personal accounts. Individual results vary
            based on effort, application and personal circumstances.
          </p>
          <p>&copy; 2026 Desired Man. All rights reserved.</p>
        </div>
      </footer>

      {showSticky && (
        <div className="sp-sticky">
          <span className="sp-sticky-price">{PRICE}</span>
          <a
            href={checkoutHref}
            className="sp-sticky-btn"
            onClick={() => trackCheckout('StickyBarCTAClick')}
          >
            Get Desired Man
          </a>
        </div>
      )}

      {WHATSAPP_URL && (
        <a
          href={WHATSAPP_URL}
          className="sp-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          onClick={() => trackCheckout('WhatsAppClick')}
        >
          <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M16 2.7C8.7 2.7 2.8 8.6 2.8 15.9c0 2.3.6 4.6 1.8 6.6L2.7 29.3l7-1.8c1.9 1 4 1.6 6.3 1.6 7.3 0 13.2-5.9 13.2-13.2S23.3 2.7 16 2.7zm0 24c-2 0-4-.5-5.7-1.5l-.4-.2-4.2 1.1 1.1-4.1-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.9C4.8 9.9 9.8 4.9 16 4.9s11 5 11 11-4.9 12.1-11 12.1zm6.1-8.3c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.7.2s-.8 1.1-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.6-.5-.5-.7-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.7-.4z"/>
          </svg>
        </a>
      )}
    </div>
  );
}

export async function getServerSideProps() {
  return {
    props: {
      serverNow: Date.now()
    }
  };
}
