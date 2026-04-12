import React from 'react';
import './style.css'; // We'll create this CSS file
import Footer from '../components/Footer/Footer';
import BookADemo from '../components/Bookademo/Bookademo';

function ProjectSuite() {
  return (
    <div className="page grid-bg">
      <div className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">💰 Haajri Platform · Project Suite</div>
            <h1 className="hero-title">
              FINANCIAL<br />
              <span>CONTROL</span>
              <br />
              CENTRE
            </h1>
            <p className="hero-sub">
              Imprest ledger loops, variable cost approval workflows, worker advance disbursements, and
              automated EMI loan recovery — every rupee tracked from allocation to final reconciliation.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">💸 New Imprest</button>
              <button className="btn-outline">View Ledger →</button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">5</div>
                <div className="hero-stat-label">Finance Modules</div>
              </div>
              <div>
                <div className="hero-stat-num">90%</div>
                <div className="hero-stat-label">Exhaustion Trigger</div>
              </div>
              <div>
                <div className="hero-stat-num">EMI</div>
                <div className="hero-stat-label">Auto Loan Recovery</div>
              </div>
              <div>
                <div className="hero-stat-num">0</div>
                <div className="hero-stat-label">Unreconciled Advances</div>
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                background: 'rgba(245,166,35,0.06)',
                border: '1px solid rgba(245,166,35,0.2)',
                borderRadius: 20,
                padding: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'Bebas Neue',
                  fontSize: '0.85rem',
                  color: 'var(--gold)',
                  letterSpacing: '0.15em',
                  marginBottom: '1.2rem',
                }}
              >
                FINANCIAL DASHBOARD — MARCH 2025
              </div>
              {[
                { label: 'Total Imprest Allocated', val: '₹8,50,000', color: '#F5A623' },
                { label: 'Total Expenditure', val: '₹6,22,400', color: '#ef4444' },
                { label: 'Available Balance', val: '₹2,27,600', color: '#22c55e' },
                { label: 'Pending Approvals (VC)', val: '₹14,800', color: '#3b82f6' },
                { label: 'Worker Advances Outstanding', val: '₹32,500', color: '#8b5cf6' },
                { label: 'Active Loans (6 workers)', val: '₹1,15,000', color: '#f59e0b' },
              ].map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(245,166,35,0.08)',
                  }}
                >
                  <span style={{ fontSize: '0.76rem', color: 'var(--gray)' }}>{r.label}</span>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: r.color,
                      fontFamily: 'JetBrains Mono',
                    }}
                  >
                    {r.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Strip
        items={[
          'Imprest Ledger Loop',
          'Bill-Photo Verification',
          'Advance Ledger Linking',
          'EMI Auto-Deduction',
          'Carry-Forward Mechanics',
          'Bank-Linked Reconciliation',
        ]}
      />

      {/* IMPREST LOOP */}
      <div className="section">
        <div className="section-tag">// 01 — Imprest Management</div>
        <h2 className="section-title">THE IMPREST LEDGER LOOP</h2>
        <p className="section-desc">
          A self-contained, five-stage cash management loop that controls, tracks, verifies, and
          reconciles every imprest allocation across all sites — with a built-in exhaustion trigger
          preventing runaway spending.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            marginTop: '2.5rem',
          }}
        >
          {[
            {
              num: '1',
              icon: '🏗️',
              title: 'Setup',
              body: 'Admin creates specific Imprest allocations via the Admin Panel, mapped to individual locations. Allocation amount, purpose, and validity period are set upfront.',
              detail: 'Location-mapped allocation',
            },
            {
              num: '2',
              icon: '📊',
              title: 'Exhaustion Trigger',
              body: 'The system continuously tracks expenditure. Workers / supervisors can only request replenishment via the APP once 90% of the imprest is exhausted.',
              detail: '90% threshold gate',
            },
            {
              num: '3',
              icon: '📸',
              title: 'Daily Expense Logging',
              body: 'Supervisor adds site expenses from the APP on a daily basis — water, groceries, fuel, emergency items — each entry requires a photographed bill receipt.',
              detail: 'Bill photo mandatory',
            },
            {
              num: '4',
              icon: '✅',
              title: 'Verification Check',
              body: 'Admin reviews and accepts or rejects each expense item strictly on the basis of the uploaded physical bill image. No bill = no approval.',
              detail: 'Bill-gated approval',
            },
            {
              num: '5',
              icon: '💳',
              title: 'Final Deduction',
              body: 'Once explicitly accepted, the money is definitively deducted from the imprest ledger. Rejected items are returned to pending with a reason note.',
              detail: 'Immutable deduction',
            },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                flex: '1',
                minWidth: 180,
                background: 'var(--navy)',
                border: '1px solid rgba(245,166,35,0.18)',
                borderRadius: 12,
                padding: '1.4rem',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  left: 16,
                  background: 'var(--gold)',
                  color: 'var(--navy)',
                  fontFamily: 'Bebas Neue',
                  fontSize: '1.1rem',
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.num}
              </div>
              <div style={{ fontSize: '1.6rem', marginBottom: 8, marginTop: 6 }}>{s.icon}</div>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--gold-light)',
                  marginBottom: 6,
                }}
              >
                {s.title}
              </div>
              <div
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--gray)',
                  lineHeight: 1.6,
                  marginBottom: 8,
                }}
              >
                {s.body}
              </div>
              <div
                style={{
                  fontSize: '0.63rem',
                  color: 'var(--gold)',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                {s.detail}
              </div>
            </div>
          ))}
        </div>
        <div className="info-box">
          <div className="info-box-title">Why the 90% Rule?</div>
          <div className="info-box-text">
            The exhaustion trigger prevents the practice of waiting until complete depletion to request
            more funds — which can stall site operations. By triggering at 90%, there's always a buffer
            for ongoing expenses while replenishment is being processed and approved.
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* VARIABLE COSTS & ADVANCES */}
      <div className="section section-alt">
        <div className="section-tag">// 02 — Variable Costs & Advances</div>
        <h2 className="section-title">SITE VARIABLE COSTS & WORKER ADVANCES</h2>
        <p className="section-desc">
          Two distinct financial instruments managed on the same platform — site-level variable
          expenditures logged by supervisors, and individual worker advances disbursed daily and
          auto-reconciled at payroll.
        </p>
        <div className="two-col" style={{ marginTop: '2.5rem' }}>
          <div>
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.2rem',
                color: 'var(--gold)',
                marginBottom: '1.2rem',
                borderBottom: '2px solid rgba(245,166,35,0.25)',
                paddingBottom: 8,
              }}
            >
              VARIABLE COST WORKFLOW
            </div>
            <div className="timeline timeline-dark">
              {[
                {
                  t: 'Site VC Logging',
                  b: 'Supervisors use the mobile APP to instantly log all external purchases — water, groceries, food, emergency medical items, repair materials.',
                  meta: 'App → Real-time sync',
                },
                {
                  t: 'Central VC Queue',
                  b: 'All variable costs raised are pushed to a central approval list. Admin sees all VCs across all locations, filterable by day, location, and category.',
                  meta: 'Admin Panel → Filter',
                },
                {
                  t: 'Line-item Approval',
                  b: 'Admin approves or rejects each individual VC line item. Can bulk-approve same-category items or selectively reject suspicious entries.',
                  meta: 'Accept / Reject',
                },
                {
                  t: 'Daily Cost Report',
                  b: 'Approved VCs automatically populate daily, weekly, and monthly cost reports per location — no manual entry or consolidation needed.',
                  meta: 'Auto-consolidated report',
                },
              ].map((t, i) => (
                <div className="timeline-item timeline-dark" key={i}>
                  <div className="timeline-title">{t.t}</div>
                  <div className="timeline-body">{t.b}</div>
                  <div className="timeline-meta">{t.meta}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.2rem',
                color: 'var(--gold)',
                marginBottom: '1.2rem',
                borderBottom: '2px solid rgba(245,166,35,0.25)',
                paddingBottom: 8,
              }}
            >
              WORKER ADVANCE SYSTEM
            </div>
            <div className="timeline timeline-dark">
              {[
                {
                  t: 'Direct Disbursement',
                  b: 'Supervisors distribute cash advances directly to individual workers on-site on a daily basis. Amount and date recorded at time of disbursement.',
                  meta: 'On-site cash disbursement',
                },
                {
                  t: 'Unique ID Ledger Link',
                  b: "Each advance is digitally tied to the worker's unique ID — creating an individual advance ledger that accumulates across the month.",
                  meta: 'Worker ID ↔ Advance ledger',
                },
                {
                  t: 'Wage Reconciliation',
                  b: 'At month-end payroll computation, all accumulated advances for each worker are automatically deducted from their gross wage — zero manual entry.',
                  meta: 'Auto-deducted at payroll',
                },
                {
                  t: 'Advance Balance Report',
                  b: "Supervisors and admins can view each worker's outstanding advance balance at any point in the month — preventing over-disbursement.",
                  meta: 'Real-time balance view',
                },
              ].map((t, i) => (
                <div className="timeline-item timeline-dark" key={i}>
                  <div className="timeline-title">{t.t}</div>
                  <div className="timeline-body">{t.b}</div>
                  <div className="timeline-meta">{t.meta}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2.5rem' }}>
          <div
            style={{
              fontFamily: 'Bebas Neue',
              fontSize: '1.1rem',
              color: 'var(--white)',
              marginBottom: '1rem',
            }}
          >
            VARIABLE COST CATEGORIES
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              '💧 Water Supply',
              '🛒 Groceries',
              '🍱 Food / Meals',
              '⚕️ Medical Emergency',
              '⛽ Fuel',
              '🔧 Repair Materials',
              '🚗 Transport',
              '🧹 Cleaning Supplies',
              '🔌 Utilities',
              '📦 Misc. Supplies',
            ].map((c) => (
              <div
                key={c}
                style={{
                  background: 'rgba(245,166,35,0.08)',
                  border: '1px solid rgba(245,166,35,0.18)',
                  borderRadius: 8,
                  padding: '6px 14px',
                  fontSize: '0.76rem',
                  color: 'var(--gold-light)',
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider divider-dark" />

      {/* LOAN ENGINE */}
      <div className="section section-alt">
        <div className="section-tag">// 03 — Loan Management</div>
        <h2 className="section-title">AUTOMATED LOAN DISBURSEMENT & RECOVERY</h2>
        <p className="section-desc">
          Structured loan management for workers — from targeted disbursement to automated EMI recovery
          — with carry-forward flexibility that adapts to changing financial circumstances.
        </p>
        <div className="two-col">
          <div>
            <div
              className="kpi-row"
              style={{ marginTop: '1.5rem', gridTemplateColumns: '1fr 1fr' }}
            >
              {[
                {
                  val: '₹',
                  label: 'Targeted disbursement per worker profile',
                  change: 'Linked to unique ID',
                },
                {
                  val: 'EMI',
                  label: 'Auto monthly instalment deduction',
                  change: 'Equated monthly',
                },
                {
                  val: '→',
                  label: 'Carry-forward to any future month',
                  change: 'Partial or full',
                },
                {
                  val: '∞',
                  label: 'No hard limit on concurrent active loans',
                  change: 'Per worker',
                },
              ].map((k, i) => (
                <div className="kpi" key={i}>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className="kpi-change kpi-up">→ {k.change}</div>
                </div>
              ))}
            </div>
            <div className="info-box info-box-dark" style={{ marginTop: '1.5rem' }}>
              <div className="info-box-title">Carry-Forward Mechanics</div>
              <div className="info-box-text">
                Built-in flexibility to carry forward specific loan balances upon approval. Push partial
                or full amounts seamlessly to any selected future month — without disrupting current
                payroll cycles or resetting EMI schedules.
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1rem',
                color: 'var(--gold)',
                marginBottom: '1.2rem',
              }}
            >
              LOAN REGISTER — ACTIVE LOANS
            </div>
            <div className="table-wrap" style={{ marginTop: 0 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Worker</th>
                    <th>Loan Amt</th>
                    <th>EMI / Mo</th>
                    <th>Months Left</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Rajan M.', '₹12,000', '₹1,500', '8', 'Active'],
                    ['Anil K.', '₹8,000', '₹1,000', '8', 'Active'],
                    ['Sunita D.', '₹5,000', '₹833', '6', 'Active'],
                    ['Deepak Y.', '₹20,000', '₹2,000', '10', 'Active'],
                    ['Geeta P.', '₹6,000', '₹750', '8', 'Active'],
                    ['Farooq M.', '₹15,000', '₹1,500', 'Carry-Fwd', 'Hold'],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{r[0]}</td>
                      <td className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                        {r[1]}
                      </td>
                      <td className="mono" style={{ fontSize: '0.76rem' }}>
                        {r[2]}
                      </td>
                      <td className="mono" style={{ fontSize: '0.76rem' }}>
                        {r[3]}
                      </td>
                      <td>
                        <span
                          className={`badge ${r[4] === 'Active' ? 'badge-green' : 'badge-orange'}`}
                        >
                          {r[4]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* FINANCIAL REGISTER */}
      <div className="section">
        <div className="section-tag">// 04 — Site Financial Overview</div>
        <h2 className="section-title">SITE-WISE FINANCIAL REGISTER</h2>
        <p className="section-desc">
          Real-time financial health across all active sites — imprest utilisation, variable costs,
          pending approvals, outstanding advances, and active loan exposure in one view.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Site</th>
                <th>Imprest Alloc.</th>
                <th>Spent</th>
                <th>Remaining</th>
                <th>% Used</th>
                <th>Pending VCs</th>
                <th>Advances O/S</th>
                <th>Active Loans</th>
                <th>Alert</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Mumbai — Site A', '₹2,00,000', '₹1,84,000', '₹16,000', '92%', '₹3,200', '₹12,500', '3', 'HIGH'],
                ['Nagpur — Site B', '₹1,50,000', '₹98,000', '₹52,000', '65%', '₹1,800', '₹8,200', '1', 'OK'],
                ['Pune — HQ', '₹80,000', '₹61,000', '₹19,000', '76%', '₹0', '₹0', '0', 'OK'],
                ['Nashik — Site C', '₹1,20,000', '₹1,14,000', '₹6,000', '95%', '₹5,400', '₹4,800', '2', 'CRITICAL'],
                ['Konkan — Field', '₹60,000', '₹38,000', '₹22,000', '63%', '₹600', '₹2,100', '0', 'OK'],
                ['Aurangabad — B', '₹1,80,000', '₹1,32,000', '₹48,000', '73%', '₹4,000', '₹4,900', '0', 'OK'],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{r[0]}</td>
                  <td className="mono" style={{ fontSize: '0.77rem', fontWeight: 700 }}>
                    {r[1]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.77rem' }}>
                    {r[2]}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        parseInt(r[3].replace(/[₹,]/g, '')) < 20000 ? 'badge-red' : 'badge-green'
                      }`}
                    >
                      {r[3]}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        parseInt(r[4]) >= 90
                          ? 'badge-red'
                          : parseInt(r[4]) >= 75
                          ? 'badge-orange'
                          : 'badge-green'
                      }`}
                    >
                      {r[4]}
                    </span>
                  </td>
                  <td
                    className="mono"
                    style={{ fontSize: '0.77rem', color: r[5] !== '₹0' ? '#d97706' : 'inherit' }}
                  >
                    {r[5]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.77rem' }}>
                    {r[6]}
                  </td>
                  <td>
                    <span className="badge badge-gold">{r[7]}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        r[8] === 'CRITICAL'
                          ? 'badge-red'
                          : r[8] === 'HIGH'
                          ? 'badge-orange'
                          : 'badge-green'
                      }`}
                    >
                      {r[8]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <BookADemo />
      </div>

      {/* <Footer /> */}
    </div>
  );
}

// Strip Component
function Strip({ items }) {
  return (
    <div className="strip">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <span className="strip-item">{item}</span>
          {i < items.length - 1 && <span className="strip-sep">✦</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

export default ProjectSuite;