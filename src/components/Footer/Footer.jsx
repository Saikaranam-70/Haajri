import { useState } from "react";
import logo from '../../assets/favicon.ico'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .hf-root {
    --bg:          #000000;
    --bg2:         #0A0A0A;
    --bg3:         #111111;
    --border:      rgba(255,255,255,0.07);
    --border-hi:   rgba(255,255,255,0.14);
    --white:       #FFFFFF;
    --muted:       rgba(255,255,255,0.38);
    --muted2:      rgba(255,255,255,0.22);
    --accent:      #deb749;
    --accent-dim:  rgba(222,183,73,0.14);
    --accent-glow: rgba(222,183,73,0.07);
    --red:         #FF4545;
    --red-dim:     rgba(255,69,69,0.1);
    font-family: 'DM Mono', monospace;
    background: var(--bg);
    color: var(--white);
    width: 100%;
  }

  /* ── Caution banner ── */
  .hf-caution {
    background: var(--red-dim);
    border-bottom: 1px solid rgba(255,69,69,0.18);
    padding: 10px 28px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .hf-caution-icon-wrap {
    position: relative;
    flex-shrink: 0;
  }

  .hf-caution-icon {
    width: 22px; height: 22px;
    background: var(--red);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    font-weight: 700;
    font-style: italic;
    font-family: 'Syne', sans-serif;
    color: #fff;
    cursor: pointer;
    transition: box-shadow 0.2s ease;
    user-select: none;
    border: none;
    outline: none;
  }

  .hf-caution-icon:hover,
  .hf-caution-icon:focus {
    box-shadow: 0 0 0 4px rgba(255,69,69,0.22);
  }

  .hf-tooltip {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 0;
    background: #130000;
    border: 1px solid rgba(255,69,69,0.32);
    border-radius: 10px;
    padding: 14px 16px;
    width: 270px;
    font-size: 11px;
    line-height: 1.7;
    color: rgba(255,190,190,0.88);
    font-family: 'DM Mono', monospace;
    font-weight: 300;
    pointer-events: none;
    z-index: 200;
    box-shadow: 0 12px 40px rgba(0,0,0,0.7);
    animation: tipIn 0.15s ease both;
  }

  @keyframes tipIn {
    from { opacity: 0; transform: translateY(4px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .hf-tooltip::after {
    content: '';
    position: absolute;
    top: 100%; left: 16px;
    border: 6px solid transparent;
    border-top-color: rgba(255,69,69,0.32);
  }

  .hf-caution-text {
    font-size: 11.5px;
    color: rgba(255,155,155,0.8);
    letter-spacing: 0.02em;
    font-weight: 400;
    flex: 1;
    min-width: 180px;
  }

  .hf-caution-text strong { color: var(--red); font-weight: 500; }

  /* ── Footer body ── */
  .hf-body {
    padding: 60px 0 0;
  }

  .hf-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 28px;
  }

  /* ── Top grid ── */
  .hf-top {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 52px;
    padding-bottom: 52px;
    border-bottom: 1px solid var(--border);
  }

  /* Brand */
  .hf-logo-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    margin-bottom: 22px;
    width: fit-content;
  }

  .hf-logo-mark {
    width: 36px; height: 36px;
    background: var(--accent);
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 800;
    color: #000;
    flex-shrink: 0;
    box-shadow: 0 0 24px rgba(222,183,73,0.22);
  }

  .hf-logo-name {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--white);
    letter-spacing: 0.04em;
    text-transform: lowercase;
  }

  .hf-logo-name span { color: var(--accent); }

  .hf-desc {
    font-size: 12px;
    line-height: 1.8;
    color: var(--muted);
    margin-bottom: 26px;
    max-width: 340px;
  }

  .hf-dmca {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    border: 1.5px solid var(--accent);
    border-radius: 100px;
    padding: 6px 16px;
    font-family: 'Syne', sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--accent);
    text-decoration: none;
    background: var(--accent-glow);
    transition: all 0.22s ease;
  }

  .hf-dmca:hover {
    background: var(--accent-dim);
    box-shadow: 0 0 18px rgba(222,183,73,0.18);
  }

  /* Nav cols */
  .hf-nav-heading {
    font-family: 'Syne', sans-serif;
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 18px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .hf-nav-dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }

  .hf-nav-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .hf-nav-list a {
    text-decoration: none;
    font-size: 12.5px;
    color: rgba(255,255,255,0.48);
    font-weight: 400;
    transition: color 0.18s ease, letter-spacing 0.18s ease;
    display: flex;
    align-items: center;
    gap: 0;
  }

  .hf-nav-list a:hover {
    color: var(--white);
    letter-spacing: 0.01em;
  }

  .hf-nav-arrow {
    display: inline-block;
    opacity: 0;
    font-size: 10px;
    color: var(--accent);
    margin-right: 0;
    transition: opacity 0.18s, margin-right 0.18s;
  }

  .hf-nav-list a:hover .hf-nav-arrow {
    opacity: 1;
    margin-right: 5px;
  }

  /* ── Security block ── */
  .hf-security {
    padding: 38px 0 34px;
    border-bottom: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .hf-security-hdr {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
  }

  .hf-shield {
    width: 28px; height: 28px;
    border-radius: 8px;
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--border-hi);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }

  .hf-security-lbl {
    font-family: 'Syne', sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .hf-security p {
    font-size: 11.5px;
    line-height: 1.85;
    color: var(--muted);
    text-align: justify;
    hyphens: auto;
  }

  /* ── Bottom bar ── */
  .hf-bottom {
    padding: 22px 0 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-wrap: wrap;
  }

  .hf-copy {
    font-size: 11.5px;
    color: var(--muted2);
    letter-spacing: 0.02em;
  }

  .hf-copy strong { color: var(--accent); font-weight: 500; }

  .hf-status {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--muted);
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 5px 12px;
  }

  .hf-status-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 6px rgba(34,197,94,0.55);
    animation: blink 2.5s ease-in-out infinite;
    flex-shrink: 0;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.35; }
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .hf-top {
      grid-template-columns: 1fr 1fr;
      gap: 36px;
    }
    .hf-brand-col { grid-column: 1 / -1; }
    .hf-desc { max-width: 100%; }
  }

  @media (max-width: 560px) {
    .hf-container { padding: 0 18px; }
    .hf-body { padding-top: 36px; }
    .hf-top { grid-template-columns: 1fr 1fr; gap: 24px; }
    .hf-bottom { flex-direction: column; align-items: flex-start; }
    .hf-caution { padding: 10px 18px; }
    .hf-tooltip { width: 230px; }
  }

  @media (max-width: 380px) {
    .hf-top { grid-template-columns: 1fr; }
  }
