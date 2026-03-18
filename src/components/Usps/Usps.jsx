import React, { useEffect, useRef } from 'react'
import gif1 from '../../assets/gif1.gif'
import gif2 from '../../assets/gif2.gif'
import gif3 from '../../assets/gif3.gif'
import './Usps.css'

// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

//   :root {
//     --yellow-50:  #fffde7;
//     --yellow-100: #fff9c4;
//     --yellow-300: #ffd740;
//     --yellow-400: #ffca28;
//     --yellow-500: #f59e0b;
//     --yellow-600: #d97706;
//     --navy:       #0f172a;
//     --navy-soft:  #1e293b;
//     --slate:      #475569;
//     --white:      #ffffff;
//     --radius-xl:  24px;
//     --radius-2xl: 36px;
//   }

//   .usps-section {
//     font-family: 'Plus Jakarta Sans', sans-serif;
//     background: var(--yellow-50);
//     padding: 96px 0 112px;
//     overflow: hidden;
//     position: relative;
//   }

//   /* faint honeycomb watermark */
//   .usps-section::before {
//     content: '';
//     position: absolute;
//     inset: 0;
//     background-image:
//       radial-gradient(circle at 20% 20%, rgba(255,202,40,0.18) 0%, transparent 55%),
//       radial-gradient(circle at 80% 75%, rgba(245,158,11,0.12) 0%, transparent 50%);
//     pointer-events: none;
//   }

//   .usps-inner {
//     max-width: 1180px;
//     margin: 0 auto;
//     padding: 0 24px;
//     position: relative;
//   }

//   /* ── Header ── */
//   .usps-eyebrow {
//     display: inline-flex;
//     align-items: center;
//     gap: 8px;
//     background: var(--yellow-400);
//     color: var(--navy);
//     font-size: 0.78rem;
//     font-weight: 700;
//     letter-spacing: 0.12em;
//     text-transform: uppercase;
//     padding: 6px 16px;
//     border-radius: 100px;
//     margin-bottom: 20px;
//   }
//   .usps-eyebrow::before {
//     content: '';
//     width: 7px; height: 7px;
//     background: var(--navy);
//     border-radius: 50%;
//   }

//   .usps-title {
//     font-family: 'Fraunces', serif;
//     font-size: clamp(2.2rem, 4.5vw, 3.4rem);
//     font-weight: 900;
//     color: var(--navy);
//     line-height: 1.1;
//     margin-bottom: 18px;
//     letter-spacing: -0.02em;
//   }

//   .usps-desc {
//     font-size: 1.05rem;
//     color: var(--slate);
//     max-width: 580px;
//     line-height: 1.7;
//     margin-bottom: 72px;
//   }

//   /* ── Row ── */
//   .usps-row {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 32px;
//     align-items: center;
//     margin-bottom: 40px;
//     opacity: 0;
//     transform: translateY(40px);
//     transition: opacity 0.6s ease, transform 0.6s ease;
//   }
//   .usps-row.visible {
//     opacity: 1;
//     transform: translateY(0);
//   }
//   .usps-row:nth-child(2) { transition-delay: 0.1s; }
//   .usps-row:nth-child(3) { transition-delay: 0.2s; }

//   /* flip text-left on even rows */
//   .usps-row.reverse { direction: rtl; }
//   .usps-row.reverse > * { direction: ltr; }

//   /* ── Media card ── */
//   .usps-media-card {
//     background: var(--white);
//     border-radius: var(--radius-2xl);
//     overflow: hidden;
//     box-shadow: 0 8px 40px rgba(15,23,42,0.10), 0 0 0 1.5px rgba(255,202,40,0.35);
//     position: relative;
//     aspect-ratio: 4/3;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//   }
//   .usps-media-card::after {
//     content: '';
//     position: absolute;
//     inset: 0;
//     border-radius: var(--radius-2xl);
//     box-shadow: inset 0 -60px 60px rgba(255,249,196,0.5);
//     pointer-events: none;
//   }
//   .usps-media-card img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     display: block;
//     border-radius: var(--radius-2xl);
//   }

//   /* yellow accent dot */
//   .usps-media-card .dot {
//     position: absolute;
//     width: 56px; height: 56px;
//     background: var(--yellow-400);
//     border-radius: 50%;
//     top: -14px; right: -14px;
//     z-index: 2;
//     box-shadow: 0 4px 14px rgba(245,158,11,0.45);
//   }

//   /* ── Text card ── */
//   .usps-text-card {
//     padding: 12px 8px;
//   }

