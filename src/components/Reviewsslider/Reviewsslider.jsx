import { useState, useEffect, useRef, useCallback } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .rv-root {
    --gold:       #F5C842;
    --gold-light: #FAE07A;
    --gold-pale:  #FFF8DC;
    --gold-dim:   #C9A227;
    --gold-glow:  rgba(245,200,66,0.18);
    --dark:       #17120A;
    --dark2:      #211A0B;
    --dark3:      #2C2210;
    --ink:        #3D3213;
    --muted:      #8A7535;
    --white:      #FFFEF5;
    --border:     rgba(245,200,66,0.18);
    font-family: 'Outfit', sans-serif;
    background: var(--dark);
    padding: 72px 20px 80px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
  }

  /* ── Background atmosphere ── */
  .rv-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      radial-gradient(ellipse 70% 60% at 50% 0%,   rgba(245,200,66,0.07) 0%, transparent 65%),
      radial-gradient(ellipse 50% 40% at 10% 80%,  rgba(245,200,66,0.05) 0%, transparent 55%),
      radial-gradient(ellipse 40% 50% at 90% 60%,  rgba(201,162,39,0.05) 0%, transparent 55%);
    pointer-events: none;
    z-index: 0;
  }

  /* Floating orbs */
  .rv-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(60px);
    pointer-events: none;
    z-index: 0;
    animation: orbFloat 8s ease-in-out infinite;
  }
  .rv-orb1 { width: 300px; height: 300px; top: -80px; left: -80px; background: rgba(245,200,66,0.06); animation-delay: 0s; }
  .rv-orb2 { width: 200px; height: 200px; bottom: 60px; right: -40px; background: rgba(245,200,66,0.05); animation-delay: -4s; }

  @keyframes orbFloat {
    0%, 100% { transform: translateY(0) scale(1); }
    50%       { transform: translateY(-30px) scale(1.06); }
  }

  /* ── Section header ── */
  .rv-section {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1100px;
  }

  .rv-header {
    text-align: center;
    margin-bottom: 56px;
    animation: fadeUp 0.7s ease both;
  }

  .rv-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(245,200,66,0.08);
    border: 1px solid rgba(245,200,66,0.22);
    border-radius: 100px;
    padding: 5px 16px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--gold-light);
    margin-bottom: 20px;
  }

  .rv-eyebrow-star { color: var(--gold); font-size: 13px; }

  .rv-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(30px, 4.5vw, 52px);
    font-weight: 700;
    color: var(--white);
    line-height: 1.12;
    margin-bottom: 14px;
  }

  .rv-title em {
    font-style: italic;
    color: var(--gold);
  }

  .rv-subtitle {
    font-size: 15px;
    color: var(--muted);
    line-height: 1.7;
    max-width: 460px;
    margin: 0 auto;
  }

  /* ── Overall rating bar ── */
  .rv-rating-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 28px;
    margin-bottom: 52px;
    flex-wrap: wrap;
    animation: fadeUp 0.7s 0.1s ease both;
  }

  .rv-avg {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .rv-avg-num {
    font-family: 'Playfair Display', serif;
    font-size: 52px;
    font-weight: 700;
    color: var(--gold);
    line-height: 1;
  }

  .rv-avg-stars {
    display: flex;
    gap: 3px;
    margin: 6px 0 4px;
  }

  .rv-avg-star { font-size: 16px; color: var(--gold); }
  .rv-avg-count { font-size: 12px; color: var(--muted); }

  .rv-divider-v {
    width: 1px;
    height: 52px;
    background: var(--border);
  }

  .rv-breakdown {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .rv-bar-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: var(--muted);
  }

  .rv-bar-track {
    width: 100px;
    height: 5px;
    background: rgba(245,200,66,0.1);
    border-radius: 10px;
    overflow: hidden;
  }

  .rv-bar-fill {
    height: 100%;
    border-radius: 10px;
    background: linear-gradient(90deg, var(--gold-dim), var(--gold));
    transition: width 1s cubic-bezier(0.22,1,0.36,1);
  }

  /* ── Slider wrapper ── */
  .rv-slider-wrap {
    position: relative;
    width: 100%;
    animation: fadeUp 0.7s 0.2s ease both;
  }

  .rv-track-outer {
    overflow: hidden;
    border-radius: 20px;
  }

  .rv-track {
    display: flex;
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: transform;
  }

  /* ── Review card ── */
  .rv-card {
    flex: 0 0 100%;
    padding: 0 8px;
  }

  .rv-card-inner {
    background: linear-gradient(145deg, var(--dark2), var(--dark3));
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 40px 44px;
    position: relative;
    overflow: hidden;
    transition: box-shadow 0.3s ease;
  }

  .rv-card-inner::before {
    content: '';
    position: absolute;
    top: 0; left: 40px; right: 40px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity: 0.5;
  }

  .rv-card-inner::after {
    content: '"';
    position: absolute;
    top: -10px; right: 32px;
    font-family: 'Playfair Display', serif;
    font-size: 140px;
    color: rgba(245,200,66,0.05);
    line-height: 1;
    pointer-events: none;
    user-select: none;
  }

  .rv-card-top {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 24px;
  }

  .rv-avatar-wrap {
    position: relative;
    flex-shrink: 0;
  }

  .rv-avatar {
    width: 64px; height: 64px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid rgba(245,200,66,0.3);
    box-shadow: 0 0 0 4px rgba(245,200,66,0.06), 0 8px 24px rgba(0,0,0,0.4);
    display: block;
  }

  .rv-avatar-fallback {
    width: 64px; height: 64px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--gold-dim), var(--ink));
    border: 2px solid rgba(245,200,66,0.3);
    box-shadow: 0 0 0 4px rgba(245,200,66,0.06);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--gold-pale);
  }

  .rv-verified {
    position: absolute;
    bottom: 0; right: 0;
    width: 20px; height: 20px;
    background: var(--gold);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  }

  .rv-meta { flex: 1; }

  .rv-name {
    font-family: 'Playfair Display', serif;
    font-size: 19px;
    font-weight: 600;
    color: var(--white);
    margin-bottom: 3px;
  }

  .rv-guide-tag {
    font-size: 11px;
    color: var(--gold);
    font-weight: 500;
    letter-spacing: 0.03em;
    margin-bottom: 5px;
  }

  .rv-info {
    font-size: 11.5px;
    color: var(--muted);
  }

  .rv-stars {
    display: flex;
    gap: 3px;
    margin-left: auto;
    align-self: flex-start;
    margin-top: 4px;
  }

  .rv-star { font-size: 17px; color: var(--gold); filter: drop-shadow(0 1px 4px rgba(245,200,66,0.5)); }
  .rv-star.half { filter: none; opacity: 0.4; }

  .rv-text {
    font-size: 15.5px;
    line-height: 1.78;
    color: rgba(255,254,245,0.82);
    font-weight: 300;
    margin-bottom: 28px;
    position: relative;
    z-index: 1;
  }

  .rv-card-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 20px;
    border-top: 1px solid rgba(245,200,66,0.1);
  }

  .rv-platform {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: var(--muted);
    font-weight: 500;
  }

  .rv-g-icon {
    width: 20px; height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4285F4 0%, #34A853 40%, #FBBC05 70%, #EA4335 100%);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    font-weight: 700;
    color: white;
    font-family: 'Outfit', sans-serif;
  }

  .rv-time {
    font-size: 11.5px;
    color: var(--muted);
    font-weight: 300;
  }

  /* ── Multi-visible layout (desktop shows 3) ── */
  @media (min-width: 900px) {
    .rv-card { flex: 0 0 33.333%; }
  }

  @media (min-width: 600px) and (max-width: 899px) {
    .rv-card { flex: 0 0 50%; }
    .rv-card-inner { padding: 32px 32px; }
  }

  @media (max-width: 599px) {
    .rv-card-inner { padding: 28px 24px; }
    .rv-card-inner::after { font-size: 100px; right: 16px; }
  }

  /* ── Navigation ── */
  .rv-nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 40px;
  }

  .rv-nav-btn {
    width: 48px; height: 48px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: rgba(245,200,66,0.05);
    color: var(--gold);
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.22s ease;
    flex-shrink: 0;
  }

  .rv-nav-btn:hover {
    background: rgba(245,200,66,0.14);
    border-color: rgba(245,200,66,0.45);
    box-shadow: 0 6px 20px rgba(245,200,66,0.15);
    transform: scale(1.08);
  }

  .rv-nav-btn:disabled {
    opacity: 0.25;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  /* Dots */
  .rv-dots {
    display: flex;
    gap: 7px;
    align-items: center;
  }

  .rv-dot {
    border: none;
    cursor: pointer;
    border-radius: 100px;
    transition: all 0.3s ease;
    background: rgba(245,200,66,0.2);
  }

  .rv-dot.active {
    background: var(--gold);
    box-shadow: 0 0 10px rgba(245,200,66,0.4);
  }

  /* Auto-play progress */
  .rv-progress {
    width: 100%;
    max-width: 320px;
    height: 2px;
    background: rgba(245,200,66,0.1);
    border-radius: 10px;
    margin: 20px auto 0;
    overflow: hidden;
  }

  .rv-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold-dim), var(--gold));
    border-radius: 10px;
    transition: width 0.1s linear;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Swipe hint on mobile */
  @media (max-width: 599px) {
    .rv-nav { gap: 10px; }
    .rv-nav-btn { width: 42px; height: 42px; font-size: 15px; }
  }