`;

function NavCol({ heading, links }) {
  return (
    <div>
      <div className="hf-nav-heading">
        <span className="hf-nav-dot" />
        {heading}
      </div>
      <ul className="hf-nav-list">
        {links.map(l => (
          <li key={l.label}>
            <a href={l.href}>
              <span className="hf-nav-arrow">›</span>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const MODULES = [
  { label: "Attendance & Tracking", href: "attendance.html" },
  { label: "Workforce & Operation", href: "workforce.html" },
  { label: "Compliance & Payroll", href: "compliance.html" },
  { label: "Access & Controls", href: "access.html" },
];

const SOLUTIONS = [
  { label: "Construction", href: "construction.html" },
  { label: "Manufacturing", href: "manufacturing.html" },
  { label: "Contractual Workforce", href: "contractual.html" },
  { label: "Retail Chains", href: "retail.html" },
];

const COMPANY = [
  { label: "About Us", href: "about.html" },
  { label: "Contact Us", href: "contact.html" },
  { label: "Privacy Policy", href: "privacy.html" },
  { label: "Cookies Policy", href: "cookies.html" },
];

export default function Footer() {
  const [tip, setTip] = useState(false);

  return (
    <>
      <style>{CSS}</style>
      <footer className="hf-root">

        {/* ── Caution banner ── */}
        <div className="hf-caution">
          <div className="hf-caution-icon-wrap">
            <button
              className="hf-caution-icon"
              onMouseEnter={() => setTip(true)}
              onMouseLeave={() => setTip(false)}
              onClick={() => setTip(v => !v)}
              aria-label="Copyright caution information"
            >
              i
            </button>
            {tip && (
              <div className="hf-tooltip" role="tooltip">
                ⚠️ All content, software, graphics, trademarks, and intellectual property on this site are exclusively owned by Vitorscape / Haajri. Unauthorized reproduction, distribution, scraping, reverse engineering, or commercial use is strictly prohibited and may result in legal proceedings.
              </div>
            )}
          </div>
          <p className="hf-caution-text">
            <strong>Copyright Notice —</strong> Do not copy, reproduce, or redistribute any content from this site without prior written permission from Haajri / Vitorscape.
          </p>
        </div>

        {/* ── Body ── */}
        <div className="hf-body">
          <div className="hf-container">

            {/* Top nav grid */}
            <div className="hf-top">

              {/* Brand col */}
              <div className="hf-brand-col">
                <a href="index.html" className="hf-logo-wrap" aria-label="Haajri home">
                  <div className="hf-logo-mark">
                    <img src={logo} alt="Logo" />
                  </div>
                  <span className="hf-logo-name">haajri<span>.</span></span>
                </a>
                <p className="hf-desc">
                  Born from Vitorscape's years of R&D in India's labour industry, Haajri delivers end-to-end solutions that prevent fraud, plug revenue leakage and bring transparent, compliant operations across sites.
                </p>
                <a href="#" className="hf-dmca" aria-label="DMCA Protected">
                  🔒&nbsp; DMCA PROTECTED
                </a>
              </div>

              <NavCol heading="Modules"   links={MODULES}   />
              <NavCol heading="Solutions" links={SOLUTIONS} />
              <NavCol heading="Company"   links={COMPANY}   />
            </div>

            {/* Security disclosure */}
            <div className="hf-security">
              <div className="hf-security-hdr">
                <div className="hf-shield">🛡</div>
                <span className="hf-security-lbl">Security &amp; Data Commitment</span>
              </div>
              <p>
                Haajri is committed to safeguarding the confidentiality, integrity, and availability of information across our platforms and services. We operate a defense-in-depth approach that includes access controls based on least privilege, encryption in transit and at rest where appropriate, continual logging and monitoring, secure software development practices, periodic vulnerability assessments, and regular backups with disaster-recovery testing. We subject vendors and subprocessors to appropriate due diligence, set contractual requirements for data protection, and monitor adherence over time. Our incident response and business continuity procedures are designed to detect, contain, investigate, and remediate security events promptly, and to notify affected parties in line with legal and contractual obligations.
              </p>
              <p>
                We process personal and workforce data only for legitimate, disclosed purposes and in accordance with applicable laws and client agreements. Proprietary materials on this site — including software, text, graphics, and trademarks — are protected by intellectual property laws. Unauthorized reproduction, distribution, reverse engineering, or commercial exploitation is prohibited. Haajri and related marks are trademarks or service marks of Vitorscape or its affiliates; other names or logos are the property of their respective owners.
              </p>
            </div>

            {/* Bottom bar */}
            <div className="hf-bottom">
              <p className="hf-copy">
                © 2025 <strong>Haajri</strong> — All rights reserved. A product of <strong>Vitorscape</strong>.
              </p>
              <div className="hf-status">
                <div className="hf-status-dot" />
                All systems operational
              </div>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}