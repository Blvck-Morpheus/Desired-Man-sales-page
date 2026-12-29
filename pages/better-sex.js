import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const PIXEL_ID = '1421327899890186';
const NESTUGE_URL = 'https://nestuge.com/desiredman';
const WHATSAPP_URL = 'https://wa.me/2349162379782?text=' + encodeURIComponent('Hi, I just read the DESIRED MAN open letter and I have a question');
const VIDEO_SRC = '/opening-video.mp4';
const HERO_IMG = '/Desired%20Man%20Luxury%20Book%20Mockup.png';
const OFFER_IMG = '/Desired%20Man%20Book%20and%20Tablet%20Mockup.png';
const BOOK_TITLE = 'DESIRED MAN';
const BOOK_SUBTITLE = 'How To Become The Man Who Gets More Out of Women While Doing Less.';
const LAUNCH_DEADLINE = new Date('2027-01-17T00:00:00+01:00').getTime();
const LAUNCH_PRICE = '₦10,500';
const REGULAR_PRICE = '₦21,000';
const SAVINGS = '50%';
const LAUNCH_PRICE_VALUE = 10500;
const REGULAR_PRICE_VALUE = 21000;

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

function formatCountdown(countdown) {
  return `${countdown.days}d ${String(countdown.hours).padStart(2, '0')}h ${String(countdown.minutes).padStart(2, '0')}m ${String(countdown.seconds).padStart(2, '0')}s`;
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#ffd84d" d="M13.2 1 4.8 13.1h5.1l-1.7 9.9 9-12.7h-5.4L13.2 1Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2Z" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm14.7 3a4.8 4.8 0 0 0-2.7-4.3v8.6a4.8 4.8 0 0 0 2.7-4.3ZM16 3.1v2.1a7 7 0 0 1 0 13.6v2.1a9 9 0 0 0 0-17.9Z" />
      <path fill="currentColor" d="m2.8 3.2 18 17.9-1.4 1.4L1.4 4.6l1.4-1.4Z" />
    </svg>
  );
}

function SalesVideo() {
  const videoRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);

  async function turnOnSound(event) {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    try {
      await video.play();
    } catch (error) {}
    setSoundOn(true);
  }

  return (
    <div className="ol-video-shell">
      <video
        ref={videoRef}
        className="ol-video"
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        controls={soundOn}
        preload="metadata"
      />
      {!soundOn && (
        <button type="button" className="ol-sound-overlay" onClick={turnOnSound} aria-label="Turn on sound">
          <span className="ol-video-small">The video is playing</span>
          <span className="ol-sound-icon"><SoundIcon /></span>
          <span className="ol-video-strong">Click to turn on sound</span>
        </button>
      )}
    </div>
  );
}

function Benefit({ number, title, children }) {
  return (
    <article className="ol-benefit">
      <h3>{number}. {title}</h3>
      <p>{children}</p>
    </article>
  );
}

