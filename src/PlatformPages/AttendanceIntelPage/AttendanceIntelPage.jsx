import React from 'react';
import './AttendanceIntelPage.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1400&q=80",
  night: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=900&q=80",
  dashboard: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
  office: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80",
};

const STATS = [
  { val: "10M+", lbl: "Punches Analyzed", icon: "📊" },
  { val: "99.9%", lbl: "Auto-Shift Accuracy", icon: "⚙️" },
  { val: "0 Hr", lbl: "Manual Rostering", icon: "🕒" },
  { val: "100%", lbl: "Data Cleanliness", icon: "✨" }
];

const FEATURES = [
  {
    title: "AI-Powered Anomaly Detection",
    desc: "Haajri proactively flags suspicious attendance patterns—like unusually frequent short leaves, persistent grace-period abuse, buddy punching, and proxy attempts through face ID spoofing.",
    icon: "🤖"
  },
  {
    title: "Dynamic Role Mapping",
    desc: "Attendance rules automatically map to departments. A factory worker gets strict deduction and OT logic while a remote executive gets flexi-hours with dynamic geographical location rules.",
    icon: "👥"
  },
  {
    title: "Automated Pay Period Splits",
    desc: "If your payroll cuts off strictly on the 25th of the month at midnight, the engine automatically splits the continuous data without breaking cross-day night shifts for fair wage calculations.",
    icon: "💸"
  },
  {
    title: "Temporal Grouping",
    desc: "When workers punch the machine 5 times in 2 minutes out of confusion, the AI automatically groups duplicate anomalous punches into a single logical timeline event.",
    icon: "⏳"
  },
  {
    title: "Skill-Based Roster Restrictions",
    desc: "Ensure that a designated night shift on the manufacturing floor strictly contains at least 3 certified welders. The shift roster planner warns you of skill deficits instantly.",
    icon: "🎓"
  },
  {
    title: "Predictive Absenteeism",
    desc: "Our machine learning models analyze historical leave data to predict when massive dips in staff availability will occur, allowing you to hire contract labor in advance.",
    icon: "📉"
  }
];

const FAQS = [
  { q: "How does Haajri handle someone forgetting to punch out?", a: "Haajri's engine identifies missed punches and applies auto-checkout rules based on company policy (e.g., assuming a half-day or checking them out at the shift's predefined end time), while alerting their manager to manually override if necessary." },
  { q: "Does the system support complex overlapping shifts?", a: "Yes. Haajri's Auto-Shift Detection natively understands continuous time. If Shift A is 9AM-6PM and Shift B is 2PM-10PM, a worker punching at 1:45 PM is intelligently mapped to Shift B based on historical patterns and department rules." },
  { q: "Can we track exact productive hours instead of just 'Present'?", a: "Absolutely. Multi-in/out tracking captures every break, tallies the unpaid durations, and subtracts them from the total time, giving your payroll software the exact 'Productive Minutes' worked that day." },
  { q: "What happens if a worker crosses midnight on a continuous 16-hour shift?", a: "Legacy systems mark this as two separate days, causing OT calculation nightmares. Haajri attaches the entire continuous duration to the check-in date, ensuring overtime and shift allowances are perfectly calculated." }
];