//   .usps-number {
//     font-family: 'Fraunces', serif;
//     font-size: 4.5rem;
//     font-weight: 900;
//     color: var(--yellow-300);
//     line-height: 1;
//     margin-bottom: 4px;
//     letter-spacing: -0.04em;
//     opacity: 0.6;
//   }

//   .usps-card-title {
//     font-family: 'Fraunces', serif;
//     font-size: clamp(1.5rem, 2.8vw, 2.1rem);
//     font-weight: 700;
//     color: var(--navy);
//     line-height: 1.2;
//     margin-bottom: 16px;
//     letter-spacing: -0.01em;
//   }

//   .usps-card-text {
//     font-size: 1rem;
//     color: var(--slate);
//     line-height: 1.75;
//     max-width: 440px;
//   }

//   .usps-pill {
//     display: inline-flex;
//     align-items: center;
//     gap: 6px;
//     margin-top: 24px;
//     background: var(--yellow-100);
//     border: 1.5px solid var(--yellow-400);
//     border-radius: 100px;
//     padding: 7px 18px;
//     font-size: 0.83rem;
//     font-weight: 600;
//     color: var(--yellow-600);
//   }
//   .usps-pill svg { flex-shrink: 0; }

//   /* ── Divider line ── */
//   .usps-divider {
//     width: 100%;
//     height: 1px;
//     background: linear-gradient(90deg, transparent, var(--yellow-300), transparent);
//     margin: 56px 0;
//     opacity: 0.6;
//   }

//   /* ── Responsive ── */
//   @media (max-width: 900px) {
//     .usps-row, .usps-row.reverse {
//       grid-template-columns: 1fr;
//       direction: ltr;
//     }
//     .usps-row.reverse .usps-media-card { order: -1; }
//     .usps-desc { margin-bottom: 48px; }
//     .usps-number { font-size: 3.5rem; }
//   }

//   @media (max-width: 560px) {
//     .usps-section { padding: 64px 0 80px; }
//     .usps-card-title { font-size: 1.5rem; }
//     .usps-media-card { aspect-ratio: 16/10; }
//     .usps-divider { margin: 36px 0; }
//   }
// `

const cards = [
  {
    gif: gif1,
    num: '01',
    title: 'Fraud-proof attendance with Face ID & geofence',
    text: 'Face verification with liveness plus strict site/time locks stops buddy punches and off-site check-ins, making every punch audit-ready.',
    pill: 'Face ID + GPS Geofence',
    reverse: false,
  },
  {
    gif: gif2,
    num: '02',
    title: 'Stop revenue leakage at source',
    text: 'Attendance flows straight into wages with OT/shift rules, contractor caps, and reconciliations — errors are caught before payroll.',
    pill: 'Payroll-ready automation',
    reverse: true,
  },
  {
    gif: gif3,
    num: '03',
    title: 'Hassle-free multi-site operations',
    text: 'Smart shift scheduling, vendor compliance, and one-click reports keep sites disciplined; daily workers onboard in minutes even offline.',
    pill: 'Works offline too',
    reverse: false,
  },
]

const Usps = () => {
  const rowRefs = useRef([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    rowRefs.current.forEach(r => r && obs.observe(r))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      {/* <style>{styles}</style> */}
      <section className="usps-section">
        <div className="usps-inner">

          {/* Header */}
          <div>
            <span className="usps-eyebrow">Our USPs</span>
            <h2 className="usps-title">Why Choose Haajri.in for Time and Attendance Tracking?
</h2>
            <p className="usps-desc">
              AI-verified attendance, leakage prevention, and disciplined site
              workflows delivered at scale across India.
            </p>
          </div>

          {/* Cards */}
          {cards.map((card, i) => (
            <React.Fragment key={i}>
              <div
                ref={el => rowRefs.current[i] = el}
                className={`usps-row ${card.reverse ? 'reverse' : ''}`}
              >
                {/* Media */}
                <div className="usps-media-card">
                  <div className="dot" />
                  <img src={card.gif} alt={`USP ${i + 1}`} />
                </div>

                {/* Text */}
                <div className="usps-text-card">
                  <div className="usps-number">{card.num}</div>
                  <h3 className="usps-card-title">{card.title}</h3>
                  <p className="usps-card-text">{card.text}</p>
                  <span className="usps-pill">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {card.pill}
                  </span>
                </div>
              </div>
              {i < cards.length - 1 && <div className="usps-divider" />}
            </React.Fragment>
          ))}

        </div>
      </section>
    </>
  )
}

export default Usps