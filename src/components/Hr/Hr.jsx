import { useEffect, useRef, useState } from "react";
import hr1 from '../../assets/Dummy/hr1.webp'
import hr2 from '../../assets/Dummy/hr2.webp'
import hr3 from '../../assets/Dummy/hr3.svg'
import hr4 from '../../assets/Dummy/hr4.svg'
import hr5 from '../../assets/Dummy/hr5.svg'
import hr from '../../assets/Dummy/hr.jpg'

const features = [
  {
    img: hr1,   // ← replace with your path
    title: "Scalable and Agile Architecture",
  },
  {
    img: hr2,        // ← replace with your path
    title: "Enterprise-grade Security",
  },
  {
    img: hr3,          // ← replace with your path
    title: "Mobile-first Employee Experience",
  },
  {
    img:hr4,  // ← replace with your path
    title: "Proven Implementation Methodology",
  },
  {
    img: hr5,              // ← replace with your path
    title: "AI and ML led Innovations",
  },
];

export default function Hr() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

        :root {
          --y-primary:  #F5C518;
          --y-light:    #FEF08A;
          --y-deep:     #D97706;
          --y-pale:     #FFFBEB;
          --black:      #111111;
          --dark:       #1C1917;
          --muted:      #78716C;
          --white:      #FFFFFF;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hr-root {
          font-family: 'DM Sans', sans-serif;
          background: var(--y-pale);
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        /* ── ambient glow blobs ── */
        .blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .blob-1 {
          width: 500px; height: 500px;
          top: -120px; right: -120px;
          background: radial-gradient(circle, rgba(245,197,24,.18) 0%, transparent 68%);
        }
        .blob-2 {
          width: 360px; height: 360px;
          bottom: 60px; left: -100px;
          background: radial-gradient(circle, rgba(217,119,6,.12) 0%, transparent 68%);
        }

        /* ────────────────────────
           HERO
        ──────────────────────── */
        .hero {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 5rem 2rem 4rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            padding: 3rem 1.25rem 3rem;
          }
        }

        /* ── left: image ── */
        .img-col {
          opacity: 0;
          transform: translateX(-28px);
          transition: opacity .7s ease .1s, transform .7s ease .1s;
        }
        .img-col.show { opacity: 1; transform: none; }

        .img-frame {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 4/3;
          background: #e8d48b;
          box-shadow:
            0 32px 80px rgba(217,119,6,.22),
            0 8px 24px rgba(0,0,0,.09);
        }

        /* decorative corner square */
        .img-frame::after {
          content: '';
          position: absolute;
          bottom: -14px; right: -14px;
          width: 76px; height: 76px;
          background: var(--y-primary);
          border-radius: 12px;
          z-index: -1;
        }

        .img-frame img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }

        /* floating keyword pills */
        .img-tags {
          position: absolute;
          top: 16px; right: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-end;
        }
        .img-tag {
          background: rgba(255,255,255,.15);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,.25);
          color: #fff;
          font-size: .68rem;
          font-weight: 500;
          padding: 4px 10px;
          border-radius: 100px;
          white-space: nowrap;
          letter-spacing: .03em;
        }

        /* name strip */
        .img-strip {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(17,17,17,.82) 0%, transparent 100%);
          padding: 2.5rem 1.25rem 1.25rem;
        }
        .img-name {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--y-primary);
          letter-spacing: .04em;
        }
        .img-role {
          font-size: .75rem;
          font-weight: 300;
          color: rgba(255,255,255,.7);
          margin-top: 3px;
        }

        /* ── right: text ── */
        .text-col {
          opacity: 0;
          transform: translateX(28px);
          transition: opacity .7s ease .2s, transform .7s ease .2s;
        }
        .text-col.show { opacity: 1; transform: none; }

        .eyebrow {
          display: inline-block;
          font-size: .68rem;
          font-weight: 600;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: var(--y-deep);
          border-bottom: 2px solid var(--y-primary);
          padding-bottom: 2px;
          margin-bottom: 1.4rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity .55s ease .35s, transform .55s ease .35s;
        }
        .eyebrow.show { opacity: 1; transform: none; }

        .heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 4.2vw, 3.6rem);
          font-weight: 900;
          color: var(--dark);
          line-height: 1.14;
          margin-bottom: 1.4rem;
        }

        .hl {
          position: relative;
          display: inline;
          z-index: 0;
        }
        .hl::after {
          content: '';
          position: absolute;
          left: -2px; bottom: 3px;
          width: calc(100% + 4px);
          height: 13px;
          background: var(--y-primary);
          z-index: -1;
          border-radius: 3px;
          opacity: .82;
        }

        .desc {
          font-size: 1rem;
          font-weight: 300;
          color: var(--muted);
          line-height: 1.85;
          max-width: 460px;
          margin-bottom: 2.4rem;
        }

        .cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--black);
          color: var(--y-primary);
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: .86rem;
          letter-spacing: .07em;
          text-transform: uppercase;
          padding: 14px 28px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background .2s, color .2s, transform .2s, box-shadow .2s;
          box-shadow: 0 6px 22px rgba(17,17,17,.2);
        }
        .cta:hover {
          background: var(--y-deep);
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(217,119,6,.32);
        }
        .cta-arrow { transition: transform .2s; }
        .cta:hover .cta-arrow { transform: translateX(4px); }

        /* ────────────────────────
           DIVIDER
        ──────────────────────── */
        .divider-wrap {
          position: relative; z-index: 1;
          max-width: 1280px; margin: 0 auto;
          padding: 0 2rem;
        }
        .divider-line {
          border: none;
          border-top: 1.5px solid rgba(245,197,24,.3);
        }

        /* ────────────────────────
           FEATURES
        ──────────────────────── */
        .features {
          position: relative; z-index: 1;
          max-width: 1280px; margin: 0 auto;
          padding: 3.5rem 1rem 5rem;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 1100px) {
          .features { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 640px) {
          .features {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
            padding: 2.5rem 1.25rem 4rem;
          }
        }

        .feat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: .9rem;
          padding: 1.6rem 1rem;
          border-radius: 16px;
          background: rgba(255,255,255,.52);
          border: 1.5px solid rgba(245,197,24,.2);
          backdrop-filter: blur(6px);
          cursor: default;
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity .55s ease,
            transform .55s ease,
            background .22s,
            border-color .22s,
            box-shadow .22s;
        }
        .feat-card.show { opacity: 1; transform: none; }
        .feat-card:hover {
          background: rgba(255,255,255,.88);
          border-color: var(--y-primary);
          transform: translateY(-4px);
          box-shadow: 0 14px 36px rgba(245,197,24,.18);
        }

        .feat-icon {
          width: 64px; height: 64px;
          background: var(--y-light);
          border-radius: 14px;
          border: 1.5px solid rgba(245,197,24,.45);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }
        .feat-icon img {
          width: 38px; height: 38px;
          object-fit: contain;
        }

        .feat-title {
          font-weight: 600;
          font-size: .8rem;
          color: var(--dark);
          line-height: 1.45;
        }
      `}</style>

      <div className="hr-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />

        {/* ── HERO ── */}
        <div className="hero">

          {/* LEFT — image */}
          <div className={`img-col ${visible ? "show" : ""}`}>
            <div className="img-frame">

              {/*
               * ─────────────────────────────────────────────
               * REPLACE src BELOW WITH YOUR IMAGE PATH
               * e.g.  src="/images/hero-photo.jpg"
               *       src={heroPic}   (if imported at top)
               * ─────────────────────────────────────────────
               */}
              <img
                src={hr}
                alt="CEO speaking"
              />

              {/* keyword pills */}
              <div className="img-tags">
                <span className="img-tag">Workflows &amp; Automation</span>
                <span className="img-tag">Cloud-based HRMS</span>
                <span className="img-tag">HR Tech 4.0</span>
              </div>

              {/* name strip */}
              <div className="img-strip">
                <div className="img-name">DASHRAT MISTRY</div>
                <div className="img-role">Founder & CEO</div>
              </div>
            </div>
          </div>

          {/* RIGHT — text */}
          <div className={`text-col ${visible ? "show" : ""}`}>
            <span className={`eyebrow ${visible ? "show" : ""}`}>✦ Simplify Worklife</span>

            <h1 className="heading">
              Talent is your biggest superpower that drives your growth and{" "}
              <span className="hl">momentum</span>
            </h1>

            <p className="desc">
              We help your HR team(s) simplify worklife and help you create a
              future-ready talent workforce. Our #HRTech 4.0 platform solves
              complex HR problems at scale throughout the employee life cycle.
            </p>

            <a href="#" className="cta">
              Explore Platform
              <span className="cta-arrow">→</span>
            </a>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        {/* <div className="divider-wrap">
          <hr className="divider-line" />
        </div> */}

        {/* ── FEATURES ── */}
        <div className="features">
          {features.map((f, i) => (
            <div
              key={i}
              className={`feat-card ${visible ? "show" : ""}`}
              style={{ transitionDelay: `${0.38 + i * 0.08}s` }}
            >
              <div className="feat-icon">
                {/*
                 * ────────────────────────────────────────
                 * Each f.img points to your icon path
                 * defined in the features array at the top
                 * ────────────────────────────────────────
                 */}
                <img src={f.img} alt={f.title} />
              </div>
              <span className="feat-title">{f.title}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}