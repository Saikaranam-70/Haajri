import React from 'react';
import '../SharedPlatform.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1400&q=80",
  imprest: "https://images.unsplash.com/photo-1580519542036-ed47f3e42d76?w=900&q=80",
  expense: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
  workflow: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
  gal1: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&q=80",
  gal2: "https://images.unsplash.com/photo-1554224155-1696413565d3?w=900&q=80",
  gal3: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80"
};

const STATS = [
  { val: "100%", lbl: "Audit Trail Focus", icon: "📑" },
  { val: "0.00", lbl: "Unaccounted Receipts", icon: "🧾" },
  { val: "Insta", lbl: "Cash Disbursal", icon: "⚡" },
  { val: "Scale", lbl: "N-Level Approvers", icon: "✓" }
];

const FEATURES = [
  {
    title: "Digital Petty Cash Wallets",
    desc: "Allocate cash balances to petty cash handlers securely. Real-time depletion tracking prevents total cash evaporation at site locations.",
    icon: "👛"
  },
  {
    title: "OCR Receipt Scanning",
    desc: "Field staff drop fuel bills online. Haajri's AI engine instantly extracts the total amount, vendor name, and date reliably without admin intervention.",
    icon: "📷"
  },
  {
    title: "Exact Project P&L Mapping",
    desc: "Every advance, loan, or petty expense is strictly tagged against specific Project Codes within Haajri, mapping costs dynamically to your ongoing P&L.",
    icon: "🏗️"
  },
  {
    title: "Direct Payroll Deductions",
    desc: "Unsettled advances are no longer written-off as losses. The financial layer communicates natively with Payroll to auto-deduct pending cash from month-end salaries.",
    icon: "✂️"
  },
  {
    title: "WhatsApp & Email Approvals",
    desc: "Senior executives rarely log into HRMS portals. Haajri routes large expense approvals directly via WhatsApp API so the CFO can simply click 'Approve'.",
    icon: "🔗"
  },
  {
    title: "Direct Bank Payouts",
    desc: "Hook into corporate banking APIs (HDFC, ICICI, YES Bank) to trigger direct employee reimbursements instantly the moment HR green-lights the claim.",
    icon: "🏦"
  }
];

const FAQS = [
  { q: "How do you handle employees who constantly lose their paper receipts?", a: "Haajri enforces immediate, on-the-spot photo capturing using their smartphone. If a receipt image isn't attached during the mobile-app submission, the system blocks the advance settlement request immediately." },
  { q: "Can we restrict executives to approve expenses only up to 5000 INR?", a: "Yes. Imprest limits and approval thresholds are totally customizable. A branch manager can be greenlit for 5k, but everything above 10k triggers an escalation email to the Regional VP." },
  { q: "Does the financial layer integrate with external accounting software like Tally?", a: "Yes, Haajri yields fully verified cost-center mapped ledgers directly exportable in Tally XML or Zoho Books CSV formats." },
  { q: "Is the OCR engine capable of reading handwritten cash memos?", a: "While printed thermal receipts (from petrol pumps) boast a 99% accuracy rate, our OCR engine uses advanced LLMs to also accurately extract values from standard handwritten Indian cash memos." }
];

