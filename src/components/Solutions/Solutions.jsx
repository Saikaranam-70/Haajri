import { useState } from "react";
import schedule from '../../assets/schedule.png'

const features = [
  {
    id: "time-capture",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    ),
    label: "Time\nCapture",
    heading: "Truein Time Capture: Clock-in & Job Tracking",
    subheading:
      "Get accurate, fraud-resistant clock-ins across jobs and sites for remote and multi-site teams.",
    bullets: [
      "Robust Face Recognition",
      "Mobile Based",
      "GPS Geofencing",
      "Multiple Clock-in Options",
      "Offline Clock-in",
      "Activity Punch",
    ],
    image: schedule,
    badges: ["Mobile Based", "Kiosk Mode", "Supervisor's Phone"],
  },
  {
    id: "job-tracking",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-4 0v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    label: "Job and Activity\nTracking",
    heading: "Job and Activity Tracking",
    subheading: "",
    bullets: [
      "Tag time by job or activity",
      "Advanced Job Scheduling",
      "Track multiple tasks in one shift",
      "Add cost codes for billing",
      "See job-level hours and costs",
      "Supervisor review and correction",
    ],
    image: "https://placehold.co/560x340/dbeafe/1e40af?text=Job+Tracking+Dashboard",
    badges: [],
  },
  {
    id: "overtime",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="3" x2="9" y2="5" />
        <line x1="15" y1="3" x2="15" y2="5" />
        <circle cx="15" cy="15" r="3" />
        <line x1="15" y1="13" x2="15" y2="15" />
        <line x1="16.2" y1="16.2" x2="15" y2="15" />
      </svg>
    ),
    label: "Overtime and\nBreak Rules",
    heading: "Overtime and Break Rules",
    subheading: "Configure overtime thresholds and break policies that apply automatically.",
    bullets: [
      "Daily & weekly overtime rules",
      "Auto break deductions",
      "Custom pay period settings",
      "State-specific compliance",
      "Alerts for overtime approaching",
      "Overtime approval workflows",
    ],
    image: "https://placehold.co/560x340/dbeafe/1e40af?text=Overtime+Rules+Panel",
    badges: [],
  },
  {
    id: "timesheets",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="16" y2="17" />
      </svg>
    ),
    label: "Timesheets\nManagement",
    heading: "Timesheets Management",
    subheading: "Auto-generated, accurate timesheets ready for payroll export.",
    bullets: [
      "Auto-generated timesheets",
      "Multi-level approvals",
      "Edit & correction requests",
      "Payroll-ready exports",
      "Audit trail for every change",
      "Bulk approve timesheets",
    ],
    image: "https://placehold.co/560x340/dbeafe/1e40af?text=Timesheets+Management",
    badges: [],
  },
  {
    id: "shift-scheduling",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <path d="M2 20c0-4 2.7-7 6-7h8c3.3 0 6 3 6 7" />
        <path d="M14 15l2 2 4-4" />
      </svg>
    ),
    label: "Shift\nScheduling",
    heading: "Shift Scheduling",
    subheading: "Build and manage employee schedules with ease, reducing conflicts.",
    bullets: [
      "Drag-and-drop scheduling",
      "Recurring shift templates",
      "Shift swap requests",
      "Conflict detection",
      "Employee availability tracking",
      "Automated shift notifications",
    ],
    image: "https://placehold.co/560x340/dbeafe/1e40af?text=Shift+Scheduling",
    badges: [],
  },
  {
    id: "reports",
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
        <polyline points="10 10 8 12 10 14" />
      </svg>
    ),
    label: "Reports &\nIntegrations",
    heading: "Reports & Integrations",
    subheading: "Get deep workforce insights and connect with your existing HR and payroll tools.",
    bullets: [
      "Pre-built payroll reports",
      "Custom report builder",
      "Export to CSV / Excel",
      "QuickBooks & ADP integration",
      "API access for custom builds",
      "Scheduled report delivery",
    ],
    image: "https://placehold.co/560x340/dbeafe/1e40af?text=Reports+Dashboard",
    badges: [],
  },
];

