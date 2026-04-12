import React from 'react';
import './PolicyRulesPage.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1400&q=80",
  abstract: "https://images.unsplash.com/photo-1507925922893-ce33a4666d9b?w=900&q=80", // Gear/Tech
  ot: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80", // Factory worker
  leave: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&q=80", // Calendar Planner
  outdoor: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=80", // Field staff
  compliance: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80", // Audit/Paperwork
  roster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80", // Dashboard
  team: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80", // Team meeting
};

const STATS = [
  { val: "0 Hr", lbl: "Payroll Leakage", icon: "💰" },
  { val: "100%", lbl: "Automated OT", icon: "⏱️" },
  { val: "24/7", lbl: "Roster Management", icon: "📅" },
  { val: "Auto", lbl: "Late Deductions", icon: "✂️" }
];

const LEAVE_TYPES = [
  { title: "Casual Leave (CL)", desc: "Auto-credited monthly or yearly. Configurable lapse rules at year-end.", icon:"🏖️" },
  { title: "Sick Leave (SL)", desc: "Requires medical attachment beyond 3 days. Prorated distribution.", icon:"💊" },
  { title: "Earned Leave (EL)", desc: "Accrues exactly based on days present. Carried forward with statutory limits.", icon:"📈" },
  { title: "Maternity / Paternity", desc: "Statutory paid leave compliant with the Maternity Benefit Act.", icon:"🍼" },
  { title: "Compensatory Off (CO)", desc: "Automatically converts holiday OT work into redeemable rest days.", icon:"🔁" },
  { title: "Loss of Pay (LOP)", desc: "Triggered automatically when negative leave balance is hit.", icon:"📉" }
];

