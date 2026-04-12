import React from 'react';
import '../SharedPlatform.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1579621970588-a3f5ce5a01bc?w=1400&q=80",
  advance: "https://images.unsplash.com/photo-1628156106253-1250284ab934?w=900&q=80",
  loan: "https://images.unsplash.com/photo-1554224155-1696413565d3?w=900&q=80",
  gal1: "https://images.unsplash.com/photo-1579621970588-a3f5ce5a01bc?w=900&q=80",
  gal2: "https://images.unsplash.com/photo-1628156106253-1250284ab934?w=900&q=80",
  gal3: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80"
};

const STATS = [
  { val: "Auto", lbl: "EMI Deductions", icon: "🗓️" },
  { val: "0 Hr", lbl: "Disbursal Delay", icon: "💎" },
  { val: "100%", lbl: "FxNF Recoveries", icon: "🛡️" },
  { val: "Clear", lbl: "Worker Ledgers", icon: "📙" }
];

const FEATURES = [
  {
    title: "Instant Salary Advances",
    desc: "Workers request cash mid-month. The system caps the request at a configurable ratio of their earned month-to-date wages, preventing over-borrowing.",
    icon: "💸"
  },
  {
    title: "Interest-Free Grants",
    desc: "Grant festival advances seamlessly. Define the principal volume and the exact EMI schedule—Haajri's payroll sync handles the rest perfectly.",
    icon: "🤝"
  },
  {
    title: "Asset-Backed Corporate Loans",
    desc: "Issue large company loans for vehicle or tech purchases. Define Flat or Diminishing interest algorithms that dynamically compute against salaries.",
    icon: "📈"
  },
  {
    title: "Unforgiving Recovery Engine",
    desc: "Once defined, the EMI is immutable. The payroll engine intercepts the final net pay computation and recovers the capital forcefully before the paycheck is cut.",
    icon: "✂️"
  },
  {
    title: "The Hardship Pause",
    desc: "If an employee goes on critical LOP and cannot sustain an EMI deduction, HR can hit 'Pause', extending the loan tenure mathematically without breaking ledgers.",
    icon: "⏸️"
  },
  {
    title: "App-Ledger Transparency",
    desc: "The number one cause of factory floor disputes is 'How much loan is left?'. Workers check their exact principal + interest remaining directly via the app.",
    icon: "📱"
  }
];

const FAQS = [
  { q: "What happens if a worker resigns suddenly with a massive pending loan?", a: "Haajri intercepts the resignation. During the Full and Final Settlement (FxNF) computation, the entire remainder of the loan is forcibly set against their Gratuity or Leave Encashment headers." },
  { q: "Can employees request loans directly from the app?", a: "Yes. They specify the purpose and amount. The request natively routes to their HOD for behavioral approval, then to HR/Finance for capital clearance." },
  { q: "Does the system support reducing balance interest models?", a: "Absolutely. You can choose between Flat Fee, 0% Interest, or standard Diminishing Balance models configured monthly." },
  { q: "What if an employee's salary this month is lower than the EMI?", a: "The engine supports 'Partial Recovery'. It takes whatever salary is safely available (ensuring minimum legal wage is dispensed) and automatically carries the remainder forward to the next cycle." }
];

