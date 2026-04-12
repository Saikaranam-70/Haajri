import React from 'react';
import '../SharedPlatform.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=80",
  laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80",
  tools: "https://images.unsplash.com/photo-1544974100-2e453bed2e4a?w=900&q=80",
  gal1: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80",
  gal2: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80",
  gal3: "https://images.unsplash.com/photo-1544974100-2e453bed2e4a?w=900&q=80"
};

const STATS = [
  { val: "100%", lbl: "Total Asset Accountability", icon: "🛡️" },
  { val: "0 Hr", lbl: "Site Clearance Delays", icon: "🕒" },
  { val: "Auto", lbl: "Damage Recoveries Mapped", icon: "₹" },
  { val: "QR", lbl: "Code Asset Tracking", icon: "📱" }
];

const FEATURES = [
  {
    title: "Digital Handover Pipelines",
    desc: "Allocate laptops, safety harnesses, or power tools. The employee formally accepts physical responsibility via their mobile app securely using Face ID.",
    icon: "🤝"
  },
  {
    title: "Mobile QR Code Tags",
    desc: "Print scannable unbreakable Haajri QR tags for every single physical asset. HR can simply scan a drill or a tablet to instantly reveal its authorized custodian.",
    icon: "📷"
  },
  {
    title: "Damage Fine Logic",
    desc: "If a company asset is returned maliciously damaged or permanently lost, log the penalty visually. Our Payroll Engine auto-deducts the defined fine sequentially.",
    icon: "✂️"
  },
  {
    title: "Consumables Issuance Gate",
    desc: "Limitlessly track non-returnable items like safety gloves, boots, and stationeries. Ensure employees aren't requesting limited consumables more than their monthly quota permits.",
    icon: "🧤"
  },
  {
    title: "Live Depreciation Ledgers",
    desc: "Carefully track the long financial lifecycle of corporate laptops and factory vehicles. Automatically calculate diminishing capital value specifically for tight accounting audits.",
    icon: "📉"
  },
  {
    title: "FxNF Clearance Blocker",
    desc: "If an employee brutally resigns with a company mobile phone still in their possession, the system maliciously blocks their entire Full & Final Settlement until scanning clears it.",
    icon: "🛑"
  }
];

const FAQS = [
  { q: "How are consumables differentiated from fixed assets?", a: "Haajri categorizes equipment rigidly. Laptops are 'Returnable Fixed Assets' bound to the employee profile. Safety gloves are 'Consumables', bound to a monthly frequency quota." },
  { q: "What happens if a worker argues they never received the laptop?", a: "Haajri requires a digital signature or OTP verification directly on the worker's mobile application at the exact moment of physical issuance, creating an irrefutable legal audit log." },
  { q: "Can we track the warranty status of bulk machinery?", a: "Yes. Every asset profile contains an expiration trigger. Haajri will automatically email the IT department 30 days before a server warranty expires." },
  { q: "Can we transfer assets from one site to another seamlessly?", a: "Yes. 'Site Transfers' are scanned via QR. The system deducts the welding machine from Site A inventory and securely maps it to Site B's regional manager ledger." }
];

