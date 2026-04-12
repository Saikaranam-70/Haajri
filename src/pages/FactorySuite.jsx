import React from 'react';
import './style.css'; // We'll create this CSS file
import Footer from '../components/Footer/Footer';
import BookADemo from '../components/Bookademo/Bookademo';

function FactorySuite() {
  return (
    <div className="page grid-bg">
      <div className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">🏭 Haajri Platform · Factory Suite</div>
            <h1 className="hero-title">
              LOCATION &<br />
              <span>RULEBOOK</span>
              <br />
              SETUP
            </h1>
            <p className="hero-sub">
              Define physical and logical boundaries for every site, plant, and office. Configure
              geofencing, shift timing, wage parameters, and calendar rules — all feeding into a single
              harmonised operational brain.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">📍 Add Location</button>
              <button className="btn-outline">Configure Rulebook →</button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">2</div>
                <div className="hero-stat-label">Location Types</div>
              </div>
              <div>
                <div className="hero-stat-num">6</div>
                <div className="hero-stat-label">Rulebook Modules</div>
              </div>
              <div>
                <div className="hero-stat-num">GPS</div>
                <div className="hero-stat-label">Multi-Point Geofence</div>
              </div>
              <div>
                <div className="hero-stat-num">P/C</div>
                <div className="hero-stat-label">Parent/Child Zones</div>
              </div>
              <div>
                <div className="hero-stat-num">∞</div>
                <div className="hero-stat-label">Locations Supported</div>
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
                ACTIVE SITE OVERVIEW
              </div>
              {[
                { name: 'Mumbai — Plant A', type: 'Indoor', workers: 312, pct: 89 },
                { name: 'Nagpur — Repair Site', type: 'Outdoor', workers: 78, pct: 72 },
                { name: 'Pune — HQ', type: 'Indoor', workers: 145, pct: 95 },
                { name: 'Nashik — Warehouse', type: 'Indoor', workers: 203, pct: 81 },
                { name: 'Konkan — Field Ops', type: 'Outdoor', workers: 56, pct: 64 },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: '1rem',
                    padding: '0.8rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 8,
                    border: '1px solid rgba(245,166,35,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--white)', fontWeight: 600 }}>
                        {s.name}
                      </div>
                      <span
                        className={`badge ${s.type === 'Indoor' ? 'badge-blue' : 'badge-gold'}`}
                        style={{ fontSize: '0.6rem' }}
                      >
                        {s.type}
                      </span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontFamily: 'Bebas Neue',
                          fontSize: '1.2rem',
                          color: 'var(--gold)',
                        }}
                      >
                        {s.pct}%
                      </div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--gray)' }}>
                        {s.workers} workers
                      </div>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Strip
        items={[
          'Outdoor Acreage Mapping',
          'Indoor Floor Hierarchies',
          'Multi-Point GPS Geofence',
          'Shift Day & Night Config',
          'Holiday Calendar Rules',
          'Location-Specific Wages',
        ]}
      />

      {/* LOCATION TYPES */}
      <div className="section">
        <div className="section-tag">// 01 — Location Architecture</div>
        <h2 className="section-title">PHYSICAL & LOGICAL BOUNDARIES</h2>
        <p className="section-desc">
          Two distinct location types with fundamentally different geofencing strategies, approval
          structures, and attendance logic — matching every real-world operational context from
          multi-floor offices to vast outdoor construction sites.
        </p>

        <div className="two-col" style={{ marginTop: '2.5rem' }}>
          {[
            {
              type: 'OUTDOOR / ACREAGE SITES',
              icon: '🗺️',
              geo: 'Multiple latitude and longitude coordinates plotted to draw a comprehensive boundary polygon across vast acreage. Supports irregular shapes and large perimeters.',
              approval:
                'Attendance punching REQUIRES explicit management approval before registering as official. Every outdoor punch creates a pending item in the manager\'s approval queue.',
              use: [
                'Repair & construction sites',
                'Field staff operations',
                'Agricultural / mining sites',
                'Road & infrastructure projects',
              ],
              color: '#F5A623',
            },
            {
              type: 'INDOOR / PREMISES BUILDINGS',
              icon: '🏢',
              geo: 'Floor-wise parent/child hierarchy with granular zone tracking. Multiple coordinate sets structured per floor level — supports basement, ground, mezzanine, and numbered floors independently.',
              approval:
                'Geofenced onsite punching auto-approves — NO manual approval needed. System verifies face + location and logs attendance instantly.',
              use: [
                'Factories & manufacturing plants',
                'Corporate offices & HQ',
                'Warehouses & distribution centres',
                'Multi-floor commercial buildings',
              ],
              color: '#FFD166',
            },
          ].map((l, i) => (
            <div
              key={i}
              style={{
                background: 'var(--navy)',
                border: `1px solid ${l.color}33`,
                borderTop: `3px solid ${l.color}`,
                borderRadius: 14,
                padding: '2rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.2rem' }}>
                <span style={{ fontSize: '2rem' }}>{l.icon}</span>
                <div
                  style={{
                    fontFamily: 'Bebas Neue',
                    fontSize: '1.2rem',
                    color: l.color,
                    letterSpacing: 1,
                  }}
                >
                  {l.type}
                </div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div
                  style={{
                    fontSize: '0.68rem',
                    color: l.color,
                    fontFamily: 'JetBrains Mono',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    marginBottom: 5,
                  }}
                >
                  GEOFENCING
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--gray)', lineHeight: 1.65 }}>
                  {l.geo}
                </div>
              </div>
              <div style={{ marginBottom: '1.2rem' }}>
                <div
                  style={{
                    fontSize: '0.68rem',
                    color: l.color,
                    fontFamily: 'JetBrains Mono',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    marginBottom: 5,
                  }}
                >
                  APPROVAL STRUCTURE
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--gray)', lineHeight: 1.65 }}>
                  {l.approval}
                </div>
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  color: l.color,
                  fontFamily: 'JetBrains Mono',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                USE CASES
              </div>
              {l.use.map((u, j) => (
                <div
                  key={j}
                  style={{
                    display: 'flex',
                    gap: 8,
                    alignItems: 'center',
                    fontSize: '0.76rem',
                    color: 'var(--gray)',
                    marginBottom: 5,
                  }}
                >
                  <span style={{ color: l.color, fontSize: '0.55rem' }}>●</span>
                  {u}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* RULEBOOK 6 MODULES */}
      <div className="section section-alt">
        <div className="section-tag">// 02 — Rulebook Configuration</div>
        <h2 className="section-title">THE LOCATION RULEBOOK — 6 MODULES</h2>
        <p className="section-desc">
          Each location carries its own rulebook — six configurable modules that define precisely how
          attendance, wages, and compliance operate at that specific site. Rules cascade automatically to
          all workers assigned to that location.
        </p>
        <div className="rule-grid">
          {[
            {
              icon: '⏰',
              title: 'Timing Definitions',
              body: 'Input explicit daily Start and End times strictly tied to this location. Shift start determines late-coming calculation baseline; end time anchors early-out detection.',
              val: '08:00 → 17:00',
              detail: 'Location-specific, not global',
            },
            {
              icon: '📊',
              title: 'Hour Thresholds',
              body: 'Define Minimum Hours (below = Absent) and Maximum Hours for full-day classification. The range between them defines the half-day zone used by the policy engine.',
              val: '4H MIN / 8H MAX',
              detail: 'Sets absent & half-day thresholds',
            },
            {
              icon: '💰',
              title: 'Haajri Wages',
              body: 'Specify the exact total hours required per Haajri wage unit. All wage calculations for workers at this location reference this parameter.',
              val: '8.5 HRS / HAAJRI',
              detail: 'Wage engine divisor',
            },
            {
              icon: '🍱',
              title: 'Food Allowances',
              body: 'Fixed rupee amount added on top of each Haajri wage. Applied per attendance unit, not per day — ensuring workers who work partial days receive proportionate food allowance.',
              val: '₹15.00 / HAAJRI',
              detail: 'Added to gross earnings',
            },
            {
              icon: '📅',
              title: 'Calendar Rules',
              body: 'Define Shift Types (Day or Night) and map location-specific public holidays, restricted holidays, and optional working days that override the master calendar.',
              val: 'DAY + NIGHT SHIFTS',
              detail: 'Location holiday override',
            },
            {
              icon: '👥',
              title: 'Data Sorting',
              body: 'Toggle whether this location tracks Employees, Workers, or both — enabling granular analytics segmentation and role-specific attendance and payroll rules.',
              val: 'EMP | WORKER',
              detail: 'Enables granular reporting',
            },
          ].map((r, i) => (
            <div className="rule-card" key={i}>
              <div className="rule-header">
                <span className="rule-icon">{r.icon}</span>
                <div className="rule-title">{r.title}</div>
              </div>
              <div className="rule-body">{r.body}</div>
              <div className="rule-val">{r.val}</div>
              <div
                style={{
                  fontSize: '0.64rem',
                  color: 'var(--gold-dark)',
                  fontFamily: 'JetBrains Mono',
                  marginTop: 4,
                }}
              >
                {r.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider divider-dark" />

      {/* ANALYTICS & SETUP */}
      <div className="section section-alt">
        <div className="section-tag">// 03 — Analytics Configuration</div>
        <h2 className="section-title">SITE ANALYTICS SETUP</h2>
        <p className="section-desc">
          Beyond operational rules, each location is configured with analytical parameters that power
          manpower density reports, site delay analysis, and resource optimisation insights.
        </p>
        <div className="metrics-row">
          {[
            {
              val: 'SQ.FT',
              label: 'Area input (manpower density analytics)',
              trend: 'Enables worker-per-sqft metrics',
            },
            {
              val: 'GPS',
              label: 'Multi-point geofence boundary',
              trend: 'Irregular polygon supported',
            },
            {
              val: 'P/C',
              label: 'Parent-child zone hierarchy',
              trend: 'Floor-wise indoor zones',
            },
            {
              val: 'CAL',
              label: 'Holiday calendar overlay',
              trend: 'State + location-specific',
            },
            {
              val: 'AUTO',
              label: 'Approval routing engine',
              trend: 'Indoor=auto, Outdoor=manual',
            },
            {
              val: '24/7',
              label: 'Continuous geofence monitoring',
              trend: 'Breach alerts in real time',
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

      {/* LOCATION REGISTER */}
      <div className="section">
        <div className="section-tag">// 04 — Site Register</div>
        <h2 className="section-title">LOCATION REGISTER</h2>
        <p className="section-desc">
          Complete registry of all configured sites, plants and offices with their rulebook parameters,
          headcount, and operational status.
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Site ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Type</th>
                <th>Shift</th>
                <th>Min Hrs</th>
                <th>Max Hrs</th>
                <th>Rate/Haajri Hrs</th>
                <th>Food/Haajri</th>
                <th>Workers</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['LOC-01', 'Mumbai Factory — Plant A', 'Mumbai', 'Indoor', 'Day', '4H', '8H', '8.5', '₹15', '312', 'Active'],
                ['LOC-02', 'Nagpur Repair Site', 'Nagpur', 'Outdoor', 'Day/Night', '4H', '9H', '8.5', '₹12', '78', 'Active'],
                ['LOC-03', 'Pune Head Office', 'Pune', 'Indoor', 'Day', '4H', '8H', '8.0', '₹20', '145', 'Active'],
                ['LOC-04', 'Nashik Warehouse', 'Nashik', 'Indoor', 'Day', '4H', '8H', '8.5', '₹15', '203', 'Active'],
                ['LOC-05', 'Konkan Field Ops', 'Ratnagiri', 'Outdoor', 'Day', '4H', '10H', '9.0', '₹10', '56', 'Active'],
                ['LOC-06', 'Aurangabad Plant B', 'Aurangabad', 'Indoor', 'Day/Night', '4H', '9H', '8.5', '₹14', '189', 'Active'],
                ['LOC-07', 'Kolhapur Depot', 'Kolhapur', 'Indoor', 'Day', '4H', '8H', '8.0', '₹15', '64', 'Inactive'],
              ].map((r, i) => (
                <tr key={i}>
                  <td>
                    <span className="mono" style={{ fontSize: '0.73rem', color: '#C97D10' }}>
                      {r[0]}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{r[1]}</td>
                  <td style={{ fontSize: '0.78rem' }}>{r[2]}</td>
                  <td>
                    <span className={`badge ${r[3] === 'Indoor' ? 'badge-blue' : 'badge-gold'}`}>
                      {r[3]}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.78rem' }}>{r[4]}</td>
                  <td className="mono" style={{ fontSize: '0.74rem' }}>
                    {r[5]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.74rem' }}>
                    {r[6]}
                  </td>
                  <td className="mono" style={{ fontSize: '0.74rem' }}>
                    {r[7]}
                  </td>
                  <td style={{ fontWeight: 600, color: '#C97D10' }}>{r[8]}</td>
                  <td style={{ fontWeight: 700 }}>{r[9]}</td>
                  <td>
                    <span className={`badge ${r[10] === 'Active' ? 'badge-green' : 'badge-red'}`}>
                      {r[10]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="divider" />

      {/* SHIFT CALENDAR SECTION */}
      <div className="section section-pale">
        <div className="section-tag">// 05 — Shift & Holiday Calendar</div>
        <h2 className="section-title">SHIFT TYPES & HOLIDAY CALENDAR</h2>
        <p className="section-desc">
          Each location defines its own shift schedule and holiday calendar — overriding the master
          calendar where needed to accommodate regional public holidays, local shutdowns, and alternate
          working days.
        </p>
        <div className="cards-grid-4" style={{ marginTop: '2rem' }}>
          {[
            {
              icon: '☀️',
              title: 'Day Shift',
              desc: "Standard daytime schedule defined by the location's start and end times. Most common shift type for factory, office, and warehouse locations.",
              badge: 'Day',
            },
            {
              icon: '🌙',
              title: 'Night Shift',
              desc: 'Overnight schedule with adjusted early-out and late-coming baselines. Cross-midnight logic handles date boundary attendance correctly.',
              badge: 'Night',
            },
            {
              icon: '🏖️',
              title: 'National Holiday',
              desc: 'Pre-configured national holidays applied across all locations unless overridden at the site level with an alternate working day rule.',
              badge: 'Holiday',
            },
            {
              icon: '📍',
              title: 'Location Holiday',
              desc: "Site-specific holidays — regional festivals, local bandhs, plant shutdowns — that apply only to that specific location's workers.",
              badge: 'Local',
            },
            {
              icon: '🔄',
              title: 'Alternate Working Day',
              desc: 'Configure specific Sundays or holidays as working days when operational requirements demand — overrides holiday status.',
              badge: 'Override',
            },
            {
              icon: '🕐',
              title: 'Split Shifts',
              desc: 'Support for split-shift configurations where workers attend two separate windows in the same calendar day at the same or different locations.',
              badge: 'Advanced',
            },
          ].map((c, i) => (
            <div className="card" key={i}>
              <div className="card-icon">{c.icon}</div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
              <span className="card-tag">{c.badge}</span>
            </div>
          ))}
        </div>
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


export default FactorySuite;