export default function EmployeeFinancePage() {
  return (
    <div className="sp-page">
      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sph-bg">
          <img src={IMGS.heroBg} alt="Lending and Advances" />
          <div className="sph-overlay" />
        </div>
        <div className="sph-container">
          <div className="sph-tag">
            <span className="sp-dot" /> Employee Micro-Credit Engine
          </div>
          <h1 className="sph-title">
            Employee Finance <em>System.</em>
          </h1>
          <p className="sph-desc">
            Manage worker salary advances and complex personal loans efficiently. Replace risky informal notebooks with a ruthless digital ledger that mathematically guarantees EMI recovery through payroll.
          </p>
          <div className="sph-actions">
            <button className="sp-btn-primary">View Loan Workflows</button>
            <button className="sp-btn-outline">Read Recovery Case Studies</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="sp-trust-strip">
        <div className="sp-trust-title">Eliminating Financial Friction For Corporate HR</div>
        <div className="sp-logos">
          <span className="logo-txt" style={{fontSize: "18px"}}>ZERO EXCEL ledgers</span>
          <span className="logo-txt" style={{fontSize: "18px"}}>NO EMI DEFAULTS</span>
          <span className="logo-txt" style={{fontSize: "18px"}}>INSTANT RECONCILIATIONS</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="sp-intro-sec">
        <p className="sp-intro-text">
          In blue-collar and distributed workforces, mid-month cash crunches are a reality. But relying on HR to manually subtract an advance from a worker's file at month-end is incredibly error-prone. <strong>Haajri fuses the lending ledger inextricably to the payroll calculation, making recovery absolute and automated.</strong>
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
          <h4 className="sp-eyebrow">The Disbursement Pipeline</h4>
          <h2 className="sp-heading">From Request to <span>Recovery</span></h2>
          
          <div className="sp-steps-grid">
            <div className="sp-step-card">
              <div className="sp-step-num">1</div>
              <h3 className="sp-step-title">Mobile Petition</h3>
              <p className="sp-step-desc">
                An employee files an advance claim on their phone, blocked cleanly if they exceed their earned limits.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">2</div>
              <h3 className="sp-step-title">Finance Gate</h3>
              <p className="sp-step-desc">
                The manager approves behaviorally; HR defines the exact EMI splits and clears the capital transfer.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">3</div>
              <h3 className="sp-step-title">Payroll Siphon</h3>
              <p className="sp-step-desc">
                Every subsequent month until closure, the Payroll Engine blindly takes the EMI directly off the top.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. ADVANCES SPLIT ── */}
      <section className="sp-sec-pad sp-split-view">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Salary Advances</h4>
            <h2 className="sp-heading">Data-Driven <span>Micro-Credit</span></h2>
            <p className="sp-subtext">
              Workers who need cash mid-month shouldn't create a systemic risk for the company. Set hard structural limits (e.g., maximum 40% of Basic Pay accrued as of today) and approve digital requests instantly. 
            </p>
            <ul className="sp-chk-list">
              <li>Cap advance requests mathematically against live LOP logic</li>
              <li>Multi-tier manager approval flows for large amounts</li>
              <li>Instantly blocks double-requests originating in the same month</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.advance} alt="Wallet Approvals" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-tr">
                <span>Advance Target: ₹3,500</span>
                <span className="sp-badge gold">Cap Verified: OK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. LOANS SPLIT (REVERSE) ── */}
      <section className="sp-sec-pad sp-split-view reverse sp-bg-alt">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">EMI Automation</h4>
            <h2 className="sp-heading">Guaranteed <span>Recovery Chains</span></h2>
            <p className="sp-subtext">
              Issuing a heavy Diwali festival advance or a massive long-term housing loan? Define the tenure, and Haajri divides it rigidly into EMIs. The payroll module intercepts the computation blindly and pays you back before generating the worker's net checks.
            </p>
            <ul className="sp-chk-list">
              <li>Flat or Reducing Balance Interest rate options</li>
              <li>Flexible tenure adjustments enabled mid-cycle</li>
              <li>Easy pre-closure and bulk-settlement executions</li>
              <li>Zero manual Excel tracking required—ever.</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.loan} alt="Recurring EMIs" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-bl">
                <span>Deduction Triggered</span>
                <span className="sp-badge dark">EMI 4 of 24 Locked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES GRID ── */}
      <section className="sp-grid-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Policy Enforcement</h4>
          <h2 className="sp-heading">Complete Loan <span>Lifecycle Mastery</span></h2>
          <p className="sp-subtext text-center">
            From the initial desperate request by the worker on the field, to the final cleared ledger statement residing untouched on the HR dashboard.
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
          <h4 className="sp-eyebrow">Financial Tracking</h4>
          <h2 className="sp-heading">Visualizing <span>Recovery</span></h2>
          <div className="sp-gallery-grid">
            <div className="spg-img-wrap">
              <img src={IMGS.gal1} alt="Mobile Wallet View" />
              <div className="spg-overlay"><h3>Employee App Visibility</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal2} alt="Digital Transactions" />
              <div className="spg-overlay"><h3>Insta-Approval Mobile Flow</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal3} alt="Payroll Reconciliation" />
              <div className="spg-overlay"><h3>Month-End EMI Siphons</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sp-faq-sec sp-bg-alt">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Corporate Operations</h4>
          <h2 className="sp-heading">Detailed Edge Cases <span>Handled</span></h2>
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
          <h2 className="sp-cta-title" style={{color:"var(--sp-ink)"}}>Eliminate Calculation Friction.</h2>
          <p className="sp-cta-desc" style={{color:"var(--sp-ink-muted)"}}>
            Deploy the Employee Finance capability and integrate your risky outstanding loans natively with the core Payroll sequence natively. 
          </p>
          <button className="sp-btn-primary">Test the Loan Engine</button>
        </div>
      </section>

    </div>
  );
}
