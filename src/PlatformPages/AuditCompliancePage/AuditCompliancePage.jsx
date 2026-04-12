import React from 'react';
import '../SharedPlatform.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&q=80", 
  pf: "https://images.unsplash.com/photo-1554224154-26032ffc0d04?w=900&q=80",
  esic: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
  gal1: "https://images.unsplash.com/photo-1554224154-26032ffc0d04?w=900&q=80",
  gal2: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80",
  gal3: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80"
};

const STATS = [
  { val: "29+", lbl: "State Tax Rules Mapped", icon: "🇮🇳" },
  { val: "100%", lbl: "Statutory Deductions", icon: "🛡️" },
  { val: "Daily", lbl: "Rule Engine Updates", icon: "🔄" },
  { val: "Zero", lbl: "Govt. Fines Incurred", icon: "✅" }
];

const FEATURES = [
  {
    title: "Provident Fund (EPF)",
    desc: "Automatically calculates the rigid 12% shares. Natively handles complicated EPS cutoff limits, EDLI contribution, and allows for Voluntary PF configuration.",
    icon: "₹"
  },
  {
    title: "State-Mapped Prof. Tax (PT)",
    desc: "PT slabs change drastically depending on where the employee works. Haajri tracks the branch state and applies exact slabs automatically, updating them annually.",
    icon: "🗺️"
  },
  {
    title: "ESIC & Medical Allowances",
    desc: "Auto-evaluates the critical 21,000 gross wage threshold for ESIC eligibility every cycle, dropping eligibility perfectly when wages cross the limit during appraisals.",
    icon: "🏥"
  },
  {
    title: "LWF Compliance",
    desc: "Statutory bi-annual Labor Welfare Fund deductions are captured automatically (e.g., June and December in Maharashtra) without HR setting any reminders.",
    icon: "⚖️"
  },
  {
    title: "Government Exporters",
    desc: "Generate files perfectly formatted for the unified Shram Suvidha portal, including Form-11 structures, UAN mapping files, and ESIC ECRs.",
    icon: "📄"
  },
  {
    title: "Automated Resignation Docs",
    desc: "Upon termination, the system generates statutory Full & Final settlements, relieving letters, and PF withdrawal eligibility documents instantly.",
    icon: "📋"
  }
];

const FAQS = [
  { q: "Do you automatically update rules when the government changes tax slabs in the Union Budget?", a: "Yes. Our legal compliance team tracks gazette notifications globally. When a new tax regime or provident fund ceiling is announced, the rules engine updates over-the-air across all client portals." },
  { q: "How do you handle employees transferring between states mid-month?", a: "Haajri utilizes a pro-rata calculation engine. If an employee transfers from Mumbai (MH) to Bangalore (KA) on the 15th, PT is apportioned correctly based on the statutory guidelines of both regions." },
  { q: "Is the system capable of generating the Minimum Wages Act registers?", a: "Absolutely. With a single click, you can generate the Register of Fines, Register of Deductions for Damage (Form C), and the Register of Overtime (Form D), all formatted legally." },
  { q: "Can we override ESIC calculations for specific executive scenarios?", a: "Yes. While the AI engine automates 99% of workflows, super-admins have the granular control to bypass eligibility thresholds using 'Hard Overrides' when directed by judicial or specific corporate counsel." }
];

