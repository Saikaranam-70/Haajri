import React from 'react';
import './style.css'; // We'll create this CSS file
import Footer from '../components/Footer/Footer';
import BookADemo from '../components/Bookademo/Bookademo';

function WorkflowIntelligence() {
  return (
    <div className="page grid-bg">
      <div className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">🧠 Haajri Platform · Workflow Intelligence</div>
            <h1 className="hero-title">
              POLICY &<br />
              <span>COMPLIANCE</span>
              <br />
              ENGINE
            </h1>
            <p className="hero-sub">
              From complex multi-location attendance permutations to automated late-coming penalties,
              early-out accumulation, half-day edge cases, and the final AI-driven compliance salary
              pipeline — every rule computed without human intervention.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">🔒 Freeze Attendance</button>
              <button className="btn-outline">Run Compliance →</button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">5</div>
                <div className="hero-stat-label">Attendance Modes</div>
              </div>
              <div>
                <div className="hero-stat-num">8</div>
                <div className="hero-stat-label">Exception Types</div>
              </div>
              <div>
                <div className="hero-stat-num">4</div>
                <div className="hero-stat-label">Compliance Deductions</div>
              </div>
              <div>
                <div className="hero-stat-num">0</div>
                <div className="hero-stat-label">Manual Calc Steps</div>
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
                TODAY'S POLICY ENGINE OUTPUT — SITE A
              </div>
              {[
                { label: 'Total Attendance Records', val: '312', badge: 'neutral' },
                { label: 'Clean — No Exception', val: '274', badge: 'green' },
                { label: 'Late Coming Flagged', val: '18', badge: 'orange' },
                { label: 'Early Out Flagged', val: '9', badge: 'orange' },
                { label: 'Half-Day Accumulated', val: '6', badge: 'red' },
                { label: 'Absent (Below Min Hours)', val: '5', badge: 'red' },
                { label: 'Exceptions Pending Approval', val: '11', badge: 'blue' },
                { label: 'Geofence Breaches (Hard Flag)', val: '3', badge: 'red' },
              ].map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '7px 0',
                    borderBottom: '1px solid rgba(245,166,35,0.08)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{r.label}</span>
                  <span
                    className={`badge ${
                      r.badge === 'neutral'
                        ? 'badge-gold'
                        : r.badge === 'green'
                        ? 'badge-green'
                        : r.badge === 'orange'
                        ? 'badge-orange'
                        : r.badge === 'blue'
                        ? 'badge-blue'
                        : 'badge-red'
                    }`}
                    style={{ fontFamily: 'JetBrains Mono', fontSize: '0.74rem' }}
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
          '5 Attendance Permutations',
          'Late Coming Engine',
          'Early Out Accumulator',
          'Half-Day Edge Cases',
          'Exception Ledger',
          'PF / ESIC / PT Compliance',
        ]}
      />

      {/* ATTENDANCE PERMUTATIONS */}
      <div className="section">
        <div className="section-tag">// 01 — Attendance Engine</div>
        <h2 className="section-title">THE ATTENDANCE PERMUTATION MATRIX</h2>
        <p className="section-desc">
          Five distinct attendance logic patterns handle every real-world scenario a workforce encounters
          — from a simple single-location day shift to complex roving multi-location multi-day operations.
          The system automatically detects and applies the correct logic.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2.5rem' }}>
          {[
            {
              mode: '01 — STANDARD',
              sub: 'Single attendance logic: Same location, same day, single shift.',
              loc: 'LOC-01 · 08:00–17:00',
              color: '#F5A623',
              detail: 'Most common pattern. Worker clocks in and out once at one location. Policy engine applies standard late/early rules.',
            },
            {
              mode: '02 — MULTI-SHIFT · SAME LOCATION',
              sub: 'Sequential: Day shift + Night shift operating on the same physical location.',
              loc: 'LOC-01 · Day(08:00–16:00) → Night(18:00–00:00)',
              color: '#FFD166',
              detail: 'Cross-midnight logic handles date boundary correctly. Each shift evaluated independently for late/early rules.',
            },
            {
              mode: '03 — MULTI-SHIFT · DIFFERENT LOCATIONS',
              sub: 'Transitional: Day attendance at LOC-01 followed by Night attendance at LOC-02.',
              loc: 'LOC-01(Day) → LOC-02(Night) sequential split',
              color: '#C97D10',
              detail: "Travel buffer time between locations is configurable. Each location's rulebook applies independently to its shift.",
            },
            {
              mode: '04 — MULTI-LOCATION · SAME DAY',
              sub: 'Split logic: Single day shift divided across LOC-01 (morning) and LOC-02 (afternoon).',
              loc: 'LOC-01(08:00–12:00) + LOC-02(13:00–17:00) = 1 day',
              color: '#8FA3B8',
              detail: "Both punches combined form one attendance record. Wage is calculated based on the worker's primary location rulebook.",
            },
            {
              mode: '05 — MULTI-LOCATION · DIFFERENT DAYS',
              sub: 'Roving logic: Day 01 attendance at LOC-01; Day 02 attendance at LOC-02.',
              loc: 'Day 01 @ LOC-01 → Day 02 @ LOC-02 → Day N @ LOC-N',
              color: '#6B8BA4',
              detail: "Each day's attendance is evaluated using the rules of the location attended that day. Used for roving and migrant workers.",
            },
          ].map((a, i) => (
            <div
              key={i}
              style={{
                background: 'var(--navy)',
                border: `1px solid ${a.color}25`,
                borderLeft: `4px solid ${a.color}`,
                borderRadius: '0 12px 12px 0',
                padding: '1.3rem 1.6rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '2rem',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Bebas Neue',
                    fontSize: '0.95rem',
                    color: a.color,
                    minWidth: 240,
                    letterSpacing: 1,
                    flexShrink: 0,
                  }}
                >
                  {a.mode}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--white)',
                      fontWeight: 600,
                      marginBottom: 3,
                    }}
                  >
                    {a.sub}
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--gold-dark)',
                      fontFamily: 'JetBrains Mono',
                      marginBottom: 5,
                    }}
                  >
                    {a.loc}
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--gray)',
                      lineHeight: 1.55,
                    }}
                  >
                    {a.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* POLICY ENGINE */}
      <div className="section section-alt">
        <div className="section-tag">// 02 — Policy Engine</div>
        <h2 className="section-title">LATES, EARLY OUTS & ACCUMULATION ENGINE</h2>
        <p className="section-desc">
          Configurable threshold-based policy rules with a downstream accumulation engine that
          automatically converts repeated infractions into half-day wage deductions — without any manual
          intervention.
        </p>
        <div className="rule-grid">
          {[
            {
              icon: '⏱️',
              title: 'Late Policy Thresholds',
              rules: [
                '15 mins late → 01 Late Coming Remark registered on record',
                '01 full hour late → Instantly registers 01 Half-Day Remark (no accumulation needed)',
                'Configurable buffer window (0–14 mins) logged as OK',
              ],
              color: '#F5A623',
            },
            {
              icon: '🚪',
              title: 'Early Out Policy Buffers',
              rules: [
                '0–15 mins early → Logged as OK (buffer zone, no remark)',
                '16–29 mins early → 01 Early Out Remark registered on record',
                '30+ mins early → Directly registered as 01 Half-Day Remark',
              ],
              color: '#FFD166',
            },
            {
              icon: '📈',
              title: 'Accumulation Engine',
              rules: [
                '03 Late Coming Remarks → Auto-converts to 01 Half-Day Remark',
                '03 Early Out Remarks → Auto-converts to 01 Half-Day Remark',
                'Accumulation resets at start of new calendar month',
              ],
              color: '#C97D10',
            },
            {
              icon: '⚡',
              title: 'Worker Penalty Modifier',
              rules: [
                'Employee early-out buffer: 15 minutes standard',
                'Worker early-out buffer: 30 minutes (double penalty threshold)',
                'Applies only to Worker classification — not Employees',
              ],
              color: '#8FA3B8',
            },
          ].map((p, i) => (
            <div className="rule-card" key={i} style={{ borderTop: `3px solid ${p.color}` }}>
              <div className="rule-header">
                <span className="rule-icon">{p.icon}</span>
                <div className="rule-title" style={{ color: p.color }}>
                  {p.title}
                </div>
              </div>
              {p.rules.map((r, j) => (
                <div
                  key={j}
                  style={{
                    display: 'flex',
                    gap: 8,
                    alignItems: 'flex-start',
                    marginBottom: 7,
                  }}
                >
                  <span
                    style={{
                      color: p.color,
                      fontSize: '0.62rem',
                      marginTop: 3,
                      flexShrink: 0,
                    }}
                  >
                    ▸
                  </span>
                  <div className="rule-body">{r}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem' }}>
          <div
            style={{
              fontFamily: 'Bebas Neue',
              fontSize: '1.1rem',
              color: 'var(--white)',
              marginBottom: '1.2rem',
            }}
          >
            HALF-DAY LOGIC & EDGE CASES
          </div>
          <div className="two-col">
            <div className="rule-card" style={{ borderTop: '3px solid #ef4444' }}>
              <div className="rule-header">
                <span className="rule-icon">🔲</span>
                <div className="rule-title" style={{ color: '#f87171' }}>
                  Absent Threshold Rule
                </div>
              </div>
              <div className="rule-body">
                Logging less work than the location's defined Minimum Hours (e.g., &lt; 4 hours) equals
                ABSENT — regardless of whether the worker was physically present. The system marks the
                day as absent and does not compute any wage for that date.
              </div>
            </div>
            <div className="rule-card" style={{ borderTop: '3px solid #f59e0b' }}>
              <div className="rule-header">
                <span className="rule-icon">📐</span>
                <div className="rule-title" style={{ color: '#fbbf24' }}>
                  Edge Case Activation
                </div>
              </div>
              <div className="rule-body">
                If minimum hours = 4H and maximum hours = 9H, a half-day remark is forcefully added if a
                worker leaves between their minimum fulfilled hours (4H) and the official Early Out
                timing window — preventing exploitation of the gap between minimum and normal end time.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider divider-dark" />

      {/* EXCEPTION LEDGER */}
      <div className="section section-alt">
        <div className="section-tag">// 03 — Exception & Error Ledger</div>
        <h2 className="section-title">DUAL-TRACK EXCEPTION MANAGEMENT</h2>
        <p className="section-desc">
          Two independent exception tracks: human exceptions that require management action and approval,
          and automated system hard flags that trigger without any human involvement.
        </p>
        <div className="two-col">
          <div>
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.1rem',
                color: 'var(--white)',
                marginBottom: '1.2rem',
                paddingBottom: 8,
                borderBottom: '2px solid rgba(245,166,35,0.2)',
              }}
            >
              ATTENDANCE MANAGEMENT — Requires Action & Approval
            </div>
            {[
              {
                icon: '🕐',
                t: 'Miss Punching',
                d: 'Can regularise single or bulk miss-punching events from site/premises directly upon explicit management approval. Bulk regularisation available for system-wide events.',
                sub: 'Single or bulk regularisation',
              },
              {
                icon: '🔧',
                t: 'Repairing (Outdoor)',
                d: 'Time logged for outdoor repair work will only reflect in official attendance after management explicitly approves the time logged by the supervisor.',
                sub: 'Requires manager sign-off',
              },
              {
                icon: '📍',
                t: 'Field Staff',
                d: 'Time logged for field staff out of geofence will only reflect in official attendance after management explicitly approves — preventing ghost attendance.',
                sub: 'GPS-verified + approval',
              },
              {
                icon: '⚠️',
                t: 'Not Marking Alert',
                d: 'System automatically generates a flag list for any user who has not marked attendance for the last [N] configurable days — sends notification to manager.',
                sub: 'Auto-list at N-day threshold',
              },
            ].map((e, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 14,
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(245,166,35,0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: '1.3rem',
                    width: 32,
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  {e.icon}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: 'var(--white)',
                      marginBottom: 3,
                    }}
                  >
                    {e.t}
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--gray)',
                      lineHeight: 1.55,
                      marginBottom: 3,
                    }}
                  >
                    {e.d}
                  </div>
                  <div
                    style={{
                      fontSize: '0.64rem',
                      color: 'var(--gold)',
                      fontFamily: 'JetBrains Mono',
                    }}
                  >
                    {e.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.1rem',
                color: 'var(--gold)',
                marginBottom: '1.2rem',
                paddingBottom: 8,
                borderBottom: '2px solid rgba(245,166,35,0.2)',
              }}
            >
              SYSTEM ERROR LEDGER — Automated Hard Flags & Showlists
            </div>
            {[
              {
                icon: '🗺️',
                t: 'Outside Permitted Area',
                d: 'Automatically flags any attendance punch that occurs outside the defined geofence boundary. Punch is held pending and flagged for manager review.',
                sub: 'Geofence breach detection',
              },
              {
                icon: '👤',
                t: 'Unknown Face',
                d: 'Automatically flags biometric / Face ID mismatches where the detected face does not match the registered face photographs for the claimed worker ID.',
                sub: 'Biometric mismatch auto-flag',
              },
              {
                icon: '🔀',
                t: 'Wrong Shift',
                d: 'Automatically flags timeline breaches — worker punching in outside their scheduled shift window based on the location\'s shift type parameters.',
                sub: 'Timeline breach detection',
              },
              {
                icon: '🚫',
                t: 'Defaulters',
                d: 'Automatically flags and blocks attendance attempts by deactivated users. System shows a visible alert and prevents the punch from registering while logging the attempt.',
                sub: 'Deactivated user blocklist',
              },
            ].map((e, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 14,
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(245,166,35,0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: '1.3rem',
                    width: 32,
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  {e.icon}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: 'var(--gold-light)',
                      marginBottom: 3,
                    }}
                  >
                    {e.t}
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--gray)',
                      lineHeight: 1.55,
                      marginBottom: 3,
                    }}
                  >
                    {e.d}
                  </div>
                  <div
                    style={{
                      fontSize: '0.64rem',
                      color: 'var(--gold-dark)',
                      fontFamily: 'JetBrains Mono',
                    }}
                  >
                    {e.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* FREEZE & REPORTING */}
      <div className="section">
        <div className="section-tag">// 04 — Data Lock & Reporting</div>
        <h2 className="section-title">ATTENDANCE FREEZE & REPORTING OUTPUT</h2>
        <p className="section-desc">
          The Attendance Freeze mechanism locks the data state, enabling the generation of immutable
          pre-compliance salary sheets and five different reporting formats.
        </p>
        <div className="two-col" style={{ marginTop: '2.5rem' }}>
          <div>
            <div className="feature-banner">
              <div
                style={{
                  fontFamily: 'Bebas Neue',
                  fontSize: '1.5rem',
                  color: 'var(--gold-light)',
                  marginBottom: '0.5rem',
                }}
              >
                🔒 ATTENDANCE FREEZE MECHANISM
              </div>
              <div
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--gray)',
                  lineHeight: 1.65,
                  marginBottom: '1.2rem',
                }}
              >
                Once attendance is set to 'Freeze', absolutely no regularisation or modification will take
                effect. This immediate lockdown securely generates the pre-compliance SALARY SHEET —
                immutable and audit-ready.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'Zero regularisation possible after freeze',
                  'Pre-compliance salary sheet generated instantly',
                  'Immutable record — tamper-proof audit trail',
                  'Triggers the Compliance AI Pipeline automatically',
                ].map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      fontSize: '0.76rem',
                      color: 'var(--gray)',
                    }}
                  >
                    <span style={{ color: 'var(--gold)', fontSize: '0.7rem' }}>✓</span>
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'var(--navy)',
                marginBottom: '1.2rem',
              }}
            >
              5 REPORTING OUTPUT FORMATS
            </div>
            {[
              {
                icon: '📊',
                title: 'Day-wise Attendance by Location',
                desc: 'Daily bar chart view filtered by each location — Present vs Absent per day across a date range.',
              },
              {
                icon: '📅',
                title: 'Multiple Dates by Location',
                desc: 'Timeline view showing attendance across date ranges with location-filtered drill-down.',
              },
              {
                icon: '🌐',
                title: 'Unified Multi-Location Summary',
                desc: 'Comprehensive summary of all locations in one consolidated report with totals and percentages.',
              },
              {
                icon: '🏢',
                title: 'Department & Location Granular',
                desc: 'Attendance broken down by department and location simultaneously — for HR and ops analysis.',
              },
              {
                icon: '🔄',
                title: 'Multi-Location Tracking Audit',
                desc: 'Audit report listing workers registered across multiple locations and multiple dates — roving workers report.',
              },
            ].map((r, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '10px 0',
                  borderBottom: '1px solid #EDF2F7',
                }}
              >
                <span
                  style={{
                    fontSize: '1.1rem',
                    width: 28,
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--navy)',
                    }}
                  >
                    {r.title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      color: '#5A7088',
                      lineHeight: 1.5,
                    }}
                  >
                    {r.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* COMPLIANCE PIPELINE */}
      <div className="section section-pale">
        <div className="section-tag">// 05 — Compliance AI Pipeline</div>
        <h2 className="section-title">THE COMPLIANCE AI PIPELINE</h2>
        <p className="section-desc">
          After freeze, the system auto-aggregates four data streams and pauses for manual statutory
          compliance layering before generating the final bank-ready disbursement file.
        </p>
        <div style={{ marginTop: '2.5rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            {[
              '📋 Attendance & Hourly Data',
              '⚙️ Policy Engine Output',
              '💸 Variable Costs + Food',
              '🏦 Active Loans + Advances',
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--navy)',
                  border: '1px solid rgba(245,166,35,0.2)',
                  borderRadius: 10,
                  padding: '1rem',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: 'var(--gold-light)',
                  fontWeight: 600,
                }}
              >
                {s}
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              fontSize: '1.8rem',
              color: 'var(--gold)',
              margin: '0.5rem 0',
            }}
          >
            ↓
          </div>
          <div
            style={{
              background: 'var(--navy)',
              border: '1px solid rgba(245,166,35,0.25)',
              borderRadius: 12,
              padding: '1.5rem',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.2rem',
                color: 'var(--gold-light)',
                marginBottom: '0.5rem',
              }}
            >
              MANUAL COMPLIANCE LAYERING STEP
            </div>
            <div
              style={{
                fontSize: '0.8rem',
                color: 'var(--gray)',
                marginBottom: '1rem',
              }}
            >
              The aggregated sheet pauses for mandatory compliance additions before finalisation. Each
              deduction is computed automatically against eligible worker profiles.
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                {
                  code: 'PF',
                  name: 'Provident Fund',
                  rate: '12% employer + 12% employee',
                },
                {
                  code: 'ESIC',
                  name: 'Employee State Insurance',
                  rate: '3.25% employer + 0.75% employee',
                },
                {
                  code: 'PT',
                  name: 'Professional Tax',
                  rate: 'State-slab based',
                },
                {
                  code: 'MLW',
                  name: 'Maharashtra Labour Welfare',
                  rate: 'Fixed contribution',
                },
              ].map((c) => (
                <div
                  key={c.code}
                  style={{
                    background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    borderRadius: 8,
                    padding: '10px 14px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Bebas Neue',
                      fontSize: '1.1rem',
                      color: 'var(--gold)',
                    }}
                  >
                    {c.code}
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: 'var(--white)',
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.65rem',
                      color: 'var(--gray)',
                      marginTop: 2,
                    }}
                  >
                    {c.rate}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              textAlign: 'center',
              fontSize: '1.8rem',
              color: 'var(--gold)',
              margin: '0.5rem 0',
            }}
          >
            ↓
          </div>
          <div
            style={{
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: 12,
              padding: '1.5rem',
            }}
          >
            <div
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.2rem',
                color: '#22c55e',
                marginBottom: '0.4rem',
              }}
            >
              ✓ BANK PROCESSING FILE GENERATED
            </div>
            <div style={{ fontSize: '0.8rem', color: '#5A7088' }}>
              Final payload exported as Bank Format Excel (.xlsx) for external payroll processing and
              direct bank upload. File includes worker name, account number, IFSC, and net disbursement
              amount per row.
            </div>
          </div>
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


export default WorkflowIntelligence;