export default function AssetDevicePage() {
  return (
    <div className="sp-page">
      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sph-bg">
          <img src={IMGS.heroBg} alt="Factory Technical Equipment" />
          <div className="sph-overlay" />
        </div>
        <div className="sph-container">
          <div className="sph-tag">
            <span className="sp-dot" /> Custody & Clearance System
          </div>
          <h1 className="sph-title">
            Asset & Device <em>Management.</em>
          </h1>
          <p className="sph-desc">
            Stop drastically losing track of highly expensive machinery, power tools, and corporate laptops. Maintain a strict digital QR registry that rigidly assigns absolute financial accountability directly to the distributed workforce.
          </p>
          <div className="sph-actions">
            <button className="sp-btn-primary">View Equipment Registry</button>
            <button className="sp-btn-outline">Download Tag Deployment</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="sp-trust-strip">
        <div className="sp-trust-title">Protecting Physical Capital Across Industries</div>
        <div className="sp-logos">
          <span className="logo-txt" style={{fontSize: "20px"}}>CONSTRUCTION</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>IT LOGISTICS</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>MANUFACTURING</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>FIELD SALES</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="sp-intro-sec">
        <p className="sp-intro-text">
          On vast construction sites or large remote IT teams, tracking physical capital is essentially ignored. Laptops disappear abruptly, and highly expensive heavy machinery breaks without anyone taking responsibility. <strong>Haajri halts the loss of equipment by binding every single QR-scanned tool inextricably directly to the employee's payroll profile.</strong>
        </p>
      </section>

      {/* ── STATS ── */}
      <div className="sp-stats-strip">
        {STATS.map(s => (
          <div className="sps-item" key={s.lbl}>
            <div className="sps-val">{s.val}</div>
            <div className="sps-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* ── STEPS ── */}
      <section className="sp-steps-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">The Accountability Path</h4>
          <h2 className="sp-heading">Issuance to <span>Clearance</span></h2>
          
          <div className="sp-steps-grid">
            <div className="sp-step-card">
              <div className="sp-step-num">1</div>
              <h3 className="sp-step-title">QR Assignment</h3>
              <p className="sp-step-desc">
                Logistics allocates a physical tagged tool strictly to the Field Worker ID utilizing the mobile scanner natively.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">2</div>
              <h3 className="sp-step-title">Digital Handshake</h3>
              <p className="sp-step-desc">
                The worker accepts custody by securing an OTP or biometric stamp acknowledging financial responsibility visually.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">3</div>
              <h3 className="sp-step-title">Payroll Clearance</h3>
              <p className="sp-step-desc">
                Upon termination securely, if the object is missing, the FxNF pipeline halts and exacts severe payroll deductions automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. CORPORATE ASSETS SPLIT ── */}
      <section className="sp-sec-pad sp-split-view">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Corporate & Information Tech</h4>
            <h2 className="sp-heading">Manage Vast Tech <span>Fleets</span></h2>
            <p className="sp-subtext">
              Maintain a profoundly crystal-clear record of exactly who currently holds what asset. MacBooks, tablets, and mobile smartphones are securely mapped strictly to the active employee identification number securely.
            </p>
            <ul className="sp-chk-list">
              <li>Track exact MAC and Serial identifiers digitally within the cloud</li>
              <li>Automation reminders specifically for impending warranty expirations</li>
              <li>Instant legal blocking executed during hostile offboarding phases</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.laptop} alt="Modern Corporate Laptop" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-tr">
                <span>MacBook Pro 16" (SN-098V)</span>
                <span className="sp-badge gold">Assigned: HR Director</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TOOLS & MACHINERY SPLIT (REVERSE) ── */}
      <section className="sp-sec-pad sp-split-view reverse sp-bg-alt">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Field & Factory Management</h4>
            <h2 className="sp-heading">Protect Heavy <span>Equipment</span></h2>
            <p className="sp-subtext">
              Sprawling construction and manufacturing sites visibly bleed extreme money through lost or aggressively damaged equipment. Haajri grants supervisors the power to scan QR codes physically to instantly issue or revoke drastic drills, PPE kits, and welding machines from laborers seamlessly.
            </p>
            <ul className="sp-chk-list">
              <li>Track heavy inventory heavily against specific project sites geographically</li>
              <li>Penalty matrix generated automatically for poorly damaged tool returns</li>
              <li>Restricts vast excess consumable material issuance completely natively</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.tools} alt="Heavy Engineering Construction" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-bl">
                <span>Bosch Heavy Hammer Drill 800W</span>
                <span className="sp-badge dark">Assigned strictly to Site B</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMP TABLE ── */}
      <section className="sp-comp-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">System Evolution</h4>
          <h2 className="sp-heading">Securing Your <span>Capital</span></h2>
          
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Logistics Challenge</th>
                  <th>Fragile Excel Logs</th>
                  <th>The Resilient Haajri Architecture</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sp-tbl-feat">Dispute over Issuance</td>
                  <td className="sp-tbl-legacy">He said, she said verbal arguments</td>
                  <td className="sp-tbl-haajri">Cryptographic digital OTP signature proof required</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Final Employee Termination</td>
                  <td className="sp-tbl-legacy">Worker vanishes abandoning corporate assets</td>
                  <td className="sp-tbl-haajri">Full and Final Pay blockaded forcefully automatically</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Locating specific machinery</td>
                  <td className="sp-tbl-legacy">Calling multiple branch site managers aggressively</td>
                  <td className="sp-tbl-haajri">Natively instantly queried via geo-mapping algorithms</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Repeated material consumption</td>
                  <td className="sp-tbl-legacy">Workers stealing massive PPE limits silently</td>
                  <td className="sp-tbl-haajri">Automated caps block out duplicate item issuance</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES GRID ── */}
      <section className="sp-grid-sec sp-bg-alt">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Inventory Lifecycles</h4>
          <h2 className="sp-heading">Absolute Control <span>Mechanisms</span></h2>
          <p className="sp-subtext text-center">
            From heavy procurement indexing to depreciation calculations and final catastrophic write-offs, handle massive physical capital safely securely.
          </p>

          <div className="sp-grid-box">
            {FEATURES.map(f => (
              <div className="spg-card" key={f.title}>
                <div className="spg-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE GALLERY ── */}
      <section className="sp-gallery-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Physical Protection</h4>
          <h2 className="sp-heading">The Factory <span>Integrations</span></h2>
          <div className="sp-gallery-grid">
            <div className="spg-img-wrap">
              <img src={IMGS.gal1} alt="Site Engineering Tracking" />
              <div className="spg-overlay"><h3>Field Site Scanning</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal2} alt="Corporate Equipment" />
              <div className="spg-overlay"><h3>IT Tech Fleets</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal3} alt="Heavy Toolbox Machinery" />
              <div className="spg-overlay"><h3>Heavy Industrial Consumables</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sp-faq-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Logistical Operations</h4>
          <h2 className="sp-heading">Frequently Asked <span>Questions</span></h2>
          <div className="sp-faq-list">
            {FAQS.map((faq, i) => (
              <div className="sp-faq-item" key={i}>
                <div className="sp-faq-q">{faq.q}</div>
                <div className="sp-faq-a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SEC ── */}
      <section className="sp-cta-sec">
        <div className="sp-cta-wrapper">
          <h2 className="sp-cta-title" style={{color:"var(--sp-ink)"}}>Cease Massive Asset Leakage Today.</h2>
          <p className="sp-cta-desc" style={{color:"var(--sp-ink-muted)"}}>
            Tie company assets inextricably to the actual employee's payroll logic. It is decisively the only guaranteed algorithmic way to ensure 100% rigid accountability across heavily distributed workforces globally.
          </p>
          <button className="sp-btn-primary">Set Up the Scanner Registry</button>
        </div>
      </section>

    </div>
  );
}