export default function AuditCompliancePage() {
  return (
    <div className="sp-page">
      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sph-bg">
          <img src={IMGS.heroBg} alt="Audit Document Review" />
          <div className="sph-overlay" />
        </div>
        <div className="sph-container">
          <div className="sph-tag">
            <span className="sp-dot" /> 100% Indian Statutory Ready
          </div>
          <h1 className="sph-title">
            Audit & Compliance <em>Engine.</em>
          </h1>
          <p className="sph-desc">
            Navigating Indian Statutory Compliances is a precarious tightrope. Let Haajri calculate PF, ESIC, PT, and MLWF correctly out of the box, generating exact statutory registers perfectly natively.
          </p>
          <div className="sph-actions">
            <button className="sp-btn-primary">View Output Registers</button>
            <button className="sp-btn-outline">Download Indian Compliance Brochure</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="sp-trust-strip">
        <div className="sp-trust-title">Built meticulously alongside Indian Legal Mandates</div>
        <div className="sp-logos">
          <span className="logo-txt" style={{color: "var(--sp-gold-dark)"}}>EPFO PORTAL</span>
          <span className="logo-txt" style={{color: "var(--sp-gold-dark)"}}>ESIC E-PEHCHAN</span>
          <span className="logo-txt" style={{color: "var(--sp-gold-dark)"}}>SHRAM SUVIDHA</span>
          <span className="logo-txt" style={{color: "var(--sp-gold-dark)"}}>PT DEPT.</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="sp-intro-sec">
        <p className="sp-intro-text">
          A single miscalculated Provident Fund return or missed ESIC slab doesn't just annoy HR—it invites severe legal notices, backdated penalty interest, and operational shutdowns by labor inspectors. <strong>Haajri eliminates the manual risk by locking compliance rules directly into the foundation of the payroll engine.</strong>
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
          <h4 className="sp-eyebrow">Zero-Touch Law</h4>
          <h2 className="sp-heading">Statutory Output in <span>Seconds</span></h2>
          
          <div className="sp-steps-grid">
            <div className="sp-step-card">
              <div className="sp-step-num">1</div>
              <h3 className="sp-step-title">Location Mapping</h3>
              <p className="sp-step-desc">
                When an employee is hired, their work location locks in their specific state-level taxes (PT, LWF).
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">2</div>
              <h3 className="sp-step-title">Payroll Synthesis</h3>
              <p className="sp-step-desc">
                During the month-end run, the engine checks ESIC/EPF thresholds against the final generated Gross Pay automatically.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">3</div>
              <h3 className="sp-step-title">Register Dump</h3>
              <p className="sp-step-desc">
                HR clicks a single button to download the Form-11 arrays and ECR text files formatted exactly for the Govt portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. PF / ESIC SPLIT ── */}
      <section className="sp-sec-pad sp-split-view">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Provident Fund & ESIC</h4>
            <h2 className="sp-heading">Threshold Math, <span>Automated</span></h2>
            <p className="sp-subtext">
              The engine continually monitors basic wages. If an employee's cross earnings change mid-month due to unpaid leaves or massive Overtime, the engine dynamically recalculates the exact PF percentages. It knows exactly when to drop an employee out of ESIC coverage.
            </p>
            <ul className="sp-chk-list">
              <li>Restricts PF deduction to ₹15,000 threshold strictly if configured</li>
              <li>Monitors ₹21,000 threshold for evaluating ESIC status</li>
              <li>Auto-allocates EDLI charges natively to the employer side</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.pf} alt="Tax Math Calculator" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-tr">
                <span>Gross: ₹21,500</span>
                <span className="sp-badge dark">ESIC Auto-Suspended</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. STATE TAXES SPLIT (REVERSE) ── */}
      <section className="sp-sec-pad sp-split-view reverse sp-bg-alt">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Professional Tax & LWF</h4>
            <h2 className="sp-heading">Location Aware <span>Compliance</span></h2>
            <p className="sp-subtext">
              Managing employees across multiple states is an absolute nightmare manually. You no longer need to remember that Maharashtra charges ₹300 PT only in February, while Karnataka has a flat ₹200 fee permanently. The engine queries the exact rule base based on coordinates.
            </p>
            <ul className="sp-chk-list">
              <li>29 States and UTs pre-mapped with latest slabs globally</li>
              <li>Annual updates pushed over-the-air directly into your engine</li>
              <li>MLWF, GLWF, and specific state additions are triggered natively</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.esic} alt="Regional Compliance State" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-bl">
                <span>Zone: Mumbai Suburb</span>
                <span className="sp-badge gold">MH PT Slab Applied</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMP TABLE ── */}
      <section className="sp-comp-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Defense Mechanism</h4>
          <h2 className="sp-heading">Labor Audit <span>Readiness</span></h2>
          
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Statutory Audit Demand</th>
                  <th>Siloed Traditional Process</th>
                  <th>Haajri Native Engine</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sp-tbl-feat">Generate ECR Text File</td>
                  <td className="sp-tbl-legacy">Requires manual mapping of IDs & wages in Excel</td>
                  <td className="sp-tbl-haajri">1-Click direct generation. Pre-validated for errors.</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Check ESIC Dropping</td>
                  <td className="sp-tbl-legacy">HR must visually inspect every pay hike</td>
                  <td className="sp-tbl-haajri">Engine automatically suspends deduction at ₹21,001</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Provide Register of Wages</td>
                  <td className="sp-tbl-legacy">Merge attendance + payroll data into Word templates</td>
                  <td className="sp-tbl-haajri">Always updated live. Downloads perfectly to PDF.</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Track Form-11 (KYC)</td>
                  <td className="sp-tbl-legacy">Countless emails back and forth with employees</td>
                  <td className="sp-tbl-haajri">Employees digitally sign Form-11 upon initial onboarding</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES GRID ── */}
      <section className="sp-grid-sec sp-bg-alt">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Compliance Coverage</h4>
          <h2 className="sp-heading">End-To-End <span>Statutory Logic</span></h2>
          <p className="sp-subtext text-center">
            Deploy every single legal safeguard necessary to keep your enterprise far away from labor courts.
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
          <h4 className="sp-eyebrow">Enterprise View</h4>
          <h2 className="sp-heading">Inside the <span>Engine</span></h2>
          <div className="sp-gallery-grid">
            <div className="spg-img-wrap">
              <img src={IMGS.gal1} alt="Compliance Calculation" />
              <div className="spg-overlay"><h3>Live Labor Law Matrices</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal2} alt="Audit Documentation" />
              <div className="spg-overlay"><h3>Export Ready PDF Registers</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal3} alt="Compliance Reporting" />
              <div className="spg-overlay"><h3>Zero-Defect Form Gen</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sp-faq-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Expert Validation</h4>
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
          <h2 className="sp-cta-title" style={{color:"var(--sp-ink)"}}>Guaranteed Audit Confidence.</h2>
          <p className="sp-cta-desc" style={{color:"var(--sp-ink-muted)"}}>
            Tie your entire workforce architecture into a compliant framework natively. Eliminate calculation anxiety and generate immediate statutory deliverables.
          </p>
          <button className="sp-btn-primary">Audit Your Rules Engine</button>
        </div>
      </section>

    </div>
  );
}
