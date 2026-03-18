import React from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  .demo-section {
    font-family: 'Plus Jakarta Sans', sans-serif;
    position: relative;
    overflow: hidden;
    padding: 100px 24px;
    text-align: center;
  }

  .demo-inner {
    position: relative;
    z-index: 2;
    max-width: 720px;
    margin: 0 auto;
  }

  /* Eyebrow pill */
  .demo-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,202,40,0.12);
    border: 1.5px solid rgba(255,202,40,0.35);
    border-radius: 100px;
    padding: 6px 18px;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--yellow-600, #d97706);
    margin-bottom: 28px;
  }
  .demo-eyebrow-dot {
    width: 7px; height: 7px;
    background: var(--yellow-500, #f59e0b);
    border-radius: 50%;
    animation: demoPulse 2s ease-in-out infinite;
  }
  @keyframes demoPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.65); }
  }

  /* Heading */
  .demo-heading {
    font-family: 'Fraunces', serif;
    font-size: clamp(2.2rem, 5vw, 3.6rem);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.02em;
    color: var(--navy, #0f172a);
    margin-bottom: 20px;
  }
  .demo-heading-accent {
    color: var(--yellow-500, #f59e0b);
    position: relative;
    display: inline-block;
  }
  .demo-heading-accent::after {
    content: '';
    position: absolute;
    left: 0; bottom: -5px;
    width: 100%; height: 3px;
    background: var(--yellow-400, #ffca28);
    border-radius: 4px;
    opacity: 0.55;
  }

  /* Description */
  .demo-desc {
    font-size: clamp(0.97rem, 2vw, 1.08rem);
    color: var(--slate, #475569);
    line-height: 1.75;
    max-width: 580px;
    margin: 0 auto 40px;
  }

  /* Stats row */
  .demo-stats {
    display: flex;
    justify-content: center;
    gap: 40px;
    flex-wrap: wrap;
    margin-bottom: 48px;
    padding: 28px 32px;
    background: var(--yellow-100, #fff9c4);
    border: 1.5px solid var(--yellow-300, #ffd740);
    border-radius: 20px;
  }
  .demo-stat { text-align: center; }
  .demo-stat-num {
    font-family: 'Fraunces', serif;
    font-size: 2rem;
    font-weight: 900;
    color: var(--yellow-600, #d97706);
    line-height: 1;
    margin-bottom: 4px;
  }
  .demo-stat-label {
    font-size: 0.78rem;
    color: var(--slate, #475569);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.09em;
  }
  .demo-stat-divider {
    width: 1px;
    background: var(--yellow-300, #ffd740);
    align-self: stretch;
    opacity: 0.6;
  }

  /* Buttons */
  .demo-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    justify-content: center;
    align-items: center;
  }

  .demo-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 15px 30px;
    border-radius: 12px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 0.97rem;
    font-weight: 700;
    cursor: pointer;
    border: none;
    transition: all 0.22s ease;
    white-space: nowrap;
  }

  .demo-btn-outline {
    background: transparent;
    border: 1.5px solid var(--yellow-400, #ffca28);
    color: var(--navy, #0f172a);
  }
  .demo-btn-outline:hover {
    background: var(--yellow-100, #fff9c4);
    transform: translateY(-2px);
  }

  .demo-btn-primary {
    background: var(--yellow-400, #ffca28);
    color: var(--navy, #0f172a);
    box-shadow: 0 6px 24px rgba(255,202,40,0.30);
  }
  .demo-btn-primary:hover {
    background: var(--yellow-300, #ffd740);
    box-shadow: 0 8px 32px rgba(255,202,40,0.45);
    transform: translateY(-2px);
  }
  .demo-btn:active { transform: translateY(0); }

  .demo-btn svg { transition: transform 0.2s ease; }
  .demo-btn:hover svg { transform: translateX(3px); }

  /* Fine print */
  .demo-fine {
    margin-top: 20px;
    font-size: 0.8rem;
    color: var(--slate, #475569);
  }
  .demo-fine span {
    color: var(--yellow-600, #d97706);
    font-weight: 600;
  }

  /* Responsive */
  @media (max-width: 600px) {
    .demo-section { padding: 64px 20px; }
    .demo-stats { gap: 20px; padding: 20px 16px; }
    .demo-stat-divider { display: none; }
    .demo-stat-num { font-size: 1.6rem; }
    .demo-btn { width: 100%; justify-content: center; padding: 14px 24px; }
    .demo-btns { flex-direction: column; }
  }
`

const Demo = () => {
  return (
    <>
      <style>{styles}</style>
      <section className="demo-section">
        <div className="demo-inner">

          <div className="demo-eyebrow">
            <span className="demo-eyebrow-dot" />
            Limited Pilot Slots Open
          </div>

          <h2 className="demo-heading">
            Start your <span className="demo-heading-accent">30-Day</span><br />
            Site Demo
          </h2>

          <p className="demo-desc">
            Deploy Haajri on a live site or factory for 30 days. Verify fraud reduction,
            payroll accuracy, and real-time visibility before you scale.
          </p>

          <div className="demo-stats">
            <div className="demo-stat">
              <div className="demo-stat-num">98%</div>
              <div className="demo-stat-label">Fraud Reduction</div>
            </div>
            <div className="demo-stat-divider" />
            <div className="demo-stat">
              <div className="demo-stat-num">30 Days</div>
              <div className="demo-stat-label">Full Site Pilot</div>
            </div>
            <div className="demo-stat-divider" />
            <div className="demo-stat">
              <div className="demo-stat-num">₹0</div>
              <div className="demo-stat-label">Setup Cost</div>
            </div>
          </div>

          <div className="demo-btns">
            <button className="demo-btn demo-btn-outline">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path d="M15 10l4.55 2.27a1 1 0 010 1.46L15 16" />
                <line x1="3" y1="12" x2="19" y2="12" />
              </svg>
              Book a walkthrough
            </button>
            <button className="demo-btn demo-btn-primary">
              Request 30-day demo
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          <p className="demo-fine">
            No credit card required &nbsp;·&nbsp;
            <span>Free onboarding support</span>
            &nbsp;·&nbsp; Cancel anytime
          </p>

        </div>
      </section>
    </>
  )
}

export default Demo