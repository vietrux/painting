import Link from 'next/link';
import { getAllPaintings, getFeatured } from '@/lib/paintings';

export default async function HomePage() {
  const paintings = await getAllPaintings();
  const featured = await getFeatured();

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Featured painting={featured} />
      <Gallery paintings={paintings} />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

function Nav() {
  return (
    <nav>
      <Link href="/" className="logo">
        <svg viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 20 Q 12 8 16 16 T 24 14" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="11" r="2" fill="currentColor" />
        </svg>
        Le Viet Trung
      </Link>
      <div className="nav-links">
        <a href="#works">Works</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a href="#">Shop</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-meta">
        <span>◉ Studio · 34HAIDUONG</span>
        <span>Index ’22 — ’26</span>
      </div>

      <h1 className="hero-title">
        Painting<br />
        <span className="small">— a kind of —</span><span className="it">slow</span><br />
        <span className="it">looking</span>.
      </h1>

      <div className="hero-sub">
        <p>A practice of color, weather, and the quiet hours between morning and noon — translated through brush, pixel and patience.</p>
        <div />
        <p className="right">
          Selected works<br />
          Oil · Gouache · Digital<br />
          <span style={{ color: 'var(--coral)' }}>●</span> Currently open for commissions
        </p>
      </div>

      <svg className="deco deco-1" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="blobGrad" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#ff8a6f" />
            <stop offset="100%" stopColor="#ff5a3c" />
          </radialGradient>
        </defs>
        <path d="M 100 20 Q 170 30 175 100 T 100 180 Q 30 175 25 100 T 100 20 Z" fill="url(#blobGrad)">
          <animate attributeName="d" dur="8s" repeatCount="indefinite"
            values="M 100 20 Q 170 30 175 100 T 100 180 Q 30 175 25 100 T 100 20 Z;
                    M 95 25 Q 175 40 170 110 T 105 175 Q 25 170 30 95 T 95 25 Z;
                    M 100 20 Q 170 30 175 100 T 100 180 Q 30 175 25 100 T 100 20 Z" />
        </path>
        <circle cx="80" cy="85" r="10" fill="#1c1410" />
        <path d="M 60 130 Q 100 115 140 130" stroke="#1c1410" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>

      <svg className="deco deco-2" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#2945e8" strokeWidth="2" fill="none" strokeLinecap="round">
          <line x1="60" y1="10" x2="60" y2="30" />
          <line x1="60" y1="90" x2="60" y2="110" />
          <line x1="10" y1="60" x2="30" y2="60" />
          <line x1="90" y1="60" x2="110" y2="60" />
          <line x1="25" y1="25" x2="40" y2="40" />
          <line x1="80" y1="80" x2="95" y2="95" />
          <line x1="95" y1="25" x2="80" y2="40" />
          <line x1="40" y1="80" x2="25" y2="95" />
        </g>
        <circle cx="60" cy="60" r="14" fill="#f0b429" />
      </svg>

      <svg className="deco deco-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M 50 10 L 60 40 L 90 50 L 60 60 L 50 90 L 40 60 L 10 50 L 40 40 Z" fill="#6b8e5a" />
      </svg>

      <svg className="deco deco-4" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="22" fill="none" stroke="#5e2a5e" strokeWidth="2" strokeDasharray="4 6" />
        <circle cx="30" cy="30" r="8" fill="#ffb1bd" />
      </svg>
    </section>
  );
}

function Marquee() {
  const Item = () => (
    <span>
      Selected Works ’26
      <svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#f5efe4" strokeWidth="1.5" /><path d="M10 16 L14 20 L22 12" stroke="#f5efe4" strokeWidth="1.5" fill="none" /></svg>
      Oil & Gouache
      <svg viewBox="0 0 32 32"><path d="M16 4 Q 24 12 16 28 Q 8 12 16 4 Z" fill="#ff5a3c" /></svg>
      Digital Studies
      <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="#f0b429" /></svg>
      Commissions Open
      <svg viewBox="0 0 32 32" fill="none"><path d="M4 16 Q 12 4 16 16 T 28 16" stroke="#f5efe4" strokeWidth="2" strokeLinecap="round" /></svg>
    </span>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Item />
        <Item />
      </div>
    </div>
  );
}

function Featured({ painting }) {
  if (!painting) return null;
  const metaLine = [painting.year, painting.medium, painting.size, painting.status]
    .filter(Boolean);
  return (
    <section className="featured">
      <div className="reveal">
        <div className="featured-label">Featured · 01</div>
        <h2>{painting.name ?? 'Untitled'}</h2>
        {painting.description && <p>{painting.description}</p>}
        <dl className="featured-meta">
          {painting.year && (<><dt>Year</dt><dd>{painting.year}</dd></>)}
          {painting.medium && (<><dt>Medium</dt><dd>{painting.medium}</dd></>)}
          {painting.size && (<><dt>Size</dt><dd>{painting.size}</dd></>)}
          {painting.status && (<><dt>Status</dt><dd>{painting.status}</dd></>)}
        </dl>
      </div>

      <Link href={`/works/${painting.id}`} className="featured-image reveal">
        <img
          src={painting.image}
          alt={painting.name ?? painting.id}
          width={painting.width}
          height={painting.height}
        />
      </Link>
    </section>
  );
}

function Gallery({ paintings }) {
  return (
    <section className="gallery-section" id="works">
      <div className="gallery-header reveal">
        <h2>Selected <em>Works</em></h2>
        <span className="count">
          {String(paintings.length).padStart(2, '0')} / {String(paintings.length).padStart(2, '0')} ◆ Catalogue
        </span>
      </div>

      <div className="gallery">
        {paintings.length === 0 && (
          <div className="gallery-empty">No paintings yet — drop folders into <code>public/paintings/</code>.</div>
        )}
        {paintings.map((p, i) => (
          <article key={p.id} className="work reveal">
            <Link href={`/works/${p.id}`}>
              <div className="work-frame">
                <img
                  src={p.image}
                  alt={p.name ?? p.id}
                  width={p.width}
                  height={p.height}
                />
              </div>
              <div className="work-info">
                <div>
                  <h3>{p.name ?? 'Untitled'}</h3>
                  <div className="meta">
                    {[p.year, p.medium, p.size].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <span className="num">№ {String(i + 1).padStart(2, '0')}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="reveal">
          <div className="about-label">— About the artist</div>
          <h2>Painting<br />as a way of <em>noticing</em>.</h2>
        </div>
        <div className="reveal">
          <p>Le Viet Trung (b. 2004) is a painter working between oil, gouache, and digital media from a small studio in 34HAIDUONG, Vietnam. His work began as weekly observational studies of the harbor sky and has slowly opened into something more interior — color as a kind of weather, surface as a kind of memory.</p>
          <p>His recent series <em style={{ fontFamily: "'Instrument Serif', serif", color: 'var(--mustard)' }}>Pomegranate Hour</em> was shown at Studio Hanoi in early 2026 and is currently traveling to private collections in Singapore and Tokyo. Selected commissions and originals are available directly through the studio.</p>
          <div className="about-stats">
            <div className="stat"><span className="num">120+</span><span className="label">Works in oil</span></div>
            <div className="stat"><span className="num">04</span><span className="label">Solo shows</span></div>
            <div className="stat"><span className="num">11</span><span className="label">Group exhibitions</span></div>
          </div>
        </div>
      </div>

      <svg className="about-deco" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
        <g style={{ transformOrigin: '160px 160px', animation: 'spin 40s linear infinite' }}>
          <circle cx="160" cy="160" r="140" fill="none" stroke="#f0b429" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="160" cy="160" r="100" fill="none" stroke="#ff5a3c" strokeWidth="1" strokeDasharray="2 8" />
        </g>
        <circle cx="160" cy="160" r="60" fill="#ff5a3c" />
        <circle cx="160" cy="160" r="35" fill="#f0b429" />
        <circle cx="160" cy="160" r="14" fill="#f5efe4" />
        <defs>
          <path id="circlePath" d="M 160 30 A 130 130 0 1 1 159.99 30" />
        </defs>
        <text fill="#f5efe4" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="3">
          <textPath href="#circlePath">STUDIO · LE VIET TRUNG · 2026 · STUDIO · LE VIET TRUNG · 2026 · </textPath>
        </text>
      </svg>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-eyebrow reveal">— Get in touch</div>
      <h2 className="reveal">Let’s make<br />something <em>slow</em>.</h2>
      <a href="mailto:leviettrung@proton.me" className="contact-email reveal">
        leviettrung@proton.me
        <svg viewBox="0 0 28 28" fill="none">
          <path d="M6 22 L22 6 M10 6 H22 V18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      <svg style={{ position: 'absolute', bottom: 0, left: '5%', width: 120, opacity: 0.7 }} viewBox="0 0 120 120">
        <path d="M 60 20 Q 90 30 95 60 T 60 100 Q 30 95 25 60 T 60 20 Z" fill="#ff5a3c">
          <animate attributeName="d" dur="6s" repeatCount="indefinite"
            values="M 60 20 Q 90 30 95 60 T 60 100 Q 30 95 25 60 T 60 20 Z;
                    M 55 25 Q 95 35 90 65 T 65 95 Q 25 90 30 55 T 55 25 Z;
                    M 60 20 Q 90 30 95 60 T 60 100 Q 30 95 25 60 T 60 20 Z" />
        </path>
      </svg>
      <svg style={{ position: 'absolute', top: '15%', right: '8%', width: 80 }} viewBox="0 0 100 100">
        <g stroke="#2945e8" strokeWidth="2" fill="none" strokeLinecap="round" style={{ transformOrigin: '50px 50px', animation: 'spin 18s linear infinite' }}>
          <line x1="50" y1="10" x2="50" y2="22" />
          <line x1="50" y1="78" x2="50" y2="90" />
          <line x1="10" y1="50" x2="22" y2="50" />
          <line x1="78" y1="50" x2="90" y2="50" />
        </g>
      </svg>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div>© Le Viet Trung Studio · 2026</div>
      <div>34HAIDUONG · Vietnam</div>
    </footer>
  );
}