export default function Solutions() {
  const [active, setActive] = useState("time-capture");
  const current = features.find((f) => f.id === active);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css');

        :root {
          --bg: #fefce8;
          --bg-card: #fff9c4;
          --blue-primary: #1e40af;
          --blue-active: #2563eb;
          --blue-light: #dbeafe;
          --text-main: #1e293b;
          --text-muted: #64748b;
          --check: #2563eb;
          --border: #e2e8f0;
          --tab-hover: #fef08a;
          --shadow: 0 4px 24px rgba(37,99,235,0.10);
        }

        .truein-wrapper {
          background: var(--bg);
          font-family: 'DM Sans', sans-serif;
          color: var(--text-main);
          padding: 48px 0 64px;
          min-height: 100vh;
        }

        .truein-section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
          text-align: center;
        }

        .truein-section-sub {
          text-align: center;
          color: var(--text-muted);
          font-size: 1.05rem;
          margin-bottom: 40px;
        }

        /* ── Tabs ── */
        .truein-tabs {
          display: flex;
          gap: 10px;
          flex-wrap: nowrap;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
          justify-content: center;
          margin-bottom: 36px;
        }
        .truein-tabs::-webkit-scrollbar { display: none; }

        .truein-tab {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border-radius: 14px;
          background: #fff;
          border: 1.5px solid var(--border);
          cursor: pointer;
          transition: all 0.22s ease;
          white-space: pre-line;
          min-width: 130px;
          flex-shrink: 0;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-main);
          box-shadow: 0 1px 4px rgba(0,0,0,0.05);
          line-height: 1.3;
        }
        .truein-tab:hover {
          background: var(--tab-hover);
          border-color: var(--blue-active);
          transform: translateY(-2px);
        }
        .truein-tab.active {
          background: var(--blue-active);
          border-color: var(--blue-active);
          color: #fff;
          box-shadow: 0 6px 20px rgba(37,99,235,0.28);
          transform: translateY(-2px);
        }
        .truein-tab .tab-icon {
          flex-shrink: 0;
          opacity: 0.85;
        }

        /* ── Content Panel ── */
        .truein-panel {
          background: linear-gradient(135deg, #fffde7 0%, #e3f0ff 100%);
          border-radius: 24px;
          padding: 48px 48px 40px;
          border: 1.5px solid #fde68a;
          box-shadow: var(--shadow);
          animation: fadeIn 0.35s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .truein-left-bar {
          width: 4px;
          min-height: 24px;
          background: var(--blue-active);
          border-radius: 4px;
          margin-right: 14px;
          flex-shrink: 0;
        }

        .truein-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.4rem, 2.5vw, 1.9rem);
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.25;
        }

        .truein-subheading {
          font-size: 0.97rem;
          color: var(--text-muted);
          margin-top: 8px;
          line-height: 1.6;
        }

        .truein-bullets {
          list-style: none;
          padding: 0;
          margin: 24px 0 0;
        }
        .truein-bullets li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.97rem;
          font-weight: 500;
          color: var(--text-main);
          margin-bottom: 13px;
        }
        .truein-check {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          color: var(--check);
        }

        /* ── Image area ── */
        .truein-img-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .truein-img-wrap img {
          width: 100%;
          max-width: 540px;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(37,99,235,0.18);
          border: 2px solid #bfdbfe;
        }

        .truein-badge-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 16px;
          justify-content: center;
        }
        .truein-badge {
          background: #fff;
          border: 1.5px solid var(--border);
          border-radius: 8px;
          padding: 7px 18px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }

        /* ── Section header block ── */
        .truein-header-block {
          display: flex;
          align-items: flex-start;
          margin-bottom: 10px;
        }

        /* ── Responsive ── */
        @media (max-width: 991px) {
          .truein-panel { padding: 32px 24px 28px; }
          .truein-tabs { justify-content: flex-start; }
        }
        @media (max-width: 767px) {
          .truein-panel { padding: 24px 16px 20px; }
          .truein-img-wrap { margin-top: 28px; }
          .truein-tab { min-width: 110px; padding: 10px 14px; font-size: 0.82rem; }
        }
      `}</style>

      <div className="truein-wrapper">
        <div className="container-xl px-3 px-md-4">

          {/* Page heading */}
          <h1 className="truein-section-title">Solutions for Your Workforce</h1>

          {/* Tabs */}
          <div className="truein-tabs">
            {features.map((f) => (
              <button
                key={f.id}
                className={`truein-tab ${active === f.id ? "active" : ""}`}
                onClick={() => setActive(f.id)}
              >
                <span className="tab-icon">{f.icon}</span>
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div className="truein-panel" key={active}>
            <div className="row align-items-center g-4">

              {/* Left: text */}
              <div className="col-12 col-lg-5">
                <div className="truein-header-block">
                  <div className="truein-left-bar" />
                  <div>
                    <h2 className="truein-heading">{current.heading}</h2>
                    {current.subheading && (
                      <p className="truein-subheading">{current.subheading}</p>
                    )}
                  </div>
                </div>

                <ul className="truein-bullets">
                  {current.bullets.map((b, i) => (
                    <li key={i}>
                      <svg className="truein-check" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: image */}
              <div className="col-12 col-lg-7">
                <div className="truein-img-wrap">
                  <img src={current.image} alt={current.heading} />
                </div>
                {/* {current.badges.length > 0 && (
                  <div className="truein-badge-row">
                    {current.badges.map((b) => (
                      <span className="truein-badge" key={b}>{b}</span>
                    ))}
                  </div>
                )} */}
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}