export default function PolicyRulesPage() {
  return (
    <div className="pr-page">
      
      {/* ── HERO SECTION ── */}
      <section className="pr-hero">
        <div className="prh-bg">
          <img src={IMGS.heroBg} alt="Office Planning Background" />
          <div className="prh-overlay" />
        </div>
        
        <div className="prh-container">
          <div className="prh-tag">
            <span className="pr-dot" /> HR Compliance Automation
          </div>
          <h1 className="prh-title">
            The Policy & Rules <em>Engine.</em>
          </h1>
          <p className="prh-desc">
            Stop relying on manual spreadsheets. Encode your complex company policies for Overtime, Late Marks, Leaves, and Shifts directly into Haajri's rules engine.
          </p>
          <div className="prh-actions">
            <button className="pr-btn-primary">Automate My Payroll</button>
            <button className="pr-btn-outline">View Rule Examples</button>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="pr-stats-strip">
        {STATS.map(s => (
          <div className="prs-item" key={s.lbl}>
            <div className="prs-icon">{s.icon}</div>
            <div>
              <div className="prs-val">{s.val}</div>
              <div className="prs-lbl">{s.lbl}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── 1. LATE MARKS SPLIT ── */}
      <section className="pr-split-module pr-bg-alt">
        <div className="pr-inner">
          <div className="pr-split-text">
            <h4 className="pr-eyebrow">Late Marks & Deductions</h4>
            <h2 className="pr-heading">Fair & Mathematical <span>Deductions</span></h2>
            <p className="pr-subtext">
              "If late by 15 mins for 3 days, deduct half-day." Setup any complex late mark logic without lifting a finger. 
              The engine automatically calculates grace periods, tracks recurrence across the month, and applies exact wage deductions.
            </p>
            <ul className="pr-list-check">
              <li>Configurable grace period minutes per shift</li>
              <li>Half Day vs Full Day deduction thresholds</li>
              <li>Short leave extraction for missing hours</li>
              <li>Exceptions allowed for authorized late-ins</li>
            </ul>
          </div>
          <div className="pr-split-vis">
            <div className="pr-img-card">
              <img src={IMGS.abstract} alt="Rules abstract" />
              <div className="pra-overlay" />
              <div className="pra-floating-card top-right">
                <span>Rule: 3x Late-in = -0.5 Day</span>
                <span className="badge-red">Active</span>
              </div>
              <div className="pra-floating-card bottom-left">
                <span>Grace Period: 15 Mins</span>
                <span className="badge-green">Checked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. OVERTIME SPLIT (REVERSE) ── */}
      <section className="pr-split-module reverse">
        <div className="pr-inner">
          <div className="pr-split-text">
            <h4 className="pr-eyebrow">Overtime (OT) Automation</h4>
            <h2 className="pr-heading">Strictly Authorized <span>Extra Hours</span></h2>
            <p className="pr-subtext">
              Control runaway OT costs. Set exact boundaries for pre-shift, post-shift, or holiday OT. Discard minor early punch-ins and only approve manager-authorized OT hours.
            </p>
            <ul className="pr-list-check">
              <li>Time-rounding (e.g. round down to nearest 30 mins)</li>
              <li>Single OT vs Double OT (1.5x / 2.0x multipliers)</li>
              <li>Maximum OT cap per month as per factory laws</li>
              <li>Manager workflow for OT validation</li>
            </ul>
          </div>
          <div className="pr-split-vis">
            <div className="pr-img-card">
              <img src={IMGS.ot} alt="Factory OT Worker" />
              <div className="pra-overlay" />
              <div className="pra-floating-card top-right">
                <span>Post-Shift Hours: 02:45</span>
                <span className="badge-blue">Logged</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. LEAVE CASCADING GRID ── */}
      <section className="pr-grid-sec pr-bg-alt">
        <div className="pr-inner pr-col-center">
          <h4 className="pr-eyebrow">Leave Accruals</h4>
          <h2 className="pr-heading">Granular Leave <span>Management</span></h2>
          <p className="pr-subtext text-center">
            Automate your entire leave policy. Leaves are credited based on tenure and hours worked, handled effortlessly across complex organizational hierarchies.
          </p>

          <div className="prg-grid">
            {LEAVE_TYPES.map(l => (
              <div className="prg-card" key={l.title}>
                <div className="prgc-icon">{l.icon}</div>
                <h3>{l.title}</h3>
                <p>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. OUTDOOR DUTY SPLIT ── */}
      <section className="pr-split-module">
        <div className="pr-inner">
          <div className="pr-split-text">
            <h4 className="pr-eyebrow">Outdoor Duty Tracking</h4>
            <h2 className="pr-heading">Track Field Staff <span>Without Penalty</span></h2>
            <p className="pr-subtext">
              Sales, delivery, and executives travelling outside the office should not be marked absent. The Outdoor Duty module tracks their remote GPS check-ins and categorizes them correctly in payroll.
            </p>
            <ul className="pr-list-check">
              <li>Mark specific days as "Out on Duty" via dashboard</li>
              <li>Link with employee expense claims and travel logs</li>
              <li>GPS-verifiable tracking via Geo-Fence Engine</li>
              <li>Dual-pay setups for remote travel allowances</li>
            </ul>
          </div>
          <div className="pr-split-vis">
            <div className="pr-img-card">
              <img src={IMGS.outdoor} alt="Tracking Outdoor Teams" />
              <div className="pra-overlay" />
              <div className="pra-floating-card bottom-left">
                <span>OD Checked In: Client Site</span>
                <span className="badge-green">Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. INTELLIGENT ROSTER SPLIT (REVERSE) ── */}
      <section className="pr-split-module reverse pr-bg-alt">
        <div className="pr-inner">
          <div className="pr-split-text">
            <h4 className="pr-eyebrow">Shift Logic</h4>
            <h2 className="pr-heading">Intelligent Shift <span>Rostering</span></h2>
            <p className="pr-subtext">
              Auto-detect shifts based on punch times. Handle overlapping night shifts, continuous double shifts, and flexible weekly offs seamlessly. You don't have to manually assign schedules if you don't want to.
            </p>
            <ul className="pr-list-check">
              <li>Auto-Shift Detection via punch proximity</li>
              <li>Multi-in/out tracking for continuous shifts</li>
              <li>Night-shift day carryover boundary logic</li>
              <li>Dynamic Weekly Off (W-Off) detection</li>
            </ul>
          </div>
          <div className="pr-split-vis">
            <div className="pr-shift-visual" style={{ marginTop: 0 }}>
              <div className="psv-head">Weekly Roster Matrix</div>
              <div className="psv-body">
                {[
                  { name:"General Shift A",  hrs:"09:00 - 18:00", active:true },
                  { name:"Night Shift C",    hrs:"22:00 - 06:00", active:true },
                  { name:"Flexi Core Time",  hrs:"10:00 - 16:00", active:false },
                  { name:"Weekend Maintenance", hrs:"08:00 - 14:00", active:true },
                ].map((s, i) => (
                  <div className="psv-row" key={i}>
                    <div className="psvr-left">
                      <div className="shift-dot" style={{background: s.active?"#16a34a":"var(--pr-ink-muted)"}} />
                      <span>{s.name}</span>
                    </div>
                    <div className="psvr-right">{s.hrs}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. COMPLIANCE & AUDIT SPLIT (DARK) ── */}
      <section className="pr-split-module pr-bg-dark">
        <div className="pr-inner">
          <div className="pr-split-text">
            <h4 className="pr-eyebrow">Statutory Confidence</h4>
            <h2 className="pr-heading">Ready for <span>Indian Labour Laws</span></h2>
            <p className="pr-subtext">
              All rules programmed into the Haajri engine are configured to be 100% compliant with Indian statutory requirements natively. Be ready for any audit.
            </p>
            <ul className="pr-list-check pr-list-dark">
              <li>Compliant with the Factories Act 1948 registers</li>
              <li>Generates Form-11 and Muster Rolls dynamically</li>
              <li>PF, PT, MLW, ESIC logic caps built-in</li>
              <li>State-level compliance modifications easily tunable</li>
            </ul>
          </div>
          <div className="pr-split-vis">
            <div className="pr-img-card">
              <img src={IMGS.compliance} alt="Legal Compliance Forms" />
              <div className="pra-overlay" />
              <div className="pra-floating-card top-right">
                <span>Form 25 Muster Roll</span>
                <span className="badge-gold">Export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. TESTIMONIALS ── */}
      <section className="pr-test-sec">
        <div className="pr-inner pr-col-center">
          <h4 className="pr-eyebrow">Trusted by HR</h4>
          <h2 className="pr-heading">Who Relies on the <span>Engine?</span></h2>
          <div className="pr-test-grid">
            {[
              { q: "It used to take us 4 days to calculate OT and Late Marks manually at month end. Now we just export the final data on the 1st of every month.", name: "Sanjay K.", role:"Plant HR Manager" },
              { q: "Our remote sales team had massive proxy attendance issues. The Outdoor Duty rules tightly coupled with GPS Geo-fencing solved it overnight.", name: "Neha D.", role:"Operations Head" },
              { q: "Implementing custom Pro-Rata leave logic across 3 different corporate branches was complex until we migrated to the Haajri rules engine.", name: "Vinod R.", role:"VP of HR" },
            ].map((t, i) => (
              <div className="prf-card" key={i} style={{ padding: "32px", textAlign: "left", background: "#fff" }}>
                <div style={{ color: "var(--pr-gold)", fontSize: "20px", marginBottom: "16px" }}>★★★★★</div>
                <p style={{ fontStyle: "italic", fontSize: "15px", color: "var(--pr-ink-muted)", marginBottom: "24px", lineHeight: "1.7" }}>"{t.q}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "var(--pr-gold)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", color: "var(--pr-ink)" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "800", color: "var(--pr-ink)" }}>{t.name}</div>
                    <div style={{ fontSize: "11px", color: "var(--pr-ink-muted)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CTA ── */}
      <section className="pr-cta-sec">
        <div className="pr-cta-wrapper">
          <h2 className="pr-cta-title">Export Clean Data to Payroll</h2>
          <p className="pr-cta-desc">
            Because Haajri processes all the complex math upfront, you get a clean file with exact payable days, OT hours, and short timings. Ready for Tally, Zoho, or Keka.
          </p>
          <div className="pr-cta-actions">
            <button className="pr-btn-dark">Talk to an HR Expert</button>
            <button className="pr-btn-outline" style={{borderColor: "var(--pr-ink)"}}>View Integration Docs</button>
          </div>
        </div>
      </section>

    </div>
  );
}
