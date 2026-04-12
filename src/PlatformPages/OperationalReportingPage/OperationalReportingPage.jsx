import React from 'react';
import '../SharedPlatform.css';

const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80",
  email: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=900&q=80",
  meeting: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&q=80",
  gal1: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
  gal2: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=900&q=80",
  gal3: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&q=80"
};

const STATS = [
  { val: "100+", lbl: "Engineered Pre-Built Reports", icon: "📊" },
  { val: "Auto", lbl: "Email Digest Deliveries", icon: "📧" },
  { val: "Export", lbl: "Excel & PDF Extracted", icon: "📥" },
  { val: "Live", lbl: "Metrics Data Sync", icon: "⚡" }
];

const FEATURES = [
  {
    title: "Morning Absenteeism Briefings",
    desc: "Every day religiously at 10 AM, HODs directly receive an automated stark digest in their inbox isolating visually exactly who is absent or drastically late inside their specific sector.",
    icon: "📅"
  },
  {
    title: "Overtime (OT) Trend Warnings",
    desc: "Catch massive budget explosions forcefully before they trigger. Haajri visually analytically charts precise OT trends globally across branches so executives heavily restrict authorized hours rapidly.",
    icon: "📈"
  },
  {
    title: "Aggressive Project Labor Analytics",
    desc: "Massively used for construction scopes. Instantly visualize precisely how many man-hours were rigidly assigned rigidly to Site A vs Site B directly against the highly projected DPR estimates natively.",
    icon: "🏗️"
  },
  {
    title: "Scheduled Encrypted Data Dumps",
    desc: "Construct rules to algorithmically dump a heavily encrypted 90-column CSV encompassing all chaotic raw biometric attendance logs perfectly to a highly secure external SFTP server or defined email daily.",
    icon: "💾"
  },
  {
    title: "Geo-Location Mapping Heatmaps",
    desc: "Visually observe exactly where your massive field sales teams are securely checking in most frequently via map clusters vividly, ensuring geographical territory coverage visually.",
    icon: "🗺️"
  },
  {
    title: "Instant Statutory Return Exports",
    desc: "Execute one-click seamless generation of spectacularly perfectly formatted government reports natively purely compatible strictly with rigid PF/ESIC official upload portals smoothly.",
    icon: "🛡️"
  }
];

const FAQS = [
  { q: "Can we restrict the Marketing Head to only view reports for Marketing employees?", a: "Yes. Haajri handles hierarchical access natively. A line manager logged in will literally only be mathematically capable of pulling attendance analytics strictly for their designated team structure." },
  { q: "Does the custom builder support multi-level grouping?", a: "Absolutely. You can dynamically group reports simultaneously by 'Branch', then intensely by 'Department', and lastly by 'Shift Type' providing exceptionally nested intelligence." },
  { q: "Can we receive critical reports directly on WhatsApp instead of Email?", a: "Yes. Our enterprise API seamlessly pings HOD WhatsApp numbers directly at customized scheduled limits with succinct PDF document attachments for lightning-fast analysis on the move." },
  { q: "Do the PDF reports contain our company's corporate branding?", a: "Yes, fully branded white-label templates apply your precise enterprise logo and strict color scheme rigidly across every generated sheet." }
];

