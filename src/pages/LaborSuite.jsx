import React from 'react';
import './style.css'; // We'll create this CSS file
import Footer from '../components/Footer/Footer';
import BookADemo from '../components/Bookademo/Bookademo';

function LaborSuite() {
  return (
    <div className="page grid-bg">
      {/* HERO */}
      <div className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">⚙️ Haajri Platform · Labor Suite</div>
            <h1 className="hero-title">
              WORKER &<br />
              <span>EMPLOYEE</span>
              <br />
              MANAGEMENT
            </h1>
            <p className="hero-sub">
              End-to-end digital onboarding, biometric identity, wage configuration, and attendance
              lifecycle for every worker and employee across your sites. From Aadhaar verification to
              bank-ready payroll in one unified platform.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">⚡ Onboard Workers</button>
              <button className="btn-outline">View Workforce →</button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">3</div>
                <div className="hero-stat-label">Registration Modes</div>
              </div>
              <div>
                <div className="hero-stat-num">4</div>
                <div className="hero-stat-label">Profile Zones</div>
              </div>
              <div>
                <div className="hero-stat-num">100%</div>
                <div className="hero-stat-label">Aadhaar Verified</div>
              </div>
              <div>
                <div className="hero-stat-num">∞</div>
                <div className="hero-stat-label">Worker Capacity</div>
              </div>
              <div>
                <div className="hero-stat-num">0</div>
                <div className="hero-stat-label">Manual Errors</div>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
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
                LIVE WORKFORCE SNAPSHOT
              </div>
              {[
                { label: 'Total Registered Workers', val: '1,247', pct: 100, color: '#F5A623' },
                { label: 'Active Today', val: '1,089', pct: 87, color: '#22c55e' },
                { label: 'On Leave', val: '112', pct: 9, color: '#3b82f6' },
                { label: 'Inactive / Offboarded', val: '46', pct: 4, color: '#ef4444' },
              ].map((r, i) => (
                <div key={i} style={{ marginBottom: '1.1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{r.label}</span>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--white)',
                        fontFamily: 'JetBrains Mono',
                      }}
                    >
                      {r.val}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${r.pct}%`, background: r.color }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  ['Employees', '312'],
                  ['Workers', '935'],
                  ['Field Staff', '156'],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    style={{
                      flex: 1,
                      background: 'rgba(245,166,35,0.08)',
                      border: '1px solid rgba(245,166,35,0.18)',
                      borderRadius: 8,
                      padding: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: 'var(--gold)' }}>
                      {v}
                    </div>
                    <div
                      style={{
                        fontSize: '0.64rem',
                        color: 'var(--gray)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Strip
        items={[
          '3 Registration Channels',
          'Aadhaar UIDAI Verified',
          'Face Biometric ID',
          '4-Zone Profile Badge',
          'Automated Wage Calculation',
          'Bank-Linked Profiles',
        ]}
      />

      {/* REGISTRATION PIPELINE */}
      <div className="section">
        <div className="section-tag">// 01 — Onboarding Pipeline</div>
        <h2 className="section-title">THREE REGISTRATION CHANNELS</h2>
        <p className="section-desc">
          Three distinct intake paths converge into a single smart sorter that classifies each person as
          Employee or Worker and routes them to the correct profile schema with automatic validation.
        </p>
        <div className="cards-grid">
          {[
            {
              icon: '📱',
              title: 'Single via Mobile App',
              desc: 'Field supervisors register workers on-site in real time. The supervisor opens the app, fills basic details, captures face photographs, and enters Aadhaar — profile created instantly with GPS-tagged creation location.',
              tag: 'Field Registration',
              time: '~2 min',
              badge: 'Mobile',
            },
            {
              icon: '🖥️',
              title: 'Single via Admin Panel',
              desc: 'HR administrators perform individual registrations through the web dashboard with full form validation, document upload support, bank detail verification, and immediate wage assignment.',
              tag: 'Desk Registration',
              time: '~3 min',
              badge: 'Web Panel',
            },
            {
              icon: '📤',
              title: 'Bulk via Admin Panel',
              desc: 'Import hundreds of worker profiles simultaneously via structured CSV or Excel upload. The system validates each row, flags errors with line numbers, and commits only validated records in one batch.',
              tag: 'Mass Onboarding',
              time: '~15 min / 500',
              badge: 'Bulk Import',
            },
          ].map((c, i) => (
            <div className="card" key={i}>
              <div className="card-icon">{c.icon}</div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                <span className="card-tag">{c.tag}</span>
                <span
                  className="card-tag"
                  style={{
                    background: 'rgba(34,197,94,0.08)',
                    color: '#16a34a',
                    borderColor: 'rgba(34,197,94,0.2)',
                  }}
                >
                  {c.time}
                </span>
                <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>
                  {c.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="info-box">
          <div className="info-box-title">Smart Sort: Employee vs Worker Classification</div>
          <div className="info-box-text">
            Once a profile enters the pipeline, the system prompts classification as Employee (salaried,
            monthly payroll) or Worker (Haajri-based, daily wage). This classification determines the wage
            engine, policy rules, and compliance deduction profile applied to that individual throughout
            their lifecycle on the platform.
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* 4-ZONE PROFILE */}
      <div className="section section-alt">
        <div className="section-tag">// 02 — Digital Identity</div>
        <h2 className="section-title">THE 4-ZONE WORKER PROFILE BADGE</h2>
        <p className="section-desc">
          Every worker profile is structured into four distinct data zones that together form a complete,
          compliant digital identity — from biometric attendance to payroll disbursement.
        </p>
        <div className="cards-grid">
          {[
            {
              zone: 'Z1',
              label: 'Identity',
              icon: '🪪',
              title: 'Aadhaar + Biometric Face ID',
              desc: 'UIDAI Aadhaar number (12-digit), registered mobile, and 3 distinct face photographs captured at different angles for biometric attendance verification. Face ID mismatch auto-flags the attempt.',
              points: ['Aadhaar UIDAI verified', '3-angle face photos', 'Auto face-mismatch flag', 'Mobile OTP link'],
              color: '#F5A623',
            },
            {
              zone: 'Z2',
              label: 'Origin',
              icon: '🏠',
              title: 'Permanent Address & Native Origin',
              desc: 'Native village, permanent home address, district, state and pincode — critical for migrant worker documentation, labour law compliance, and emergency communication.',
              points: ['Native village record', 'District & State', 'Emergency contact', 'Migration tracking'],
              color: '#FFD166',
            },
            {
              zone: 'Z3',
              label: 'Financials',
              icon: '💳',
              title: 'Bank Details & Wage Structure',
              desc: 'Account number, IFSC code, bank branch, UPI ID, rate per Haajri, salary structure, applicable allowances — everything needed for automated payroll disbursement at month end.',
              points: ['Bank A/C + IFSC', 'Rate per Haajri', 'Salary components', 'Food allowance rate'],
              color: '#C97D10',
            },
            {
              zone: 'Z4',
              label: 'Custom',
              icon: '🔧',
              title: 'Configurable Operator Fields',
              desc: 'Freely configurable additional fields to capture site-specific, compliance-specific, or client-required worker data — skill certifications, safety training dates, contract expiry, etc.',
              points: ['Unlimited custom fields', 'Skill certifications', 'Contract dates', 'Department tagging'],
              color: '#8FA3B8',
            },
          ].map((z, i) => (
            <div className="card card-dark" key={i} style={{ borderTop: `3px solid ${z.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div
                  style={{
                    background: `${z.color}22`,
                    border: `1px solid ${z.color}44`,
                    borderRadius: 10,
                    width: 42,
                    height: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                  }}
                >
                  {z.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.58rem',
                      color: z.color,
                      fontFamily: 'JetBrains Mono',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    Zone {z.zone} — {z.label}
                  </div>
                  <div className="card-title" style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                    {z.title}
                  </div>
                </div>
              </div>
              <div className="card-desc" style={{ marginBottom: 12 }}>
                {z.desc}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {z.points.map((p, j) => (
                  <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '0.73rem', color: 'var(--gray)' }}>
                    <span style={{ color: z.color, fontSize: '0.6rem' }}>◆</span>
                    {p}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider divider-dark" />

      {/* WAGE ENGINE */}
      <div className="section section-alt">
        <div className="section-tag">// 03 — Haajri Wage Engine</div>
        <h2 className="section-title">AUTOMATED WAGE CALCULATION</h2>
        <p className="section-desc">
          Wages are calculated per Haajri (attendance unit) based on total hours logged. The engine handles
          all components — base, food, advances, deductions, and loans — in a single computation run.
        </p>
        <div className="two-col" style={{ marginTop: '2.5rem', gap: '2.5rem' }}>
          <div>
            <div className="kpi-row" style={{ marginTop: 0 }}>
              {[
                { val: '8.5', label: 'Hrs / Haajri (default)', change: 'Configurable', up: true },
                { val: '₹580', label: 'Avg Daily Rate', change: 'Auto from profile', up: true },
                { val: '26', label: 'Working Days / Month', change: 'Calendar driven', up: true },
                { val: '₹15', label: 'Food Allowance / Haajri', change: 'Location specific', up: true },
              ].map((k, i) => (
                <div className="kpi" key={i}>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-change ${k.up ? 'kpi-up' : 'kpi-down'}`}>→ {k.change}</div>
                </div>
              ))}
            </div>
            <div className="info-box" style={{ marginTop: '1.5rem' }}>
              <div className="info-box-title">Haajri Wage Formula</div>
              <div className="info-box-text mono" style={{ fontSize: '0.83rem', lineHeight: 1.8 }}>
                Gross = (Total Hours ÷ Hrs/Haajri) × Rate/Haajri
                <br />
                + Food Allowance per Haajri
                <br />− Worker Advances
                <br />− Loan EMI (if active)
                <br />− PF / ESIC / PT deductions
                <br />
                <strong style={{ color: 'var(--gold-dark)' }}>= Net Pay (Bank Disbursement)</strong>
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '1.2rem' }}>
              WAGE COMPONENT BREAKDOWN — SAMPLE WORKER
            </div>
            <div className="table-wrap" style={{ marginTop: 0 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Type</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Base Haajri Pay (26 days)', 'Earning', '₹15,080'],
                    ['Food Allowance (26 × ₹15)', 'Earning', '₹390'],
                    ['Overtime (4 hrs)', 'Earning', '₹274'],
                    ['Gross Total', '—', '₹15,744'],
                    ['Worker Advance', 'Deduction', '−₹1,200'],
                    ['Loan EMI', 'Deduction', '−₹500'],
                    ['PF (12%)', 'Compliance', '−₹1,809'],
                    ['ESIC (0.75%)', 'Compliance', '−₹118'],
                    ['Professional Tax', 'Compliance', '−₹200'],
                    ['Net Pay', 'FINAL', '₹11,917'],
                  ].map((r, i) => (
                    <tr
                      key={i}
                      style={{ fontWeight: r[0] === 'Net Pay' || r[0] === 'Gross Total' ? 700 : 400 }}
                    >
                      <td style={{ color: r[0] === 'Net Pay' ? 'var(--gold-dark)' : 'inherit' }}>{r[0]}</td>
                      <td>
                        <span
                          className={`badge ${
                            r[1] === 'Earning'
                              ? 'badge-green'
                              : r[1] === 'Deduction'
                              ? 'badge-red'
                              : r[1] === 'Compliance'
                              ? 'badge-blue'
                              : r[1] === 'FINAL'
                              ? 'badge-gold'
                              : ''
                          }`}
                        >
                          {r[1]}
                        </span>
                      </td>
                      <td
                        className="mono"
                        style={{
                          fontSize: '0.78rem',
                          color: r[1] === 'FINAL' ? 'var(--gold-dark)' : 'inherit',
                          fontWeight: r[1] === 'FINAL' ? 700 : 400,
                        }}
                      >
                        {r[2]}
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

      {/* WORKFORCE REGISTER */}
      <div className="section">
        <div className="section-tag">// 04 — Workforce Register</div>
        <h2 className="section-title">LIVE WORKFORCE REGISTER</h2>
        <p className="section-desc">
          Comprehensive real-time view of your entire workforce — status, location assignment,
          classification, wage rate, and attendance state — all in one filterable table.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Worker ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Department</th>
                <th>Location</th>
                <th>Status</th>
                <th>Rate/Haajri</th>
                <th>Attendance Today</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['WRK-001', 'Rajan Mehta', 'Worker', 'Production', 'Site A — Mumbai', 'Active', '₹580', 'Present', 'Jan 2023'],
                ['EMP-012', 'Priya Sharma', 'Employee', 'HR', 'HQ — Pune', 'Active', '₹1,200', 'Present', 'Mar 2022'],
                ['WRK-034', 'Anil Kumar', 'Worker', 'Maintenance', 'Site B — Nagpur', 'On Leave', '₹520', 'Absent', 'Jun 2023'],
                ['EMP-041', 'Vikram Nair', 'Employee', 'Operations', 'Site A — Mumbai', 'Active', '₹950', 'Present', 'Nov 2021'],
                ['WRK-089', 'Sunita Devi', 'Worker', 'Assembly', 'Site C — Nashik', 'Active', '₹490', 'Present', 'Feb 2024'],
                ['WRK-102', 'Mohammad Farooq', 'Worker', 'Loading', 'Site D — Aurangabad', 'Active', '₹510', 'Late', 'Aug 2023'],
                ['EMP-055', 'Kavitha Rao', 'Employee', 'Finance', 'HQ — Pune', 'Active', '₹1,100', 'Present', 'May 2022'],
                ['WRK-178', 'Deepak Yadav', 'Worker', 'Production', 'Site A — Mumbai', 'Inactive', '₹530', '—', 'Dec 2022'],
                ['WRK-203', 'Geeta Patil', 'Worker', 'Assembly', 'Site B — Nagpur', 'Active', '₹500', 'Present', 'Apr 2024'],
                ['EMP-067', 'Suresh Iyer', 'Employee', 'Safety', 'Site C — Nashik', 'Active', '₹880', 'Present', 'Jul 2022'],
              ].map((r, i) => (
                <tr key={i}>
                  <td>
                    <span className="mono" style={{ fontSize: '0.74rem', color: '#C97D10' }}>
                      {r[0]}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{r[1]}</td>
                  <td>
                    <span className={`badge ${r[2] === 'Employee' ? 'badge-blue' : 'badge-gold'}`}>{r[2]}</span>
                  </td>
                  <td style={{ fontSize: '0.78rem' }}>{r[3]}</td>
                  <td style={{ fontSize: '0.78rem' }}>{r[4]}</td>
                  <td>
                    <span
                      className={`badge ${
                        r[5] === 'Active' ? 'badge-green' : r[5] === 'On Leave' ? 'badge-orange' : 'badge-red'
                      }`}
                    >
                      {r[5]}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700, color: '#C97D10' }} className="mono">
                    {r[6]}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        r[7] === 'Present'
                          ? 'badge-green'
                          : r[7] === 'Late'
                          ? 'badge-orange'
                          : r[7] === 'Absent'
                          ? 'badge-red'
                          : ''
                      }`}
                    >
                      {r[7]}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{r[8]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="divider" />

      {/* LIFECYCLE */}
      <div className="section section-pale">
        <div className="section-tag">// 05 — Worker Lifecycle</div>
        <h2 className="section-title">COMPLETE WORKER LIFECYCLE MANAGEMENT</h2>
        <p className="section-desc">
          From first registration to final disbursement, every stage of a worker's lifecycle is tracked,
          documented, and auditable within the platform.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.2rem', marginTop: '2.5rem' }}>
          {[
            {
              icon: '📋',
              title: 'Onboarding & KYC',
              desc: 'Aadhaar verification, face enrollment, bank linking, wage assignment, location mapping.',
              stage: 'Stage 1',
            },
            {
              icon: '📍',
              title: 'Daily Attendance',
              desc: 'Geo-fenced biometric punching, shift assignment, multi-location support, exception flagging.',
              stage: 'Stage 2',
            },
            {
              icon: '📊',
              title: 'Payroll Processing',
              desc: 'Month-end wage computation with all deductions, advances, and compliance contributions.',
              stage: 'Stage 3',
            },
            {
              icon: '💸',
              title: 'Bank Disbursement',
              desc: 'Bank-format Excel generation, external processing, upload confirmation, ledger closure.',
              stage: 'Stage 4',
            },
            {
              icon: '📱',
              title: 'Salary Slip Delivery',
              desc: "Automated slip generation pushed to worker's mobile app immediately after payment.",
              stage: 'Stage 5',
            },
            {
              icon: '🗂️',
              title: 'Audit & Compliance',
              desc: 'Full immutable audit trail — every action, approval, and override permanently logged.',
              stage: 'Ongoing',
            },
          ].map((c, i) => (
            <div className="card" key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}>
                  {c.icon}
                </div>
                <span className="badge badge-gold">{c.stage}</span>
              </div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="callout" style={{ margin: '0 4rem 4rem' }}>
        <div className="callout-title">From 0 to Payroll-Ready in Under 5 Minutes</div>
        <div className="callout-text">
          Register a worker via mobile, assign location, configure wage — and they're immediately live in
          the attendance system, policy engine, and payroll pipeline. No spreadsheets. No manual
          hand-offs.
        </div>
        <button className="btn-primary" style={{ margin: '0 auto' }}>
          Start Onboarding →
        </button>
      </div>
      <BookADemo />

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

// Footer Component


export default LaborSuite;