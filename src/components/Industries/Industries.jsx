import React from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
  @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css');

  :root {
    --yellow-100: #fff9c4;
    --yellow-300: #ffd740;
    --yellow-400: #ffca28;
    --yellow-500: #f59e0b;
    --yellow-600: #d97706;
    --navy:       #0f172a;
    --slate:      #475569;
  }

  .ind-section {
    font-family: 'Plus Jakarta Sans', sans-serif;
    padding: 80px 24px 96px;
    text-align: center;
  }

  .ind-title {
    font-family: 'Fraunces', serif;
    font-size: clamp(2rem, 4.5vw, 3rem);
    font-weight: 900;
    color: var(--navy, #0f172a);
    line-height: 1.15;
    letter-spacing: -0.02em;
    margin-bottom: 56px;
  }

  /* ── Grid ── */
  .ind-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── Card ── */
  .ind-card {
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    aspect-ratio: 4/3.2;
    box-shadow: 0 4px 24px rgba(15,23,42,0.10);
    transition: transform 0.28s ease, box-shadow 0.28s ease;
    cursor: pointer;
    text-decoration: none;
    display: block;
  }
  .ind-card:hover {
    transform: translateY(-5px) scale(1.015);
    box-shadow: 0 12px 40px rgba(245,158,11,0.22), 0 0 0 2.5px var(--yellow-400, #ffca28);
  }

  .ind-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }
  .ind-card:hover img {
    transform: scale(1.06);
  }

  /* label bar */
  .ind-label {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    background: var(--yellow-500, #f59e0b);
    color: var(--navy, #0f172a);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: clamp(0.82rem, 1.2vw, 1rem);
    font-weight: 700;
    padding: 13px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    text-decoration: none;
    transition: background 0.2s ease;
    letter-spacing: 0.01em;
  }
  .ind-card:hover .ind-label {
    background: var(--yellow-400, #ffca28);
  }

  .ind-label-arrow {
    opacity: 0;
    transform: translateX(-4px);
    transition: opacity 0.2s ease, transform 0.2s ease;
    flex-shrink: 0;
  }
  .ind-card:hover .ind-label-arrow {
    opacity: 1;
    transform: translateX(0);
  }

  /* Responsive */
  @media (max-width: 991px) {
    .ind-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
  }
  @media (max-width: 520px) {
    .ind-section { padding: 56px 16px 72px; }
    .ind-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
    .ind-label { font-size: 0.75rem; padding: 10px 12px; }
    .ind-title { margin-bottom: 36px; }
  }
  @media (max-width: 360px) {
    .ind-grid { grid-template-columns: 1fr; }
  }
`

const industries = [
  {
    label: 'Construction Services',
    href: '/industries/construction',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Facility Management',
    href: '/industries/facility-management',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Supply chain & logistics',
    href: '/industries/supply-chain',
    img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Manpower & staffing',
    href: '/industries/manpower-staffing',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Retail Chain',
    href: '/industries/retail',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Manufacturing Facilities',
    href: '/industries/manufacturing',
    img: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Cleaning services',
    href: '/industries/cleaning',
    img: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80&auto=format&fit=crop',
  },
  {
    label: 'Other Workforce',
    href: '/industries/other',
    img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80&auto=format&fit=crop',
  },
]

const Industries = () => {
  return (
    <>
      <style>{styles}</style>
      <section className="ind-section">

        <h2 className="ind-title">
          Made for Industries with<br />
          Contract and Scattered Workforce
        </h2>

        <div className="ind-grid">
          {industries.map((item, i) => (
            <a
              key={i}
              className="ind-card"
              href={item.href}
              onClick={e => e.preventDefault()}
              aria-label={item.label}
            >
              <img
                src={item.img}
                alt={item.label}
                loading="lazy"
              />
              <span className="ind-label">
                {item.label}
                <svg className="ind-label-arrow" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </a>
          ))}
        </div>

      </section>
    </>
  )
}

export default Industries