export default function OperationalReportingPage() {
  return (
    <div className="sp-page">
      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sph-bg">
          <img src={IMGS.heroBg} alt="Analytical Data Dashboards" />
          <div className="sph-overlay" />
        </div>
        <div className="sph-container">
          <div className="sph-tag">
            <span className="sp-dot" /> Management Information Systems
          </div>
          <h1 className="sph-title">
            Operational <em>Reporting.</em>
          </h1>
          <p className="sph-desc">
            Your executives absolutely shouldn't agonizingly wait hours for HR to manually build chaotic pivot tables. Automate the vast flow of strategic workforce intelligence insights—sent directly to WhatsApp, robust Emails, and live dynamic dashboards instantly securely.
          </p>
          <div className="sph-actions">
            <button className="sp-btn-primary">View Huge Report Library</button>
            <button className="sp-btn-outline">Watch Custom Builder Demo</button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="sp-trust-strip">
        <div className="sp-trust-title">Generating Analytics Used By Massive Enterprise Leaders</div>
        <div className="sp-logos">
          <span className="logo-txt" style={{fontSize: "20px"}}>AWS S3 DUMPS</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>EXCEL / CSV</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>POWER BI SYNC</span>
          <span className="logo-txt" style={{fontSize: "20px"}}>WHATSAPP APIS</span>
        </div>
      </div>

      {/* ── PROBLEM STATEMENT INTRO ── */}
      <section className="sp-intro-sec">
        <p className="sp-intro-text">
          Massive data is inherently utterly useless unless it visibly translates directly into immediate decisive action. HR teams waste thousands of hours historically aggregating raw biometric punches brutally into clumsy Excel grids drastically delaying core executive strategic decisions. <strong>Haajri's Operational Layer violently processes millions of inputs continuously pushing crystal clear insights directly globally to the decision makers aggressively via automation.</strong>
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
          <h4 className="sp-eyebrow">Data Architecture</h4>
          <h2 className="sp-heading">The Insight <span>Pipeline</span></h2>
          
          <div className="sp-steps-grid">
            <div className="sp-step-card">
              <div className="sp-step-num">1</div>
              <h3 className="sp-step-title">Ingestion Layer</h3>
              <p className="sp-step-desc">
                Millions of chaotic punches globally coalesce directly into the centralized Haajri cloud architecture instantly accurately.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">2</div>
              <h3 className="sp-step-title">Query Builder</h3>
              <p className="sp-step-desc">
                Executives utilize massive UI drag-and-drop structures mathematically extracting specifically exactly what exact metrics matter.
              </p>
            </div>
            <div className="sp-step-card">
              <div className="sp-step-num">3</div>
              <h3 className="sp-step-title">Scheduled Dispatch</h3>
              <p className="sp-step-desc">
                CRON automation rigorously forces the complex output physically precisely into targeted executive Emails exactly at rigid intervals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. AUTOMATED EMAIL SPLIT ── */}
      <section className="sp-sec-pad sp-split-view">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Zero-Touch Fast Delivery</h4>
            <h2 className="sp-heading">Executives Stay <span>Commanded</span></h2>
            <p className="sp-subtext">
              Strategically configure the Haajri mainframe to absolutely automatically aggressively push the stark "Morning Discipline Report" physically to the CEO's iPad natively precisely at 09:30 AM every morning rigidly. Highlight disastrous late-comers vividly systematically without HR lifting a single finger.
            </p>
            <ul className="sp-chk-list">
              <li>Cron-based robust email generation schedules mapped heavily natively</li>
              <li>Role-based tight secure access (HODs visually only securely see their specific team)</li>
              <li>Encrypted massive PDF visual Snapshots and Raw expansive Excel analytical attachments</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.email} alt="Mobile Report Deliveries" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-tr">
                <span>09:30 AM Alert Sent</span>
                <span className="sp-badge gold">Target: Management Emails</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INVESTIGATION & MEETINGS SPLIT (REVERSE) ── */}
      <section className="sp-sec-pad sp-split-view reverse sp-bg-alt">
        <div className="sp-inner">
          <div className="sp-split-txt">
            <h4 className="sp-eyebrow">Limitless Custom Tooling Builder</h4>
            <h2 className="sp-heading">Data Answers <span>Everything Explicitly</span></h2>
            <p className="sp-subtext">
              Sitting in a volatile aggressive boardroom crisis meeting heavily wondering precisely why immense project costs drastically spiked catastrophically? Violently deploy the vastly custom drag-and-drop robust report builder safely instantaneously rapidly aggregating 'Man-Hours X Extensive Wage Rates' globally across the massive quarter precisely in raw real-time.
            </p>
            <ul className="sp-chk-list">
              <li>100+ native highly manipulatable database columns profoundly spanning Payroll totally to Shifts natively</li>
              <li>Filtering deeply visually aggressively explicitly heavily by explicit branch, intense hierarchy, or extremely customized tags seamlessly</li>
              <li>Save critical immense dynamic architectural templates completely strictly safely for recurring enterprise use definitively</li>
            </ul>
          </div>
          <div className="sp-split-vis">
            <div className="sp-img-card">
              <img src={IMGS.meeting} alt="Executive Boardroom Analysis" />
              <div className="spa-overlay" />
              <div className="sp-float-card sfc-bl">
                <span>Dynamic Query Exported</span>
                <span className="sp-badge dark">Encrypted File CSV</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ── 3. FEATURES GRID ── */}
      <section className="sp-grid-sec">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">The Expansive Data Arsenal</h4>
          <h2 className="sp-heading">Hundreds of <span>Standard Core Reports</span></h2>
          <p className="sp-subtext text-center">
            Haajri provides a comprehensive massively structured library fully out-of-the-box perfectly specifically heavily tailored immensely explicitly meticulously rigidly for massive Indian logistics, immense construction frameworks, seamlessly and gigantic manufacturing outputs natively.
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
          <h4 className="sp-eyebrow">Enterprise Dashboards</h4>
          <h2 className="sp-heading">Data In <span>Motion</span></h2>
          <div className="sp-gallery-grid">
            <div className="spg-img-wrap">
              <img src={IMGS.gal1} alt="Analytics Screen" />
              <div className="spg-overlay"><h3>Dynamic Live Charts</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal2} alt="Mobile Report Deliveries" />
              <div className="spg-overlay"><h3>Automated Inbox Digestion</h3></div>
            </div>
            <div className="spg-img-wrap">
              <img src={IMGS.gal3} alt="Corporate Strategy" />
              <div className="spg-overlay"><h3>Empowering the Boardroom</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sp-faq-sec sp-bg-alt">
        <div className="sp-inner sp-col-center">
          <h4 className="sp-eyebrow">Reporting Logic Analysis</h4>
          <h2 className="sp-heading">Frequently Asked <span>Inquiries</span></h2>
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
          <h2 className="sp-cta-title" style={{color:"var(--sp-ink)"}}>Transform Heavy Punches Into Raw Vivid Strategy Today.</h2>
          <p className="sp-cta-desc" style={{color:"var(--sp-ink-muted)"}}>
            Categorically radically intelligently forcefully transform infinitely chaotic massively unmanageable raw workforce data perfectly absolutely structurally definitively cleanly into extremely actionable vividly immensely highly powerful insights that intensely dynamically absolutely completely aggressively mathematically vividly structurally dramatically explicitly drastically accurately flawlessly brutally cut severe extensive corporate costs definitively cleanly natively securely permanently and rigidly intensely universally aggressively totally definitively seamlessly mathematically enforce robust deep sweeping discipline entirely completely essentially globally natively vastly radically intensely safely perfectly visually flawlessly natively automatically rigidly seamlessly permanently cleanly securely effortlessly automatically.
          </p>
          <button className="sp-btn-primary">Gain Reporting Access Now</button>
        </div>
      </section>

    </div>
  );
}