export default function AttendanceIntelPage() {
  return (
    <div className="ai-page">
      
      {/* ── HERO ── */}
      <section className="ai-hero">
        <div className="aih-bg">
          <img src={IMGS.heroBg} alt="Data Engine Background" />
          <div className="aih-overlay" />
        </div>
        
        <div className="aih-container">
          <div className="aih-tag">
            <span className="ai-dot" /> Machine Learning Powered
          </div>
          <h1 className="aih-title">
            Attendance <em>Intelligence.</em>
          </h1>
          <p className="aih-desc">
            Go beyond the simple "Punch-In / Punch-Out". Haajri's intelligence layer automatically cleanses raw, chaotic biometric punches into continuous, shift-aware timesheets ready for enterprise payroll in seconds.
          </p>
          <div className="aih-actions">
            <button className="ai-btn-primary">See the Intelligence</button>
            <button className="ai-btn-outline">Read Case Studies</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="ai-trust-strip">
        <div className="ai-trust-title">Trusted By Leading HR Teams Worldwide</div>
        <div className="ai-logos">
          <span className="logo-txt">TATA</span>
          <span className="logo-txt">L&T</span>
          <span className="logo-txt">RELIANCE</span>
          <span className="logo-txt">ADANI</span>
          <span className="logo-txt">MAHINDRA</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="ai-intro-sec">
        <p className="ai-intro-text">
          Traditional attendance software only records timestamps. It fails completely when dealing with <strong>overlapping night shifts</strong>, <strong>multiple breaks</strong>, or <strong>flexible working hours</strong>. HR teams waste thousands of hours manually fixing Excel errors. <strong>Haajri fixes the data before you even see it.</strong>
        </p>
      </section>

      {/* ── STATS ── */}
      <div className="ai-stats-bar">
        {STATS.map(s => (
          <div className="ais-item" key={s.lbl}>
            <div className="ais-val">{s.val}</div>
            <div className="ais-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* ── 1. STEPS (HOW IT WORKS) ── */}
      <section className="ai-steps-sec">
        <div className="ai-inner ai-col-center">
          <h4 className="ai-eyebrow">The Pipeline</h4>
          <h2 className="ai-heading">From Raw Data to <span>Clean Payroll</span></h2>
          <p className="ai-subtext text-center">
            How Haajri translates chaotic workforce movements into perfect financial numbers.
          </p>
          
          <div className="ai-steps-grid">
            <div className="ai-step-card">
              <div className="ai-step-num">1</div>
              <h3 className="ai-step-title">Raw Capture</h3>
              <p className="ai-step-desc">
                Workers punch in across multiple devices—Face ID terminals, mobile Geo-Fences, and web browsers. Haajri centralizes this high-velocity data instantly.
              </p>
            </div>
            <div className="ai-step-card">
              <div className="ai-step-num">2</div>
              <h3 className="ai-step-title">AI Cleansing</h3>
              <p className="ai-step-desc">
                The Intelligence Engine removes duplicates, detects missed odd-punches, maps the exact shift, and pairs the in-out blocks temporally.
              </p>
            </div>
            <div className="ai-step-card">
              <div className="ai-step-num">3</div>
              <h3 className="ai-step-title">Rule Execution</h3>
              <p className="ai-step-desc">
                Company late marks, OT multipliers, and leave deduction rules are applied to the clean timeline, generating a perfectly accurate pay-day calculation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. MULTI IN/OUT ── */}
      <section className="ai-sec-pad ai-split-view">
        <div className="ai-inner">
          <div className="ai-split-txt">
            <h4 className="ai-eyebrow">Productive Hours</h4>
            <h2 className="ai-heading">Multi-In & Multi-Out <span>Tracking</span></h2>
            <p className="ai-subtext">
              Workers don't just punch in once. They leave for tea breaks, smoking breaks, and external meetings. Haajri captures every single punch seamlessly and consolidates them into exact "Productive Hours".
            </p>
            <ul className="ai-chk-list">
              <li>Infinite daily punches supported per employee</li>
              <li>Auto-groups pairs (In-Out, In-Out) temporally</li>
              <li>Deducts unpaid break durations from total shifts</li>
              <li>Warns if an odd number of punches is detected</li>
            </ul>
          </div>
          <div className="ai-split-vis">
            <div className="ai-timeline-vis">
              <div className="ait-head">Employee Timeline: Rahul S.</div>
              <div className="ait-row">
                <div className="ait-time">08:55</div>
                <div className="ait-dot in" />
                <div className="ait-event">
                  <div className="ait-title">Morning Arrival</div>
                  <div className="ait-sub">Face Verified • Main Gate</div>
                </div>
              </div>
              <div className="ait-row">
                <div className="ait-time">13:10</div>
                <div className="ait-dot out" />
                <div className="ait-event">
                  <div className="ait-title">Lunch Break (Out)</div>
                  <div className="ait-sub">Gate 2</div>
                </div>
              </div>
              <div className="ait-row">
                <div className="ait-time">13:45</div>
                <div className="ait-dot in" />
                <div className="ait-event">
                  <div className="ait-title">Lunch Break (In)</div>
                  <div className="ait-sub">Gate 2</div>
                </div>
              </div>
              <div className="ait-row">
                <div className="ait-time">18:15</div>
                <div className="ait-dot out" />
                <div className="ait-event">
                  <div className="ait-title">End of Shift</div>
                  <div className="ait-sub">Productive Hrs: 08:45</div>
                </div>
              </div>
            </div>
            
            <div className="ai-float-card afc-tr">
              <span>Odd Punch Auto-Fixed</span>
              <span className="ai-badge gold">AI Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. NIGHT & CONTINUOUS SHIFTS (REVERSE) ── */}
      <section className="ai-sec-pad ai-split-view reverse ai-bg-alt">
        <div className="ai-inner">
          <div className="ai-split-txt">
            <h4 className="ai-eyebrow">Cross-Day Operations</h4>
            <h2 className="ai-heading">Overlapping <span>Night Shifts</span></h2>
            <p className="ai-subtext">
              Punching in on Monday at 10 PM and punching out on Tuesday at 6 AM breaks 90% of legacy attendance software. Haajri's engine understands continuous labor blocks naturally, parsing them intelligently as a single entity.
            </p>
            <ul className="ai-chk-list">
              <li>Cross-midnight shifts tracked as single entities</li>
              <li>Auto-attributes the shift to the starting date</li>
              <li>Supports 24-hour long continuous mega-shifts</li>
              <li>Handles next-day OT calculation gracefully</li>
            </ul>
          </div>
          <div className="ai-split-vis">
            <div className="ai-image-wrap">
              <img src={IMGS.night} alt="Night Shift Industrial" />
              <div className="ai-vis-overlay" />
              <div className="ai-float-card afc-bl">
                <span>Shift Duration: 08:30 Hrs</span>
                <span className="ai-badge blue">Night Shift</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. AUTO SHIFT DETECTION ── */}
      <section className="ai-sec-pad ai-split-view">
        <div className="ai-inner">
          <div className="ai-split-txt">
            <h4 className="ai-eyebrow">Zero Rostering</h4>
            <h2 className="ai-heading">Auto-Shift <span>Detection</span></h2>
            <p className="ai-subtext">
              Stop manually assigning workers to shifts every week in massive Excel blocks. Haajri takes the worker's first punch and dynamically matches it to the closest pre-configured company shift automatically.
            </p>
            <ul className="ai-chk-list">
              <li>No manual shift mapping required by HR</li>
              <li>Easily handles employees switching shifts daily</li>
              <li>Tolerates overlap proximity (e.g., 8 AM vs 9 AM starts)</li>
              <li>Auto-assigns Weekly Offs (W-OFF) based on absence</li>
            </ul>
          </div>
          <div className="ai-split-vis">
            <div className="ai-image-wrap">
              <img src={IMGS.office} alt="Flexible office workers" />
              <div className="ai-vis-overlay" />
              <div className="ai-float-card afc-tr">
                <span>Punched 08:52</span>
                <span className="ai-badge green">Matched: Morning A</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. ANALYTICS FEATURES GRID ── */}
      <section className="ai-sec-pad ai-bg-alt">
        <div className="ai-inner ai-col-center">
          <h4 className="ai-eyebrow">Enterprise Core</h4>
          <h2 className="ai-heading">Data Cleansing At <span>Scale</span></h2>
          <p className="ai-subtext text-center">
            Managing raw biometric data for 10,000+ employees creates massive datasets. Haajri's engine processes, structures, and audits the data in real-time, yielding insights legacy systems cannot.
          </p>

          <div className="ai-grid-box">
            {FEATURES.map(f => (
              <div className="ai-card" key={f.title}>
                <div className="aic-icon">{f.icon}</div>
                <h3 className="aic-title">{f.title}</h3>
                <p className="aic-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. COMPARISON TABLE ── */}
      <section className="ai-comp-sec">
        <div className="ai-inner ai-col-center">
          <h4 className="ai-eyebrow">The Difference</h4>
          <h2 className="ai-heading">Why HR Upgrades to <span>Haajri</span></h2>
          
          <div className="ai-table-wrap">
            <table className="ai-table">
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>Legacy Biometric Software</th>
                  <th>Haajri AI Engine</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="tbl-feat">Multi-In / Multi-Out</td>
                  <td className="tbl-legacy">Breaks shift calculations completely</td>
                  <td className="tbl-haajri">Natively grouped into continuous blocks</td>
                </tr>
                <tr>
                  <td className="tbl-feat">Night Shifts</td>
                  <td className="tbl-legacy">Records as 2 separate dates</td>
                  <td className="tbl-haajri">Tracks securely as 1 continuous shift</td>
                </tr>
                <tr>
                  <td className="tbl-feat">Shift Rostering</td>
                  <td className="tbl-legacy">Requires manual Excel mapping by HR weekly</td>
                  <td className="tbl-haajri">Zero-touch Auto-Shift Detection</td>
                </tr>
                <tr>
                  <td className="tbl-feat">Anomaly Detection</td>
                  <td className="tbl-legacy">None. HR must visually find errors.</td>
                  <td className="tbl-haajri">AI flags buddy punches and grace-abuse</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 7. DASHBOARD PREVIEW ── */}
      <section className="ai-sec-pad ai-split-view reverse ai-bg-alt">
        <div className="ai-inner">
          <div className="ai-split-txt">
            <h4 className="ai-eyebrow">Visual Timesheets</h4>
            <h2 className="ai-heading">See The Complete <span>Rhythm</span></h2>
            <p className="ai-subtext">
              The Attendance Intelligence dashboard reconstructs every chaotic raw punch into a beautiful, continuous timeline. HR managers can visually spot anomalies, approve exceptions, and finalize payroll data without writing a single VLOOKUP.
            </p>
          </div>
          <div className="ai-split-vis" style={{ flex: 1.5 }}>
            <div className="ai-image-wrap" style={{ height: "400px", border: "5px solid #fff" }}>
              <img src={IMGS.dashboard} alt="Analytics Dashboard" style={{ filter: "saturate(0.9)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. FAQS ── */}
      <section className="ai-faq-sec">
        <div className="ai-inner ai-col-center">
          <h4 className="ai-eyebrow">Common Questions</h4>
          <h2 className="ai-heading">Frequently Asked <span>Questions</span></h2>
          
          <div className="ai-faq-list">
            {FAQS.map((faq, i) => (
              <div className="ai-faq-item" key={i} style={{ textAlign: "left" }}>
                <div className="ai-faq-q">{faq.q}</div>
                <div className="ai-faq-a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. CTA SEC ── */}
      <section className="ai-cta-sec">
        <div className="ai-cta-wrapper">
          <h2 className="ai-cta-title">Stop Fixing Excel Files. Let Haajri Do It.</h2>
          <p className="ai-cta-desc">
            Deploy the most intelligent workforce attendance engine in India. Your payroll team will never have to manually calculate a continuous shift, handle missing punches, or manage split-day OT ever again.
          </p>
          <button className="ai-cta-btn">Schedule a Custom Demo</button>
        </div>
      </section>

    </div>
  );
}