export default function BetterSexLetter({ serverNow }) {
  const countdown = useLaunchCountdown(serverNow);
  const countdownText = formatCountdown(countdown);
  const expired = countdown.expired;
  const currentPrice = expired ? REGULAR_PRICE : LAUNCH_PRICE;
  const currentPriceValue = expired ? REGULAR_PRICE_VALUE : LAUNCH_PRICE_VALUE;
  const letterDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(serverNow || Date.now());
  const [nestugeUrl, setNestugeUrl] = useState('');
  const [showSticky, setShowSticky] = useState(false);
  const checkoutHref = nestugeUrl || NESTUGE_URL;

  const product = {
    content_ids: ['ebook-desired-man-christian-sexual-desirability'],
    content_name: 'DESIRED MAN — Christian Sexual Desirability Guide',
    content_type: 'product',
    value: currentPriceValue,
    currency: 'NGN'
  };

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
    let attempts = 0;
    const fire = setInterval(() => {
      attempts += 1;
      if (window.fbq) {
        window.fbq('track', 'ViewContent', product);
        clearInterval(fire);
      } else if (attempts > 20) {
        clearInterval(fire);
      }
    }, 150);
    return () => clearInterval(fire);
  }, [currentPriceValue]);

  useEffect(() => {
    function onScroll() {
      setShowSticky(window.scrollY > 620);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function trackCheckout(label) {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', 'DesiredManCTAClick', { label });
      window.fbq('track', 'InitiateCheckout', product);
    }
  }

  function trackWhatsApp() {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', 'DesiredManWhatsAppClick', { page: 'better-sex' });
    }
  }

  function Cta({ label = 'GET DESIRED MAN NOW', className = '', trackingLabel }) {
    return (
      <a
        href={checkoutHref}
        className={`ol-btn ${className}`}
        onClick={() => trackCheckout(trackingLabel || label)}
      >
        <span>{label}</span>
        <ArrowIcon />
      </a>
    );
  }

  return (
    <div className="ol-page">
      <Head>
        <title>Desired Man | An Open Letter To Every Christian Man</title>
        <meta
          name="description"
          content="An open letter to every Christian man who wants to have better sex this new year without paying dearly for it."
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

      <Script id="meta-pixel-better-sex" strategy="afterInteractive">
        {pixelScript}
      </Script>

      <div className="ol-dealbar">
        <BoltIcon />
        <span>{expired ? 'New Year offer ended' : 'New Year offer ends in'}</span>
        <strong>{countdownText}</strong>
      </div>

      <header className="ol-hero">
        <div className="ol-toprow">
          <a className="ol-brand" href="#letter" aria-label="Desired Man open letter">
            <img className="ol-brand-logo" src="/favicon.jpg" alt="Desired Man logo" />
            <span>Desired Man</span>
          </a>
        </div>

        <div className="ol-reader-alert">
          <span className="ol-alert-dot" aria-hidden="true"></span>
          <span>Read this before you commit your life to a woman who may appreciate what you provide… without ever truly desiring you.</span>
        </div>

        <h1>
          AN OPEN LETTER TO EVERY <span className="ol-red">CHRISTIAN MAN</span> WHO WANTS TO HAVE{' '}
          <span className="ol-underlined">BETTER SEX</span> <span className="ol-gold">THIS NEW YEAR</span> WITHOUT{' '}
          <span className="ol-blue">PAYING</span> DEARLY FOR IT.
        </h1>

        <p className="ol-hero-copy">
          &quot;I was tired of being seen as just the nice guy, so I discovered a different approach to becoming sexually desirable.&quot;
        </p>

        <SalesVideo />

        <p className="ol-byline">Written by Morpheus</p>

        <div className="ol-hero-offer">
          <div className="ol-hero-offer-details">
            <p className="ol-product-title">{BOOK_TITLE}</p>
            <p className="ol-product-subtitle">{BOOK_SUBTITLE}</p>
            <p className="ol-hero-price">
              {!expired && <s>{REGULAR_PRICE}</s>}
              <strong>{currentPrice}</strong>
              {!expired && <span className="ol-save-pill">Save {SAVINGS}</span>}
            </p>
            <Cta trackingLabel="HeroProductCTA" />
            <p className="ol-reassurance">PDF eBook · One-time payment · Instant digital access</p>
            <div className="ol-trust-row">
              <span>Secure checkout</span>
              <span>10-day practice guarantee</span>
              <span>7-day challenge included</span>
            </div>
          </div>
          <div className="ol-hero-offer-visual">
            <img
              className="ol-product-mockup"
              src={HERO_IMG}
              alt="DESIRED MAN — How To Become The Man Who Gets More Out of Women While Doing Less"
              loading="eager"
            />
          </div>
        </div>
      </header>

      <main id="letter">
        <section className="ol-section ol-proof-early">
          <div className="ol-wrap">
            <p className="ol-kicker">Private proof</p>
            <h2>THIS IS THE KIND OF SHIFT I MEAN</h2>
            <div className="ol-letter">
              <p>I&apos;m sharing these private exchanges not to promise that every woman will respond in a particular way, but to show you the shift that can happen when desire, affection and investment begin flowing back towards you.</p>
            </div>
            <div className="ol-proof-screenshots">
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

        <section className="ol-section ol-letter-intro">
          <div className="ol-wrap ol-letter">
            <p className="ol-letter-meta">
              Dear Christian brother,
              <span>{letterDate}</span>
            </p>
            <h2>
              WHY DOES THE <span className="ol-blue">NICE GUY</span> KEEP PAYING FOR ATTENTION... WHILE THE{' '}
              <span className="ol-red">PIMP — AKA THE BAD BOY</span> SEEMS TO GET HER DESIRE FOR FREE?
            </h2>

            <p className="ol-strong-line">HAVE YOU EVER WONDERED WHY SOME MEN SEEM TO GET A WOMAN&apos;S SEXUAL ATTENTION WITHOUT HAVING TO SPEND SO MUCH MONEY, CHASE HER ENDLESSLY, OR CONSTANTLY PROVE THAT THEY&apos;RE WORTHY OF HER ATTENTION?</p>
            <p>Think about a Christian brother who has probably experienced this.</p>
            <p>He meets a woman he likes. He wants something meaningful with her. He&apos;s not interested in playing games or pretending to be someone he&apos;s not.</p>
            <p>So he does what he knows how to do. He makes himself available. He checks on her. He pays for outings. He buys her things when he can. He listens to her problems, helps when she needs something, and tries to show her that he&apos;s serious.</p>
            <p>Yet all this effort still does not translate into the kind of sexual desire he wants from her.</p>
            <p>Then he watches other men.</p>
            <p>Some don&apos;t appear to be doing half of what he&apos;s doing. They aren&apos;t constantly proving themselves. They aren&apos;t spending as much money. Yet they seem to receive a level of romantic and sexual enthusiasm that he struggles to get.</p>
            <p>The nice guy is checking on her, making plans, paying for outings and trying to prove that he is serious.</p>
            <p>The side guy doesn&apos;t seem to be making the same effort. He isn&apos;t promising marriage. He isn&apos;t constantly trying to prove his intentions.</p>
            <p>Yet, in the nice guy&apos;s eyes, the side guy seems to receive the kind of spontaneous sexual attention and enthusiasm he has been struggling to get.</p>
            <p>And this leaves him wondering:</p>
            <p className="ol-strong-line">WHAT EXACTLY DOES THIS GUY HAVE THAT I DON&apos;T?</p>
            <p>The uncomfortable truth is that many men in this position don&apos;t actually know what makes a woman see a man as a sexual option.</p>
            <p>So they fall back on what they know: money, good looks, status, gifts, outings, a nice lifestyle, favours, attention and constant availability.</p>
            <p>There&apos;s nothing inherently wrong with these things. Money can make life more comfortable. Good looks can make a man physically attractive. Status can make him impressive. A nice lifestyle can make him appealing as a potential partner.</p>
            <p className="ol-strong-line">BUT HERE&apos;S WHERE MANY MEN MISS A VERY IMPORTANT DISTINCTION: ATTRACTION AND AROUSAL ARE NOT THE SAME THING.</p>
            <p>A woman can admire a man, respect him, appreciate his generosity and see him as someone who would make a good husband.</p>
            <p>But that doesn&apos;t automatically mean she feels sexually aroused by him.</p>
            <p className="ol-strong-line">This is the difference between succeeding in the social realm and succeeding in the sexual realm.</p>
            <p>In the social realm, a man can be assessed as responsible, intelligent, generous, serious and suitable. He can be the kind of man people recommend. The kind of man a woman can introduce to her family. The kind of man who looks right on paper.</p>
            <p>But sexual desire does not respond to a man simply because he appears correct on paper.</p>
            <p>That is the painful gap between <em>&quot;he is a good man&quot;</em> and <em>&quot;I want him.&quot;</em></p>
            <p>Many nice guys have never been taught to understand that gap. So they keep adding more to what they already know how to offer. More money. More gifts. More outings. More attention. More effort.</p>
            <p>Not necessarily because they believe these things create sexual desire, but because, in their experience, these are the only things that get them anywhere.</p>
            <p className="ol-strong-line">He&apos;s trying to use material things to compensate for something he hasn&apos;t learned how to develop: his own sexual desirability.</p>
            <p>And because he does not understand that missing dimension, he often ends up living like a background character in her story.</p>
            <p>In modern language, he becomes almost like an NPC: available, agreeable, reacting to her moods, waiting for her response and organising too much of himself around whether she notices him.</p>
            <p>The man she desires feels different. He feels like a man with a life, direction, standards and identity of his own. His attention is not carelessly distributed. His sense of worth does not rise and fall with every message she replies to or ignores.</p>
            <p>That is why merely copying the bad boy usually fails.</p>
            <p>A man can imitate delayed replies, emotional unavailability, indifference or careless behaviour. But if those behaviours are only a performance, they are not self-possession. They are just another attempt to manipulate a response.</p>
            <p className="ol-strong-line">And pretending to be indifferent is not the same thing as genuinely being full of yourself.</p>
            <p>Money can pay for dinner. It can buy gifts. It can create opportunities to spend time together.</p>
            <p>But it cannot guarantee that a woman will look at you and genuinely want you.</p>
            <p>Until a man understands what contributes to sexual desire in the first place, he could spend years paying for something he can never buy.</p>

            <div className="ol-inline-cta">
              <Cta trackingLabel="OpeningCTA" />
            </div>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap ol-letter">
            <p className="ol-kicker">Personal discovery</p>
            <h2>HOW MY SEARCH FOR SEXUAL DESIRABILITY BEGAN</h2>

            <p>Between 2015 and 2019, when I was in university, I wasn&apos;t exactly the guy women noticed.</p>
            <p>I had friends, I socialised, and I had my own personality. But when it came to women, I often felt like I was seen as good company rather than as a sexual option.</p>
            <p>A casual comment from a female friend — asking why I was always hanging out with the popular guys when I was more of a nerd — stayed with me.</p>
            <p className="ol-strong-line">&quot;I&apos;m a nerd, yes. But is that all I am?&quot;</p>
            <p>Was I simply the intelligent, quiet guy who could hang around, have conversations and be a good friend, but not someone a woman could genuinely desire?</p>
            <p>That question became the beginning of my search. I didn&apos;t want to keep believing that desirability was only about money, appearance, status or trying harder to impress women.</p>
            <p>I wanted to understand the difference between the man a woman respects socially and the man she responds to sexually.</p>
            <p>My search took me through books, videos, documentaries and eventually the writings of Iceberg Slim. Later, it led me to reach out to an actual pimp online.</p>
            <p>What caught my attention wasn&apos;t the lifestyle. It was the position those men seemed to occupy in women&apos;s sexual imagination. They did not appear to beg for validation. Attention, affection and investment seemed to flow towards them rather than away from them.</p>
            <p className="ol-strong-line">&quot;There&apos;s something here. Something these men understand that most men don&apos;t.&quot;</p>
            <p>And what I eventually discovered was not a complicated technique. It wasn&apos;t about becoming a pimp, manipulating women, pretending to be a bad boy or abandoning the values you believe in.</p>
            <p>It was a different way of understanding masculine desirability — and a practical way of developing it.</p>
            <p>I came to understand it through what I call <strong>The Full of Yourself Protocol</strong>: the practical core of a philosophy that changes how a man relates to desire, discipline, self-command and sexual confidence.</p>
            <p>The full account of the investigation and discovery is inside the book. What matters here is the realisation it produced:</p>
            <p className="ol-strong-line">A desirable man is not merely a man performing confidence. He is a man whose relationship with his own value has changed.</p>
            <p>He has standards and boundaries. He does not depend on constant female approval to feel like a man. He can govern his impulses instead of being dragged around by every appetite, emotion or opportunity for attention.</p>
            <p>He does not distribute his attention carelessly. He has a purpose and identity beyond romantic validation. And because he knows what he brings into a relationship, he can walk away from situations that do not align with his standards.</p>
            <p>That is what it means to become <strong>full of yourself</strong>.</p>
            <p>Not arrogant. Not cold. Not pretending to be indifferent. Genuinely self-possessed.</p>
            <p className="ol-strong-line">I did not write DESIRED MAN to turn Christian men into bad boys. I wrote it because a man should not have to choose between his convictions and his desirability.</p>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Personal evidence</p>
            <h2>WHAT HAPPENED WHEN I PUT THE PRACTICE INTO ACTION</h2>
            <div className="ol-letter">
              <p>I began noticing changes in the way I carried myself.</p>
            </div>
            <ul className="ol-check-list ol-proof-list">
              <li>My posture became naturally upright. I no longer had to consciously push out my chest or remind myself to stand tall. It simply became my natural disposition.</li>
              <li>Previously, I would walk with my head bent, looking down at the floor. Now, I found myself looking straight ahead, making eye contact with people without feeling intimidated or worrying so much about what they might think of me.</li>
              <li>I also noticed a change in how I approached everyday situations. Even when playing football, I noticed a new sense of certainty. I could make mistakes without getting caught up in them or allowing them to shake my confidence. I simply moved on.</li>
            </ul>
            <div className="ol-letter">
              <p>And then I began noticing changes in some of my interactions with women.</p>
              <p>Some seemed hesitant to maintain eye contact. Others stumbled over their words or appeared unusually flustered around me.</p>
              <p>I couldn&apos;t know exactly what they were thinking, but these interactions felt different from what I had been accustomed to.</p>
              <p className="ol-strong-line">Something about the way I was showing up had changed.</p>
              <p>But perhaps the most profound discovery was what I began to understand about myself.</p>
              <p>When a man does not feel whole within himself, he keeps looking outside himself for something to fill the gap. Approval. Validation. Affection. Reassurance. Often without realising how much he depends on them.</p>
              <p>But as my relationship with my own value began to change, I felt less needy. I felt more comfortable being myself. I wasn&apos;t constantly thinking about what to say, how to impress or whether someone approved of me.</p>
              <p>I was no longer moving through interactions as though I needed a woman to complete my sense of masculinity.</p>
              <p className="ol-strong-line">The qualities people describe as confidence, boldness, self-assurance and charisma became more natural when I stopped trying to perform them.</p>
              <p>That practice changed the way I saw myself, the way I understood attraction and ultimately, my relationship with my own masculinity.</p>
            </div>

            <div className="ol-letter">
              <p>And over time, I began experiencing the kind of attention, affection and initiative I used to wonder whether men like me could inspire.</p>
              <p>The private exchanges you saw near the beginning of this letter are examples of that shift. I&apos;m sharing them not to promise that every woman will respond in a particular way, but to show you what can happen when desire and investment begin flowing back towards you.</p>
            </div>

            <div className="ol-testimonial">
              <h3>AND I WASN&apos;T THE ONLY PERSON WHO HAD AN EXPERIENCE TO SHARE.</h3>
              <p>There&apos;s also Uche.</p>
              <p>When I asked him about his experience with the practice, he told me he had been at it for approximately two to three months.</p>
              <p>I asked him how he would describe his certainty during that period.</p>
              <p>His response?</p>
              <blockquote>&ldquo;Fucking sure. Like, fucking sure.&rdquo;</blockquote>
              <p>I tried to put what he was describing into words: &ldquo;You&apos;re not second-guessing yourself. There&apos;s no doubt.&rdquo;</p>
              <p>And he added:</p>
              <blockquote>
                &ldquo;Like right now, it&apos;s very intimidating how real this is. I can&apos;t believe I didn&apos;t know this since. I wish I knew this earlier.<br /><br />
                Like man, they&apos;ve been all over me, and now I don&apos;t know what to believe anymore. Like I never thought in my life that they could be this way...<br /><br />
                You changed my life, man...&rdquo;
              </blockquote>
              <cite>Uche</cite>
            </div>

            <div className="ol-letter">
              <p>Different experiences. But an interesting common thread: a stronger sense of certainty, being present and carrying yourself differently.</p>
              <p>These are personal experiences, not a guarantee that every man will experience the same changes or that every woman will respond in a particular way.</p>
              <p>But they reveal why I became so interested in understanding this practice and putting its underlying philosophy into a practical guide.</p>
            </div>
          </div>
        </section>

        <section className="ol-section ol-author-section">
          <div className="ol-wrap ol-letter">
            <p className="ol-kicker">The man behind the pen name</p>
            <h2>WHO IS MORPHEUS?</h2>
            <p>Morpheus is the pen name of a technology founder, and the number one private coach in Nigeria for successful entrepreneurs who want to discover their leverage in dating, relationships and marriage.</p>
            <p>His work is simple to describe and difficult to master: showing accomplished men how to stop ending up with the shorter end of the stick with women.</p>
            <p>His education was unusual. He spent five years studying intersexual dynamics, at one point taking personal coaching from an African American pimp, a man whose entire understanding of women was built on what makes them give their best treatment to a man, all while building technology products that are gaining real traction.</p>
            <p>He does not perform on social media. He does not coach publicly. His clients come privately, because the men he serves have reputations to protect and no interest in becoming content.</p>
            <p>DESIRED MAN is the private platform he built so that men he may never meet can access the same understanding, anonymously.</p>
            <ul className="ol-author-facts">
              <li>Tech founder</li>
              <li>5 years studying intersexual dynamics</li>
              <li>Private clients, by referral</li>
            </ul>
          </div>
        </section>

        <section className="ol-section ol-cream ol-product-intro">
          <div className="ol-wrap">
            <p className="ol-kicker">Introducing</p>
            <h2>INTRODUCING DESIRED MAN</h2>
            <div className="ol-product-card">
              <div className="ol-product-visual">
                <img
                  className="ol-product-mockup"
                  src={OFFER_IMG}
                  alt="DESIRED MAN book and tablet mockup"
                  loading="lazy"
                />
              </div>
              <div className="ol-letter">
                <p>This is exactly why I put together <strong>DESIRED MAN</strong>.</p>
                <p className="ol-strong-line">So if you&apos;ve ever wondered what makes a woman sexually hunger for a man, initiate intimacy with him and treat him like a man she does not want to lose — without him begging, buying or manipulating her — then you need to read this book.</p>
                <p>DESIRED MAN is a practical guide for the Christian man who is tired of being liked, respected and appreciated — but not deeply desired.</p>
                <p>Not desired by just anyone. Desired by the kind of woman he genuinely wants.</p>
                <p>It is for the man who wants to develop masculine desirability, sexual confidence and relational leverage without becoming carnal, manipulative or pretending to be someone he&apos;s not.</p>
                <p>Inside, I break down what I discovered about male sexual desirability, including <strong>The Full of Yourself Protocol</strong>: the practical core of a dimension of male self-development that most men rarely consider.</p>
                <p>You&apos;ll learn why being a nice guy, having money, looking good or being serious about marriage doesn&apos;t automatically translate into sexual desire.</p>
                <p>More importantly, you&apos;ll discover a different approach to developing yourself as a man, understanding your sexual appeal and building the confidence to pursue mutually desired intimacy without feeling that you must constantly prove your worth.</p>
                <p>You don&apos;t have to become a different person.</p>
                <p>You need to understand a dimension of yourself you may have overlooked.</p>
                <p>This is not about becoming careless with women or treating love as a game. It is about becoming a man whose generosity comes from choice rather than fear, whose attention has value because he does not distribute it carelessly, and whose standards do not collapse simply because a woman is beautiful.</p>
                <p className="ol-strong-line">The goal is not to become hard to love. The goal is to stop being easy to use.</p>
                <Cta trackingLabel="ProductIntroCTA" />
              </div>
            </div>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Inside the book</p>
            <h2>INSIDE DESIRED MAN, YOU&apos;LL FIND:</h2>
            <p className="ol-section-intro">Here is a taste of what the book reveals:</p>
            <ul className="ol-check-list">
              <li>The exact distinction between social attractiveness and sexual desirability — why admiration, respect and husband material do not automatically create arousal.</li>
              <li>The hidden habits that make otherwise good men sexually invisible, overly available or easy to take for granted.</li>
              <li><strong>The Full of Yourself Protocol</strong> — the practical core of the book, explained in detail.</li>
              <li>Why money, dressing better, acting confident or performing bad-boy behaviour cannot substitute for genuine self-command.</li>
              <li>The mistakes that make women appreciate what you provide without feeling compelled to invest in you.</li>
              <li>How to pursue mutually desired intimacy without manipulation, pressure or pretending to be someone you&apos;re not.</li>
              <li>The 7-day implementation structure that helps you move beyond reading and begin practising the principles in everyday life.</li>
            </ul>
            <p className="ol-strong-line">And this is only a taste of what you&apos;ll find inside.</p>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Benefits</p>
            <h2>WHAT HAPPENS WHEN YOU BECOME THE MAN GENUINELY DESIRED BY WOMEN?</h2>
            <p className="ol-section-intro"><strong>When you get your copy of DESIRED MAN, you&apos;ll discover How to:</strong></p>

            <div className="ol-benefits">
              <Benefit number="1" title="Become a man who attracts women's interest instead of always having to chase it.">Understand how to develop your sexual desirability so you&apos;re not constantly the one initiating conversations, pursuing attention and trying to convince a woman to give you a chance.</Benefit>
              <Benefit number="2" title="Experience the feeling of being genuinely wanted by a woman.">Move beyond being appreciated for money, gifts, kindness or what you can provide, and understand how to become a man a woman is genuinely excited about romantically and sexually.</Benefit>
              <Benefit number="3" title="Receive more affection, attention and initiative from women.">Imagine being with a woman who doesn&apos;t always wait for you to make the first move. She reaches out, makes plans, expresses affection and shows you she wants to be around you.</Benefit>
              <Benefit number="4" title="Enjoy better treatment in your relationships.">When a woman genuinely desires you, her interest isn&apos;t limited to what you can do for her. She has her own reasons to make you happy, appreciate you, give you attention and contribute to the relationship.</Benefit>
              <Benefit number="5" title="Stop relying on money as your primary source of sexual leverage.">Understand why expensive dates, gifts, financial favours and material possessions cannot guarantee sexual desire, and discover another dimension of male desirability.</Benefit>
              <Benefit number="6" title="Stop feeling like you have to compete financially for a woman's attention.">You can still be ambitious, successful and generous. But you no longer have to make spending money your primary strategy for getting romantic attention or maintaining a woman&apos;s interest.</Benefit>
              <Benefit number="7" title="Reduce your risk of suffering a devastating relationship loss.">When you&apos;re the only one investing heavily in a relationship, losing that relationship can feel like losing everything you&apos;ve spent months or years trying to build. But when you build relationships with women who genuinely want you, you&apos;re no longer depending entirely on your own investment to sustain the connection.</Benefit>
              <Benefit number="8" title="Become a man whose absence can actually be felt.">Instead of being the only one afraid of losing the relationship, build the kind of mutual connection where your presence, affection, attention and companionship are genuinely valued.</Benefit>
              <Benefit number="9" title="Understand the difference between being husband material and being sexually desirable.">Learn why a woman can admire your character, appreciate your ambition and consider you a suitable husband without necessarily experiencing the sexual attraction you want. And understand why you don&apos;t have to abandon your identity as a responsible Christian man to develop your sexual appeal.</Benefit>
              <Benefit number="10" title="Develop confidence from understanding your own sexual desirability.">Imagine no longer feeling like you&apos;re missing some mysterious quality that other men possess. Instead of constantly wondering what you must buy, offer or prove to get a woman&apos;s attention, develop a better understanding of your own sexual appeal and what contributes to it.</Benefit>
              <Benefit number="11" title="Stop being the man who is afraid to lose because he has invested so much.">Understand the importance of building relationships where affection, intimacy, commitment and effort flow in both directions. So that even if a relationship eventually ends, you aren&apos;t left feeling that you&apos;ve lost everything because you were the only one carrying the investment.</Benefit>
            </div>

            <div className="ol-everyday-benefits">
              <h3>THE EVERYDAY DIFFERENCE</h3>
              <p>Becoming full of yourself is not only about how women respond to you. It can change how you move through ordinary life.</p>
              <div className="ol-everyday-grid">
                <article>
                  <h4>Greater command over your impulses</h4>
                  <p>Instead of letting every urge, notification or opportunity for validation dictate your behaviour, you begin deciding what actually deserves your energy.</p>
                </article>
                <article>
                  <h4>More intentional attention</h4>
                  <p>You stop distributing your attention carelessly and become more deliberate about who and what receives your time, focus and emotional investment.</p>
                </article>
                <article>
                  <h4>Stronger standards and boundaries</h4>
                  <p>You become less afraid to say no, express what you want or walk away from situations that require you to abandon your self-respect.</p>
                </article>
                <article>
                  <h4>A life beyond romantic validation</h4>
                  <p>Your faith, work, health, friendships and purpose stop orbiting around whether one woman approves of you. Romantic desire becomes part of your life, not the centre of your identity.</p>
                </article>
              </div>
              <p className="ol-strong-line">That is the deeper meaning of becoming full of yourself: not performing indifference, but becoming genuinely self-possessed.</p>
            </div>

            <p className="ol-strong-line">You don&apos;t just want to be the man who can afford to treat a woman well. You want to be the man she genuinely wants to treat well.</p>
            <p className="ol-letter-p">That&apos;s the difference between being the only one investing in a relationship and building something where both people genuinely want to invest.</p>

            <div className="ol-inline-cta">
              <Cta trackingLabel="BenefitsCTA" />
            </div>
          </div>
        </section>

        <section className="ol-section ol-cream">
          <div className="ol-wrap">
            <p className="ol-kicker">Bonus</p>
            <h2>BUT THAT&apos;S NOT ALL...</h2>
            <div className="ol-letter">
              <p>When you get DESIRED MAN today, you&apos;re not just getting the book.</p>
              <p>I&apos;m also including a special bonus to help you take what you&apos;ve learned beyond the pages.</p>
            </div>
            <div className="ol-bonus-card">
              <h3>BONUS: THE 7-DAY FULL OF YOURSELF CHALLENGE</h3>
              <p>A practical 7-day challenge designed to help you begin applying the principles of DESIRED MAN in your everyday life.</p>
              <p>Over these seven days, you&apos;ll be guided through practical daily actions that help you become more deliberate about your attention, impulses, standards, habits and responses.</p>
              <p>The aim is not to act cold or perform indifference. It is to begin developing genuine self-possession: the ability to appreciate a woman without losing yourself, desire her without becoming desperate and remain grounded in your identity whether she validates you or not.</p>
              <p>This isn&apos;t another motivational challenge you&apos;ll read about and forget.</p>
              <p>It&apos;s an opportunity to start putting the ideas into practice.</p>
            </div>

            <div className="ol-offer-stack">
              <article>
                <span>01</span>
                <h3>The DESIRED MAN ebook</h3>
                <p>Gives you the understanding: attraction, arousal, sexual desirability, self-command and the mistakes that keep men paying for attention.</p>
              </article>
              <article>
                <span>02</span>
                <h3>The 7-Day Full of Yourself Challenge</h3>
                <p>Turns the ideas into daily practice so you are not merely reading about change — you are beginning to implement it.</p>
              </article>
              <article>
                <span>03</span>
                <h3>The private DESIRED MAN community</h3>
                <p>Gives you a place to connect with other men going through the same process and reinforce what you are learning.</p>
              </article>
              <article>
                <span>04</span>
                <h3>The 10-Day Put It Into Practice Guarantee</h3>
                <p>Gives you the opportunity to apply the material and request a refund within the stated window if it does not deliver tangible value.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Guarantee</p>
            <h2>MY 10-DAY PUT IT INTO PRACTICE GUARANTEE</h2>
            <div className="ol-letter">
              <p>I don&apos;t want you to buy DESIRED MAN, read it, and simply take my word for everything I&apos;ve shared.</p>
              <p className="ol-strong-line">Read the book. Complete the 7-day challenge. Apply it honestly. If you don&apos;t experience a tangible benefit, message us within 10 days of purchase and request a refund.</p>
              <p>Here are the exact terms:</p>
            </div>
            <ol className="ol-guarantee-steps">
              <li>Get your copy of DESIRED MAN.</li>
              <li>Complete the 7-Day Full of Yourself Challenge and genuinely put the principles into practice.</li>
              <li>If, after completing the challenge, you haven&apos;t experienced any tangible benefit, you have an additional three days to decide whether DESIRED MAN is right for you.</li>
            </ol>
            <div className="ol-letter">
              <p>If you&apos;re not satisfied, contact us within the 10-day period and request a refund.</p>
              <p className="ol-strong-line">You get 10 days to put what you&apos;ve learned into practice and decide whether it delivers value to you.</p>
              <p>Why am I willing to offer this?</p>
              <p>Because I would rather refund a man who genuinely completed the process and found no tangible benefit than have him keep a product he does not consider useful.</p>
              <p className="ol-strong-line">No need to keep a product you genuinely don&apos;t find useful.</p>
            </div>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Questions answered</p>
            <h2>FREQUENTLY ASKED QUESTIONS</h2>
            <div className="ol-faq">
              <details>
                <summary>1. What exactly is DESIRED MAN?</summary>
                <p>DESIRED MAN is a practical guide for Christian men who want to understand male sexual desirability, develop themselves and build relationships where attraction, affection and investment are mutual.</p>
                <p>It explores ideas that go beyond the usual advice about making more money, dressing better or trying harder to impress women.</p>
              </details>
              <details>
                <summary>2. Is this book only for men who are already in relationships?</summary>
                <p>No. Whether you&apos;re single, dating or married, understanding sexual desirability and developing yourself as a man can be valuable.</p>
                <p>You don&apos;t need to be in a relationship to start applying the principles.</p>
              </details>
              <details>
                <summary>3. Do I have to become a bad boy, pimp or manipulative person?</summary>
                <p>Absolutely not.</p>
                <p>DESIRED MAN is not about manipulating women, playing games or pretending to be someone you&apos;re not. The goal is to understand yourself, develop self-mastery and build the capacity for mutually desired relationships without abandoning your Christian convictions.</p>
              </details>
              <details>
                <summary>4. Does this mean I have to stop being generous or treating women well?</summary>
                <p>No.</p>
                <p>There&apos;s nothing wrong with being generous, thoughtful or financially responsible. The point is that these things should be expressions of who you are, not the only things you rely on to gain someone&apos;s romantic or sexual interest.</p>
                <p>You want mutual investment, not a relationship where you&apos;re always trying to earn someone&apos;s attention.</p>
              </details>
              <details>
                <summary>5. What is The Full of Yourself Protocol?</summary>
                <p>It is the practical core of the approach I discovered during my research, and the book explains how it fits into the wider Full of Yourself philosophy.</p>
                <p>I don&apos;t want to give away the discovery here. You&apos;ll understand what it is, why it matters and how to approach it when you read DESIRED MAN.</p>
              </details>
              <details>
                <summary>6. Does DESIRED MAN guarantee that women will become attracted to me or pursue me?</summary>
                <p>No book can guarantee another person&apos;s feelings or behaviour.</p>
                <p>DESIRED MAN is designed to help you understand sexual desirability, develop yourself and approach relationships with greater self-awareness. The goal is to build the foundation for healthier, mutually desired connections.</p>
              </details>
              <details>
                <summary>7. What is the 7-Day Full of Yourself Challenge?</summary>
                <p>It&apos;s a practical seven-day challenge that accompanies the book.</p>
                <p>You&apos;ll receive guided daily activities to help you begin applying the principles, reflect on your progress and develop greater self-mastery.</p>
                <p>You&apos;ll also have access to the DESIRED MAN community, where you can connect with other men going through the process.</p>
                <p>You can begin your challenge when you&apos;re ready. You don&apos;t have to wait for a group start date.</p>
              </details>
              <details>
                <summary>8. What if I buy the book and don&apos;t find it useful?</summary>
                <p>Your purchase is covered by the <strong>10-Day Put It Into Practice Guarantee</strong>.</p>
                <p>Complete the seven-day challenge and genuinely apply the principles. If you haven&apos;t experienced tangible benefits, you have the remaining three days to request a refund within the 10-day period, subject to the guarantee terms.</p>
              </details>
              <details>
                <summary>How will I receive my copy?</summary>
                <p>DESIRED MAN is a digital ebook. Once your payment is confirmed, you&apos;ll receive instructions for accessing your book, the challenge and the private community.</p>
                <p>You can begin immediately after receiving access.</p>
              </details>
            </div>
          </div>
        </section>

        {!expired && (
          <section className="ol-section ol-red-band">
            <div className="ol-wrap ol-letter">
              <p className="ol-kicker ol-kicker-light">New Year deadline</p>
              <h2>THIS NEW YEAR RESOLUTION OFFER ENDS JANUARY 16TH!</h2>
              <p>Right now, you can get your copy of <strong>DESIRED MAN for a one-time payment of ₦10,500.</strong></p>
              <p>But this is a special New Year resolution package, and the 50% discount closes on my birthday, January 16th.</p>
              <p>From <strong>January 17th, 2027</strong>, the price goes up to <strong>₦21,000</strong>.</p>
              <p>That means you have until January 16th to get DESIRED MAN at the New Year resolution price and save <strong>50%</strong>.</p>
              <p>After that, the New Year offer is gone.</p>
              <p>So if you&apos;ve been thinking about understanding your sexual desirability, developing yourself and learning how to build relationships where desire and investment go both ways, this is the time to get started.</p>
              <p className="ol-strong-line">Don&apos;t wait until January 17th to wish you had taken advantage of the New Year resolution price.</p>
            </div>
          </section>
        )}

        <section className="ol-section ol-offer-section" id="offer">
          <div className="ol-wrap">
            <p className="ol-kicker">Price</p>
            <h2>HOW MUCH IS IT WORTH TO YOU TO UNDERSTAND YOUR OWN SEXUAL DESIRABILITY?</h2>
            <div className="ol-letter">
              <p>Think about how much money men spend trying to get a woman&apos;s attention.</p>
              <p>The dates. The outings. The gifts. The clothes. The constant spending. The money spent trying to impress someone and keep her interested.</p>
              <p>And yet, none of these things can guarantee genuine sexual desire.</p>
              <p>Now imagine having a better understanding of what contributes to your sexual desirability and how to develop yourself in that area.</p>
              <p>That&apos;s what DESIRED MAN is designed to help you explore.</p>
              {!expired && <p>The price from January 17th, 2027 will be <strong>₦21,000</strong>.</p>}
              {!expired && <p>But because we&apos;re currently offering it as a New Year resolution package, you can get the complete guide, together with the <strong>7-Day Full of Yourself Challenge</strong>, for just:</p>}
              {expired && <p>The New Year resolution offer has ended, but you can still get the complete guide, together with the <strong>7-Day Full of Yourself Challenge</strong>, for:</p>}
            </div>

            <div className="ol-price-card">
              {!expired && <s>{REGULAR_PRICE}</s>}
              <strong>{currentPrice}</strong>
              {!expired && <span>Save {SAVINGS}</span>}
              {expired && <span>New Year offer ended January 16th, 2027</span>}
            </div>

            <p className="ol-letter-p ol-center"><strong>One-time payment.</strong> Instant access. No subscription.</p>

            <div className="ol-letter">
              {!expired && <p>That&apos;s a saving of <strong>50%</strong>.</p>}
              {!expired && <p>And remember, this New Year resolution price is only available until January 16th, 2027.</p>}
              {!expired && <p>From January 17th, the price becomes ₦21,000.</p>}
              <p>You also get my <strong>10-Day Put It Into Practice Guarantee</strong>, so you have the opportunity to apply what you&apos;ve learned and request a refund if you meet the stated conditions and aren&apos;t satisfied.</p>
              {!expired && <p className="ol-strong-line">You can spend ₦10,500 today to start understanding something that could change how you approach your sexual desirability.</p>}
              {expired && <p className="ol-strong-line">You can invest ₦21,000 today to start understanding something that could change how you approach your sexual desirability.</p>}
              <p>The decision is yours.</p>
            </div>

            <div className="ol-inline-cta">
              <Cta trackingLabel="PriceCTA" />
            </div>
          </div>
        </section>

        <section className="ol-section ol-white">
          <div className="ol-wrap">
            <p className="ol-kicker">Ordering instructions</p>
            <h2>HOW TO GET YOUR COPY OF DESIRED MAN</h2>
            <p className="ol-letter-p">Getting your copy is simple.</p>

            <div className="ol-order-steps">
              <article>
                <h3>STEP 1: CLICK THE BUTTON BELOW</h3>
                <p>Click the <strong>GET DESIRED MAN NOW</strong> button to proceed to our secure checkout page.</p>
              </article>
              <article>
                <h3>STEP 2: COMPLETE YOUR PAYMENT</h3>
                <p>Follow the instructions on the checkout page to make your payment of {currentPrice}.</p>
              </article>
              <article>
                <h3>STEP 3: RECEIVE YOUR COPY</h3>
                <p>Once your payment is confirmed, you&apos;ll receive access to your DESIRED MAN ebook and the 7-Day Full of Yourself Challenge.</p>
              </article>
            </div>

            <div className="ol-letter">
              <p>You can access your materials digitally and begin immediately.</p>
              <p>Remember, your purchase is also covered by the <strong>10-Day Put It Into Practice Guarantee</strong>, subject to its stated conditions.</p>
            </div>

            <div className="ol-inline-cta">
              <Cta trackingLabel="OrderStepsCTA" />
            </div>
          </div>
        </section>

        <section className="ol-section ol-final">
          <div className="ol-wrap ol-letter">
            <p className="ol-kicker ol-kicker-light">Closing</p>
            <h2>YOU DON&apos;T HAVE TO KEEP GUESSING.</h2>
            <p>You already know what happens when you keep trying to buy desire with effort, money and availability.</p>
            <p>You keep giving more. You keep proving more. You keep hoping that one day your investment will finally translate into the kind of desire you&apos;ve been looking for.</p>
            <p>Or you can take a different approach.</p>
            <p className="ol-strong-line">The question is whether you are ready to understand the part of yourself you have never been taught to develop.</p>
            <p>You can start understanding what contributes to your sexual desirability, develop yourself in ways you may never have considered and learn to pursue relationships where desire, affection and investment are mutual.</p>
            <p>You don&apos;t have to become a pimp.</p>
            <p>You don&apos;t have to pretend to be a bad boy.</p>
            <p>You don&apos;t have to abandon your Christian values.</p>
            <p>And you certainly don&apos;t have to spend your life trying to prove that you&apos;re worthy of being desired.</p>
            <p className="ol-strong-line">You can be a responsible Christian man and still want to be a man a woman genuinely desires.</p>
            <p>That&apos;s what DESIRED MAN is about.</p>
            <p>For just <strong>{currentPrice}</strong>, you get the practical guide, the 7-Day Full of Yourself Challenge and the protection of the 10-Day Put It Into Practice Guarantee.</p>
            {!expired && <p>But remember, this New Year resolution offer ends on <strong>January 16th, 2027</strong>.</p>}
            {!expired && <p>On January 17th, the price becomes ₦21,000.</p>}
            <p>Don&apos;t keep postponing something you&apos;ve been meaning to understand.</p>
            <div className="ol-inline-cta">
              <Cta trackingLabel="ClosingCTA" />
            </div>
          </div>
        </section>

        <section className="ol-section ol-white ol-ps-section">
          <div className="ol-wrap ol-letter">
            {!expired && <p><strong>P.S.</strong> Remember, DESIRED MAN is currently available for just <strong>₦10,500</strong>. From January 17th, 2027, the price increases to ₦21,000. Get your copy before the New Year resolution offer expires on January 16th and save 50%.</p>}
            {expired && <p><strong>P.S.</strong> The New Year resolution offer has ended, but you can still get DESIRED MAN today together with the 7-Day Full of Yourself Challenge.</p>}
            <p><strong>P.P.S.</strong> Still unsure? You&apos;re covered by my <strong>10-Day Put It Into Practice Guarantee</strong>. Complete the 7-Day Full of Yourself Challenge, genuinely apply the principles and, if you don&apos;t experience tangible benefits, you have until the end of the 10-day period to request a refund under the guarantee terms.</p>
            <p><strong>Click here to get DESIRED MAN for {currentPrice}{!expired && ' before the New Year offer expires'}.</strong></p>
            <div className="ol-inline-cta">
              <Cta trackingLabel="PostscriptCTA" />
            </div>
            <p className="ol-smallprint">Need help? <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp</a>.</p>
          </div>
        </section>
      </main>

      <footer className="ol-footer">
        <strong>DESIRED MAN</strong>
        <p>Private teaching for men who want wisdom, leverage and wholeness.</p>
        <p>desiredman.com.ng · © 2026 Desired Man. All rights reserved.</p>
      </footer>

      {showSticky && (
        <div className="ol-stickybar">
          <div className="ol-sticky-price">
            <strong>{currentPrice}</strong>
            {!expired && <s>{REGULAR_PRICE}</s>}
            {!expired && <span>Save {SAVINGS}</span>}
            <small>DESIRED MAN{!expired && ` · ends in ${countdownText}`}</small>
          </div>
          <Cta label="GET DESIRED MAN" className="ol-sticky-btn" trackingLabel="StickyCTA" />
        </div>
      )}

      <a
        href={WHATSAPP_URL}
        className="ol-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={trackWhatsApp}
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M16 2.7C8.7 2.7 2.8 8.6 2.8 15.9c0 2.3.6 4.6 1.8 6.6L2.7 29.3l7-1.8c1.9 1 4 1.6 6.3 1.6 7.3 0 13.2-5.9 13.2-13.2S23.3 2.7 16 2.7zm0 24c-2 0-4-.5-5.7-1.5l-.4-.2-4.2 1.1 1.1-4.1-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.9C4.8 9.9 9.8 4.9 16 4.9s11 5 11 11-4.9 12.1-11 12.1zm6.1-8.3c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.7.2s-.8 1.1-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.6-.5-.5-.7-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.7-.4z"/>
        </svg>
      </a>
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