export default function FinancialControlPage() {
  return (
    <div className="sp-page">
      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sph-bg">
          <img src={IMGS.heroBg} alt="Finance Controls Engine" />
          <div className="sph-overlay" />
        </div>
        <div className="sph-container">
          <div className="sph-tag">
            <span className="sp-dot" /> Enterprise Ledger Engine
          </div>
          <h1 className="sph-title">
            Financial Control <em>Layer.</em>
          </h1>
          <p className="sph-desc">
            Eliminate petty cash disappearance, enforce rigorous expense accountability, and map every outgoing single Rupee precisely across your complex multi-branch network.
          </p>
          <div className="sph-actions">
            <button className="sp-btn-primary">Tour the Financial Module</button>
            <button className="sp-btn-outline">View Accounting Integrations</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="sp-trust-strip">
        <div className="sp-trust-title">Exports Formatted Directly For Seamless Ingestion</div>
        <div className="sp-logos">
          <span className="logo-txt">TALLY PRIME</span>
          <span className="logo-txt">ZOHO BOOKS</span>
          <span className="logo-txt">QUICKBOOKS</span>
          <span className="logo-txt">SAP ERP</span>
          <span className="logo-txt">ORACLE ASSETS</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="sp-intro-sec">
        <p className="sp-intro-text">
          Distribution of cash to site supervisors causes massive friction. Unverified fuel bills pile up. Hand-written cash receipts get misplaced. When month-end reconciliations hit, the finance teams are left guessing. <strong>Haajri eliminates physical chaos by creating a strict, transparent digital wall around your operational liquidity.</strong>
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
          <h4 className="sp-eyebrow">The Digital Vault</h4>
          <h2 className="sp-heading">The Path of <span>Authorized Cash</span></h2>
          
          <div className="sp-steps-grid">
            <div className="sp-step-card">
              <div className="sp-step-num">1</div>
              <h3 className="sp-step-title">Digital Allocation</h3>
              <p className="sp-step-desc">
                Finance allocates a virtual floating imprest budget (e.g., 25,000 INR) to the Branch Manager on Haajri.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">2</div>
              <h3 className="sp-step-title">Receipt Proof</h3>
              <p className="sp-step-desc">
                Employees submit fuel bills instantly on mobile. The ledger verifies the image and deducts the amount locally.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">3</div>
              <h3 className="sp-step-title">Reconciliation</h3>
              <p className="sp-step-desc">
                Once the virtual limit runs low, Finance reviews the compiled ledger. If flawless, they authorize a fresh top-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. IMPREST SPLIT ── */}
      <section className="sp-sec-pad sp-split-view">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Imprest Management</h4>
            <h2 className="sp-heading">Stop Cash <span>Evaporation</span></h2>
            <p className="sp-subtext">
              Handling physical cash distribution leads directly to accounting friction. Distribute 'Digital Imprest Wallets' to your managers securely. They log expenses against this balance real-time via the Haajri mobile app.
            </p>
            <ul className="sp-chk-list">
              <li>Set strict ceilings on departmental imprest Wallets</li>
              <li>Employees must submit proof before balances deplete legally</li>
              <li>Auto top-up triggers function when limits hit a threshold</li>
              <li>Complete printable ledger generated for audit trails</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.imprest} alt="Digital Wallet System" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-tr">
                <span>Imprest Balance: ₹12,400</span>
                <span className="sp-badge green">Healthy Limit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EXPENSES SPLIT (REVERSE) ── */}
      <section className="sp-sec-pad sp-split-view reverse sp-bg-alt">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Smart Reimbursements</h4>
            <h2 className="sp-heading">Zero Friction <span>Expense Filing</span></h2>
            <p className="sp-subtext">
              Don't force employees to wait for month-end to dump hundreds of paper receipts on the HR desk. With Haajri, they just snap a picture in the field. Our machine-learning core extracts the data and queues it instantly for reimbursement.
            </p>
            <ul className="sp-chk-list">
              <li>AI-based OCR Receipt Parsing built directly in app</li>
              <li>Auto-reject algorithm for duplicated or tampered invoices</li>
              <li>GPS-verified location timestamping for exact travel validation</li>
              <li>Spend categories map safely to your unified chart of accounts</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.expense} alt="Receipt Scanner Processing" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-bl">
                <span>Fuel Reimbursement: ₹1,200</span>
                <span className="sp-badge dark">Auto-Approved via Threshold</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMP TABLE ── */}
      <section className="sp-comp-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Old vs New</h4>
          <h2 className="sp-heading">Replacing Antiquated <span>Workflows</span></h2>
          
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Operations</th>
                  <th>Standard Ledger System</th>
                  <th>The Haajri Engine</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sp-tbl-feat">Disbursal Tracking</td>
                  <td className="sp-tbl-legacy">Excel sheets passed between departments</td>
                  <td className="sp-tbl-haajri">Real-time depletion and top-up tracking dashboards</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Advance Recoveries</td>
                  <td className="sp-tbl-legacy">Manual checking; often skipped and lost</td>
                  <td className="sp-tbl-haajri">Hard-locked to Payroll. Recovered automatically.</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">Approvals</td>
                  <td className="sp-tbl-legacy">Signatures blocked by absent managers</td>
                  <td className="sp-tbl-haajri">Routed via WhatsApp. Approved in 12 seconds.</td>
                </tr>
                <tr>
                  <td className="sp-tbl-feat">File Submissions</td>
                  <td className="sp-tbl-legacy">Paper bills hoarded until the final Friday</td>
                  <td className="sp-tbl-haajri">Digitally loaded on field immediately with exact GPS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES GRID ── */}
      <section className="sp-grid-sec sp-bg-alt">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Comprehensive Toolkit</h4>
          <h2 className="sp-heading">Built to Safeguard <span>Liquidity</span></h2>
          <p className="sp-subtext text-center">
            Powerful financial utilities that seamlessly intertwine with the attendance mapping ecosystem.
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
          <h4 className="sp-eyebrow">Visual Tour</h4>
          <h2 className="sp-heading">The Financial <span>Workspace</span></h2>
          <div className="sp-gallery-grid">
            <div className="spg-img-wrap">
              <img src={IMGS.gal1} alt="Executive Boardroom" />
              <div className="spg-overlay"><h3>Executive Dashboards</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal2} alt="Currency Exchange" />
              <div className="spg-overlay"><h3>Real-Time Imprest Tracking</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal3} alt="Expense Software" />
              <div className="spg-overlay"><h3>Automated Chart of Accounts</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sp-faq-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Finance Insights</h4>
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
          <h2 className="sp-cta-title">Start Protecting Your Accounts Today.</h2>
          <p className="sp-cta-desc">
            Equip your enterprise with the definitive mechanism for closing the loop between field staff expenses and unyielding HR payroll tracking.
          </p>
          <button className="sp-btn-primary">Book the Financial Control Demo</button>
        </div>
      </section>

    </div>
  );
}