`;

const REVIEWS = [
  {
    name: "Rahul Singh",
    initials: "RS",
    tag: "Local Guide · 14 reviews · 13 photos",
    time: "4 years ago",
    stars: 5,
    text: "Good Service and a great Initiative towards an Era which is Been Dominated By Technology 💻👨‍💻 Really impressed with the team's dedication and professionalism.",
    img: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Nilesh Kulariya",
    initials: "NK",
    tag: "10 reviews",
    time: "4 years ago",
    stars: 5,
    text: "Had a great experience with Vitorscape Technologies ❤️ Got My Work done before delivery time 😊👍 Highly recommend to anyone looking for reliable tech solutions!",
    img: "https://i.pravatar.cc/150?img=15",
  },
  {
    name: "Gourang Chaturvedi",
    initials: "GC",
    tag: "3 reviews",
    time: "4 years ago",
    stars: 5,
    text: "They really know their work. I recommend them to you guys, listen me on this — you will not regret it. Professional, fast, and truly passionate about what they do.",
    img: "https://i.pravatar.cc/150?img=57",
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    tag: "22 reviews · 8 photos",
    time: "3 years ago",
    stars: 5,
    text: "Absolutely fantastic team! They delivered a stunning website for our startup within the deadline. Communication was smooth and the quality exceeded our expectations. Will hire again! 🙌",
    img: "https://i.pravatar.cc/150?img=49",
  },
  {
    name: "Arjun Mehta",
    initials: "AM",
    tag: "Local Guide · 31 reviews",
    time: "3 years ago",
    stars: 5,
    text: "One of the most professional development agencies I've worked with. They understood our vision perfectly and executed it brilliantly. Our app downloads tripled after the revamp. 🚀",
    img: "https://i.pravatar.cc/150?img=13",
  },
  {
    name: "Sneha Iyer",
    initials: "SI",
    tag: "7 reviews · 2 photos",
    time: "2 years ago",
    stars: 5,
    text: "Vitorscape turned our idea into a reality with zero fuss. The UI/UX they designed is clean, modern, and our clients love it! A trustworthy team you can count on. 💯",
    img: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Rohan Kapoor",
    initials: "RK",
    tag: "18 reviews",
    time: "2 years ago",
    stars: 5,
    text: "Incredible experience from start to finish. They proactively suggested improvements we hadn't thought of and delivered a product that was even better than what we imagined. 🌟",
    img: "https://i.pravatar.cc/150?img=17",
  },
  {
    name: "Divya Nair",
    initials: "DN",
    tag: "Local Guide · 45 reviews · 20 photos",
    time: "1 year ago",
    stars: 5,
    text: "Super responsive team! Had a couple of revision requests and they handled everything swiftly without complaints. This is how client service should be everywhere. Highly recommended! ❤️",
    img: "https://i.pravatar.cc/150?img=44",
  },
];

const BREAKDOWN = [
  { stars: 5, pct: 88 },
  { stars: 4, pct: 8 },
  { stars: 3, pct: 3 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 0 },
];

function Stars({ count = 5 }) {
  return (
    <div className="rv-stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`rv-star${i > count ? " half" : ""}`}>★</span>
      ))}
    </div>
  );
}

function Avatar({ img, initials }) {
  const [err, setErr] = useState(false);
  if (err || !img) {
    return <div className="rv-avatar-fallback">{initials}</div>;
  }
  return <img className="rv-avatar" src={img} alt={initials} onError={() => setErr(true)} />;
}

export default function ReviewsSlider() {
  const VISIBLE = typeof window !== "undefined" && window.innerWidth >= 900
    ? 3 : typeof window !== "undefined" && window.innerWidth >= 600 ? 2 : 1;

  const getVisible = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 900) return 3;
    if (window.innerWidth >= 600) return 2;
    return 1;
  };

  const [vis, setVis] = useState(getVisible);
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const startRef = useRef(null);
  const INTERVAL = 4000;

  const maxIdx = Math.max(0, REVIEWS.length - vis);

  const goTo = useCallback((n) => {
    setIdx(Math.max(0, Math.min(n, maxIdx)));
    setProgress(0);
    startRef.current = performance.now();
  }, [maxIdx]);

  const next = useCallback(() => goTo(idx >= maxIdx ? 0 : idx + 1), [idx, maxIdx, goTo]);
  const prev = useCallback(() => goTo(idx <= 0 ? maxIdx : idx - 1), [idx, maxIdx, goTo]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const tick = () => {
      const now = performance.now();
      const elapsed = now - (startRef.current || now);
      const pct = Math.min((elapsed / INTERVAL) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        next();
      } else {
        progressRef.current = requestAnimationFrame(tick);
      }
    };
    startRef.current = performance.now();
    progressRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressRef.current);
  }, [paused, idx, next]);

  // Resize
  useEffect(() => {
    const onResize = () => { setVis(getVisible()); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Touch/swipe
  const touchStart = useRef(null);
  const onTouchStart = e => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = e => {
    if (touchStart.current === null) return;
    const dx = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) dx > 0 ? next() : prev();
    touchStart.current = null;
  };

  const translateX = -(idx * (100 / vis));

  return (
    <>
      <style>{CSS}</style>
      <div className="rv-root">
        <div className="rv-orb rv-orb1" />
        <div className="rv-orb rv-orb2" />

        <div className="rv-section">
          {/* Header */}
          <div className="rv-header">
            <div className="rv-eyebrow">
              <span className="rv-eyebrow-star">★</span>
              Client Testimonials
              <span className="rv-eyebrow-star">★</span>
            </div>
            <h2 className="rv-title">
              What our clients<br />
              <em>say about us</em>
            </h2>
            <p className="rv-subtitle">
              Real stories from real businesses we've helped grow with technology and passion.
            </p>
          </div>

          {/* Rating Bar */}
          <div className="rv-rating-bar">
            <div className="rv-avg">
              <div className="rv-avg-num">4.9</div>
              <div className="rv-avg-stars">
                {[1,2,3,4,5].map(i => <span key={i} className="rv-avg-star">★</span>)}
              </div>
              <div className="rv-avg-count">Based on {REVIEWS.length}+ reviews</div>
            </div>

            <div className="rv-divider-v" />

            <div className="rv-breakdown">
              {BREAKDOWN.map(b => (
                <div className="rv-bar-row" key={b.stars}>
                  <span>{b.stars}★</span>
                  <div className="rv-bar-track">
                    <div className="rv-bar-fill" style={{ width: `${b.pct}%` }} />
                  </div>
                  <span>{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Slider */}
          <div
            className="rv-slider-wrap"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="rv-track-outer">
              <div
                className="rv-track"
                style={{ transform: `translateX(${translateX}%)` }}
              >
                {REVIEWS.map((r, i) => (
                  <div className="rv-card" key={i}>
                    <div className="rv-card-inner">
                      <div className="rv-card-top">
                        <div className="rv-avatar-wrap">
                          <Avatar img={r.img} initials={r.initials} />
                          <div className="rv-verified">✓</div>
                        </div>
                        <div className="rv-meta">
                          <div className="rv-name">{r.name}</div>
                          {r.tag.includes("Local Guide") && (
                            <div className="rv-guide-tag">📍 {r.tag.split("·")[0].trim()}</div>
                          )}
                          <div className="rv-info">
                            {r.tag.includes("Local Guide")
                              ? r.tag.split("·").slice(1).join("·").trim()
                              : r.tag}
                          </div>
                        </div>
                        <Stars count={r.stars} />
                      </div>

                      <p className="rv-text">{r.text}</p>

                      <div className="rv-card-bottom">
                        <div className="rv-platform">
                          <div className="rv-g-icon">G</div>
                          Google Review
                        </div>
                        <span className="rv-time">{r.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nav */}
            <div className="rv-nav">
              <button className="rv-nav-btn" onClick={prev} aria-label="Previous">←</button>

              <div className="rv-dots">
                {Array.from({ length: maxIdx + 1 }).map((_, i) => (
                  <button
                    key={i}
                    className={`rv-dot${i === idx ? " active" : ""}`}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    style={{
                      width: i === idx ? 24 : 8,
                      height: 8,
                    }}
                  />
                ))}
              </div>

              <button className="rv-nav-btn" onClick={next} aria-label="Next">→</button>
            </div>

            {/* Progress bar */}
            <div className="rv-progress">
              <div className="rv-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}