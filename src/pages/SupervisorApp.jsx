import React from 'react';
import './style.css'; // We'll create this CSS file
import Footer from '../components/Footer/Footer';
import BookADemo from '../components/Bookademo/Bookademo';

function SupervisorApp() {
  return (
    <div className="page grid-bg">
      <div className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">📱 Haajri Platform · Supervisor Mobile App</div>
            <h1 className="hero-title">
              SUPERVISOR<br />
              <span>MOBILE</span>
              <br />
              COMMAND
            </h1>
            <p className="hero-sub">
              The full power of the Haajri platform in a supervisor's pocket — geo-attendance marking,
              expense logging, advance disbursement, worker registration, and real-time exception
              management all from a single mobile application available on iOS and Android.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">📲 Download for iOS</button>
              <button className="btn-outline">Android →</button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">iOS</div>
                <div className="hero-stat-label">& Android</div>
              </div>
              <div>
                <div className="hero-stat-num">GPS</div>
                <div className="hero-stat-label">Geo-Attendance</div>
              </div>
              <div>
                <div className="hero-stat-num">RT</div>
                <div className="hero-stat-label">Real-Time Sync</div>
              </div>
              <div>
                <div className="hero-stat-num">7</div>
                <div className="hero-stat-label">Core Modules</div>
              </div>
              <div>
                <div className="hero-stat-num">∞</div>
                <div className="hero-stat-label">Workers Managed</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem' }}>
            <div className="phone-frame">
              <div className="phone-notch" />
              <div
                className="phone-screen"
                style={{
                  background: 'var(--navy)',
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    background: 'var(--gold)',
                    borderRadius: 6,
                    padding: '5px 8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Bebas Neue',
                      fontSize: '0.8rem',
                      color: 'var(--navy)',
                    }}
                  >
                    HAAJRI SUPERVISOR
                  </span>
                  <span
                    style={{
                      fontSize: '0.55rem',
                      background: 'rgba(0,0,0,0.15)',
                      borderRadius: 4,
                      padding: '2px 6px',
                      color: 'var(--navy)',
                      fontWeight: 700,
                    }}
                  >
                    LIVE
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    borderRadius: 6,
                    padding: '8px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.55rem',
                      color: 'var(--gold)',
                      fontWeight: 700,
                    }}
                  >
                    SITE A — TODAY
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    {[
                      ['28', 'Present'],
                      ['3', 'Absent'],
                      ['2', 'Late'],
                    ].map(([v, l]) => (
                      <div key={l} style={{ textAlign: 'center' }}>
                        <div
                          style={{
                            fontFamily: 'Bebas Neue',
                            fontSize: '1.2rem',
                            color: 'var(--gold)',
                          }}
                        >
                          {v}
                        </div>
                        <div style={{ fontSize: '0.48rem', color: 'var(--gray)' }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {['Rajan M.', 'Priya S.', 'Anil K.', 'Vikram N.', 'Sunita D.'].map((n, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '4px 6px',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 5,
                      border: '1px solid rgba(245,166,35,0.08)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.58rem',
                        color: 'var(--white)',
                        fontWeight: 600,
                      }}
                    >
                      {n}
                    </div>
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: i === 2 ? '#ef4444' : i === 4 ? '#f59e0b' : '#22c55e',
                      }}
                    />
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                  {['📸 VC', '💵 ADV', '⚠️ EXC', '👤 REG'].map((btn) => (
                    <div
                      key={btn}
                      style={{
                        flex: 1,
                        background: 'rgba(245,166,35,0.1)',
                        border: '1px solid rgba(245,166,35,0.2)',
                        borderRadius: 5,
                        padding: '5px 2px',
                        textAlign: 'center',
                        fontSize: '0.46rem',
                        color: 'var(--gold-light)',
                        fontWeight: 700,
                      }}
                    >
                      {btn}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.2)',
                    borderRadius: 5,
                    padding: '5px 6px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.52rem',
                      color: '#f87171',
                      fontWeight: 700,
                    }}
                  >
                    ⚠ 2 EXCEPTIONS PENDING
                  </div>
                  <div
                    style={{
                      fontSize: '0.46rem',
                      color: 'var(--gray)',
                      marginTop: 1,
                    }}
                  >
                    Tap to review and approve
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['📍', 'GPS Live'],
                ['🔒', 'Face ID'],
                ['⚡', 'Real-time'],
                ['☁️', 'Auto-sync'],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  style={{
                    background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    borderRadius: 10,
                    padding: '12px 14px',
                    textAlign: 'center',
                    width: 80,
                  }}
                >
                  <div style={{ fontSize: '1.3rem' }}>{icon}</div>
                  <div
                    style={{
                      fontSize: '0.62rem',
                      color: 'var(--gold-light)',
                      fontWeight: 700,
                      marginTop: 3,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Strip
        items={[
          'Face ID Biometric Punch',
          'GPS Geofence Verified',
          'Offline Mode Supported',
          'Bill Photo Upload',
          'Real-Time Admin Sync',
          'Salary Slip View',
        ]}
      />

      {/* APP MODULES */}
      <div className="section">
        <div className="section-tag">// 01 — App Modules</div>
        <h2 className="section-title">7 SUPERVISOR COMMAND MODULES</h2>
        <p className="section-desc">
          Every function a site supervisor needs is packed into a single, intuitive mobile interface —
          from attendance to payroll. All data syncs in real time with the central admin panel.
        </p>
        <div className="cards-grid">
          {[
            {
              icon: '👆',
              title: 'Geo-Attendance Punching',
              desc: 'Mark worker attendance with GPS geofence verification and Face ID biometric confirmation. Outdoor punches create approval queue items; indoor punches auto-approve.',
              tag: 'Core',
              detail: 'Face + GPS + Timestamp',
            },
            {
              icon: '📸',
              title: 'Variable Cost Logging',
              desc: 'Instantly log all site variable costs with mandatory bill photo upload. Categories include water, food, medical, fuel, and repair materials — each with amount and description.',
              tag: 'Finance',
              detail: 'Bill photo mandatory',
            },
            {
              icon: '💵',
              title: 'Advance Disbursement',
              desc: 'Record cash advances given to individual workers on-site daily. Each entry is linked to the worker\'s unique ID for automatic wage reconciliation at month-end.',
              tag: 'Finance',
              detail: 'Worker ID linked',
            },
            {
              icon: '🚨',
              title: 'Exception Reporting',
              desc: 'Submit missed punch regularisations, report outdoor field staff locations, log repairing work time — all route to manager approval queue with photo evidence.',
              tag: 'Exceptions',
              detail: 'Photo evidence required',
            },
            {
              icon: '👤',
              title: 'Worker Registration',
              desc: 'Register new workers directly from the field — enter basic details, capture 3-angle face photos, input Aadhaar, assign to location. Profile is live immediately.',
              tag: 'Onboarding',
              detail: 'Instant activation',
            },
            {
              icon: '📊',
              title: 'Daily Attendance Dashboard',
              desc: 'Real-time view of present, absent, late, and exception workers at your assigned location. Filter by shift, department, or attendance status with one tap.',
              tag: 'Reports',
              detail: 'Live filtered view',
            },
            {
              icon: '📋',
              title: 'Salary Slip Access',
              desc: 'View and download detailed salary slips for all workers under your supervision once payroll is disbursed. Slips show full earnings, deductions, and net pay breakdown.',
              tag: 'Payroll',
              detail: 'Post-disbursement access',
            },
          ].map((c, i) => (
            <div className="card" key={i}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '0.9rem',
                }}
              >
                <div className="card-icon" style={{ marginBottom: 0 }}>
                  {c.icon}
                </div>
                <span className="badge badge-gold">{c.tag}</span>
              </div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: '0.64rem',
                  color: 'var(--gold-dark)',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 600,
                }}
              >
                {c.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* DAILY WORKFLOW */}
      <div className="section section-alt">
        <div className="section-tag">// 02 — Daily Supervisor Workflow</div>
        <h2 className="section-title">THE SUPERVISOR'S DAILY ROUTINE IN THE APP</h2>
        <p className="section-desc">
          A structured daily workflow built into the app's UX ensures nothing critical gets missed — from
          morning attendance run to end-of-day exception resolution.
        </p>
        <div className="two-col">
          <div>
            <div className="timeline timeline-dark">
              {[
                {
                  t: 'Morning Attendance Run (07:45 – 08:30)',
                  b: 'Supervisor opens app at site. GPS verifies location. Tap each worker → Face ID captures and confirms → Geo-punch registered. System flags any face mismatch or out-of-boundary punch immediately.',
                  meta: 'Target: 100% of roster marked by 08:30',
                },
                {
                  t: 'Exception Queue Review (09:00)',
                  b: 'Check exceptions panel — any pending miss punches, face mismatches, or out-of-boundary alerts from the morning run. Submit regularisation requests with photo evidence.',
                  meta: 'Clear queue before mid-morning',
                },
                {
                  t: 'Variable Cost Logging (Throughout day)',
                  b: 'As site expenses occur — water delivery, grocery purchase, medical supplies — log them instantly with bill photo. Entries sync to admin panel in real time for approval.',
                  meta: 'Log at point of purchase',
                },
                {
                  t: 'Advance Disbursements (As requested)',
                  b: 'Workers requesting cash advances — tap advance disbursement, enter worker ID (auto-suggests from roster), enter amount. Records instantly against their ledger.',
                  meta: 'Real-time ledger update',
                },
                {
                  t: 'Afternoon Head Count (13:00)',
                  b: 'Quick attendance recheck for post-lunch session. Flag any workers who haven\'t returned. Log field staff who have left site for outdoor tasks.',
                  meta: 'Verify post-lunch presence',
                },
                {
                  t: 'End-of-Day Wrap (17:00 – 17:30)',
                  b: 'Review day summary — present/absent count, unresolved exceptions, pending VC approvals, daily advance total. Submit any outstanding exceptions before end of business.',
                  meta: 'Zero unresolved items target',
                },
              ].map((s, i) => (
                <div className="timeline-item timeline-dark" key={i}>
                  <div className="timeline-title">{s.t}</div>
                  <div className="timeline-body">{s.b}</div>
                  <div className="timeline-meta">{s.meta}</div>
                </div>
              ))}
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
              SUPERVISOR PERFORMANCE DASHBOARD
            </div>
            <div className="kpi-row" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '1rem' }}>
              {[
                {
                  val: '98%',
                  label: 'Attendance Marking Rate',
                  change: 'This week',
                  up: true,
                },
                {
                  val: '4',
                  label: 'Avg Exceptions/Day',
                  change: 'Within threshold',
                  up: true,
                },
                {
                  val: '₹2.4K',
                  label: 'Daily VC Avg — Site A',
                  change: 'Within budget',
                  up: true,
                },
                {
                  val: '1.2H',
                  label: 'Avg Morning Run Time',
                  change: 'For 30 workers',
                  up: false,
                },
              ].map((k, i) => (
                <div className="kpi" key={i}>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-change ${k.up ? 'kpi-up' : 'kpi-down'}`}>
                    → {k.change}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <div
                style={{
                  fontFamily: 'Bebas Neue',
                  fontSize: '1rem',
                  color: 'var(--gold)',
                  marginBottom: '1rem',
                }}
              >
                OFFLINE MODE CAPABILITY
              </div>
              <div className="rule-card">
                <div className="rule-header">
                  <span className="rule-icon">📵</span>
                  <div className="rule-title">Works Without Internet</div>
                </div>
                <div className="rule-body">
                  Attendance punches, VC entries, and advance records are stored locally when offline and
                  automatically sync to the server when connectivity is restored — ensuring operations
                  never stop even in low-signal remote sites.
                </div>
                <div className="rule-val" style={{ fontSize: '1.1rem' }}>
                  LOCAL → SYNC ON CONNECT
                </div>
              </div>
            </div>
            <div style={{ marginTop: '1.2rem' }}>
              <div className="rule-card">
                <div className="rule-header">
                  <span className="rule-icon">🔔</span>
                  <div className="rule-title">Push Notification Alerts</div>
                </div>
                <div className="rule-body">
                  Supervisors receive instant push notifications for: VC rejection by admin, exception
                  approval, imprest reaching 90% threshold, and workers flagged in the Not Marking Alert
                  list.
                </div>
                <div className="rule-val" style={{ fontSize: '1.1rem' }}>
                  REAL-TIME ALERTS
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider divider-dark" />

      {/* SALARY SLIP & DISBURSEMENT */}
      <div className="section section-alt">
        <div className="section-tag">// 03 — Disbursement & Transparency</div>
        <h2 className="section-title">FINAL DISBURSEMENT & ECOSYSTEM LOOP</h2>
        <p className="section-desc">
          The ecosystem closes the loop: bank processing, ledger closure, and automated salary slip
          delivery to every worker's mobile — ensuring total payroll transparency.
        </p>
        <div className="three-col" style={{ marginTop: '2.5rem' }}>
          {[
            {
              icon: '📤',
              title: 'Bank Sheet Reconciliation',
              desc: 'After external bank payment processing is complete, the finalised bank sheet is uploaded back into the Haajri system. This triggers the ledger closure process.',
              steps: [
                'Export bank format Excel',
                'Process via external bank',
                'Upload processed sheet back',
                'System reads and validates',
              ],
            },
            {
              icon: '📒',
              title: 'Automatic Ledger Closing',
              desc: 'The system reads the uploaded bank sheet and definitively marks all associated salaries as PAID in the ledger — creating an immutable permanent record.',
              steps: [
                'Salary marked as PAID',
                'Loan EMIs reconciled',
                'Advance balances zeroed',
                'Compliance deductions logged',
              ],
            },
            {
              icon: '📱',
              title: 'Worker Salary Slip Delivery',
              desc: 'The upload triggers instant generation and delivery of personalised salary slips to every worker and employee\'s mobile app — full transparency, zero paperwork.',
              steps: [
                'Auto-generated salary slip',
                "Pushed to worker's app",
                'Breakdown: earnings + deductions',
                'Downloadable as PDF',
              ],
            },
          ].map((c, i) => (
            <div className="card" key={i} style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{c.icon}</div>
              <div className="card-title" style={{ fontSize: '1rem' }}>
                {c.title}
              </div>
              <div className="card-desc" style={{ marginBottom: '1rem' }}>
                {c.desc}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {c.steps.map((s, j) => (
                  <div
                    key={j}
                    style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      fontSize: '0.73rem',
                      color: '#5A7088',
                    }}
                  >
                    <span style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>◆</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* PLATFORM SYNTHESIS */}
      <div className="section">
        <div className="section-tag">// 04 — Platform Architecture</div>
        <h2 className="section-title">THE LIVING OPERATIONAL ECOSYSTEM</h2>
        <p className="section-desc">
          All five suites operate within a singular harmonised brain. From the first geofenced identity
          scan through hundreds of attendance permutations, automated penalty rules, and financial
          deductions — the living blueprint guarantees an immutable, fully compliant ledger every time.
        </p>
        <div className="arch-stack" style={{ maxWidth: '100%' }}>
          {[
            {
              num: '5',
              title: 'The Automated Brain',
              sub: 'Policy Engine & Compliance Layer — Late rules, early-out accumulation, half-day logic, PF/ESIC/PT, bank export',
              tag: 'Compliance AI Pipeline',
            },
            {
              num: '4',
              title: 'Financial Arteries',
              sub: 'Imprest Ledger Loop, Variable Costs, Worker Advances, Automated Loan EMI Recovery',
              tag: 'Project Suite',
            },
            {
              num: '3',
              title: 'The Daily Pulse',
              sub: 'Complex Attendance Permutations (5 modes), Exception & Error Ledger, Freeze Mechanism, 5 Report Formats',
              tag: 'Workflow Intelligence',
            },
            {
              num: '2',
              title: 'Population',
              sub: 'Worker & Employee Onboarding (3 channels), 4-Zone Profile Badge, Biometric Enrollment, Wage Configuration',
              tag: 'Labor Suite',
            },
            {
              num: '1',
              title: 'Foundation',
              sub: 'Location & Rulebook Setup — Site definition, Geofencing, 6 rulebook modules, Shift & holiday calendars',
              tag: 'Factory Suite',
            },
          ].map((l, i) => (
            <div className="arch-layer" key={i}>
              <div className="arch-layer-num">{l.num}</div>
              <div className="arch-layer-body">
                <div className="arch-layer-title">{l.title}</div>
                <div className="arch-layer-sub">{l.sub}</div>
                <div className="arch-layer-tag">{l.tag}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="metrics-row" style={{ marginTop: '2.5rem' }}>
          {[
            {
              val: '5',
              label: 'Architecture Layers',
              trend: 'Foundation → Brain',
            },
            {
              val: 'GPS',
              label: 'Geofenced Identity',
              trend: 'Every punch verified',
            },
            {
              val: '∞',
              label: 'Attendance Permutations',
              trend: 'All scenarios covered',
            },
            {
              val: '4',
              label: 'Compliance Deductions',
              trend: 'PF, ESIC, PT, MLW',
            },
            {
              val: '0',
              label: 'Manual Calc Steps',
              trend: 'Fully automated',
            },
            {
              val: '1',
              label: 'Unified Platform',
              trend: 'All modules harmonised',
            },
          ].map((m, i) => (
            <div className="metric" key={i}>
              <div className="metric-val">{m.val}</div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-trend">→ {m.trend}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* WORKER TRANSPARENCY TABLE */}
      <div className="section section-pale">
        <div className="section-tag">// 05 — Worker Payroll Transparency</div>
        <h2 className="section-title">WORKER SALARY SLIP REGISTER — MARCH 2025</h2>
        <p className="section-desc">
          Full payroll register with individual worker breakdowns visible in the mobile app — gross
          earnings, all deductions, and net disbursement per worker.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Worker ID</th>
                <th>Name</th>
                <th>Days Present</th>
                <th>Haajris</th>
                <th>Base Pay</th>
                <th>Food Allow.</th>
                <th>Advances</th>
                <th>Loan EMI</th>
                <th>PF</th>
                <th>ESIC</th>
                <th>PT</th>
                <th>Net Pay</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['WRK-001', 'Rajan M.', '26', '25.5', '₹14,790', '₹383', '₹1,200', '₹1,500', '₹1,774', '₹111', '₹200', '₹10,388', 'PAID'],
                ['WRK-034', 'Anil K.', '22', '21.5', '₹11,180', '₹323', '₹0', '₹1,000', '₹1,341', '₹84', '₹200', '₹8,878', 'PAID'],
                ['EMP-012', 'Priya S.', '26', '26.0', '₹31,200', '₹0', '₹0', '₹0', '₹3,744', '₹234', '₹200', '₹27,022', 'PAID'],
                ['WRK-089', 'Sunita D.', '25', '24.0', '₹11,760', '₹360', '₹500', '₹833', '₹1,411', '₹88', '₹200', '₹9,088', 'PAID'],
                ['WRK-102', 'Farooq M.', '24', '23.5', '₹11,985', '₹353', '₹800', '₹0', '₹1,438', '₹90', '₹200', '₹9,810', 'PAID'],
                ['EMP-041', 'Vikram N.', '26', '26.0', '₹24,700', '₹0', '₹0', '₹2,000', '₹2,964', '₹185', '₹200', '₹19,351', 'PAID'],
                ['WRK-203', 'Geeta P.', '23', '22.5', '₹11,025', '₹338', '₹300', '₹750', '₹1,323', '₹83', '₹200', '₹8,707', 'PAID'],
              ].map((r, i) => (
                <tr key={i}>
                  <td>
                    <span className="mono" style={{ fontSize: '0.72rem', color: '#C97D10' }}>
                      {r[0]}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{r[1]}</td>
                  <td className="mono" style={{ fontSize: '0.76rem', textAlign: 'center' }}>
                    {r[2]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem', textAlign: 'center' }}>
                    {r[3]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem' }}>
                    {r[4]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem' }}>
                    {r[5]}
                  </td>
                  <td
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      color: r[6] !== '₹0' ? '#ef4444' : 'inherit',
                    }}
                  >
                    {r[6] !== '₹0' ? `−${r[6]}` : r[6]}
                  </td>
                  <td
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      color: r[7] !== '₹0' ? '#ef4444' : 'inherit',
                    }}
                  >
                    {r[7] !== '₹0' ? `−${r[7]}` : r[7]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem', color: '#3b82f6' }}>
                    −{r[8]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem', color: '#3b82f6' }}>
                    −{r[9]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem', color: '#3b82f6' }}>
                    −{r[10]}
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--gold-dark)' }} className="mono">
                    {r[11]}
                  </td>
                  <td>
                    <span className="badge badge-green">{r[12]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout" style={{ margin: '0 4rem 4rem' }}>
        <div className="callout-title">
          From a Single Geofenced Punch to a Fully Compliant Ledger
        </div>
        <div className="callout-text">
          The Haajri living blueprint seamlessly processes every attendance permutation, automated
          penalty rule, and financial deduction to guarantee an immutable, fully compliant payroll
          record — zero manual intervention required at any stage.
        </div>
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button className="btn-primary">📲 Download App</button>
          <button className="btn-outline">Request a Demo →</button>
        </div>
        
      </div>

      <BookADemo />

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

export default SupervisorApp;