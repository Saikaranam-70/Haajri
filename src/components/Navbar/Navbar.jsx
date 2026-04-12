// import { useState, useRef, useEffect } from "react";
// import logo from "../../assets/logo-8-light.svg";
// import "./Navbar.css";

// // ---- data ----
// const modulesData = [
//   {
//     group: "Industries",
//     items: [
//       { name: "Facility Management", desc: "Manage workforce attendance across facility sites." },
//       { name: "Manpower and Staffing", desc: "Track contract staffing workforce and attendance." },
//       { name: "Cleaning and Janitorial Services", desc: "Monitor cleaning staff attendance and job tracking." },
//     ],
//   },
//   {
//     group: "Business Segments",
//     items: [
//       { name: "Construction", desc: "Track site workers attendance with GPS and face recognition." },
//       { name: "Retail Chain", desc: "Manage attendance across multiple retail outlets." },
//       { name: "Other Contract and Multi-site Workforce", desc: "Attendance tracking for distributed workforce operations." },
//     ],
//   },
//   {
//     group: "Operations",
//     items: [
//       { name: "Supply Chain and Logistics", desc: "Track warehouse and logistics workforce attendance." },
//       { name: "Manufacturing", desc: "Manage factory workers attendance and shifts." },
//     ],
//   },
// ];

// const solutionsData = [
//   {
//     group: "Attendance Systems",
//     icon: "📋",
//     items: [
//       { name: "Face Recognition Attendance", desc: "AI powered face verification attendance system." },
//       { name: "GPS Geofenced Attendance", desc: "Location restricted attendance using GPS geofencing." },
//       { name: "Reports & Analytics", desc: "Detailed workforce reports and attendance analytics." },
//       { name: "Overtime Tracking Software", desc: "Track overtime automatically with attendance data." },
//       { name: "Cloud based Time and Attendance", desc: "Secure cloud attendance management platform." },
//     ],
//   },
//   {
//     group: "Time & Workforce Management",
//     icon: "⏱️",
//     items: [
//       { name: "Mobile Based Attendance", desc: "Employees mark attendance using mobile devices." },
//       { name: "Time and Attendance", desc: "Complete employee time tracking solution." },
//       { name: "Shift Scheduling", desc: "Plan and manage employee shift schedules easily." },
//       { name: "Enterprise Time and Attendance", desc: "Advanced enterprise workforce management system." },
//       { name: "Job based Time Tracking", desc: "Track employee work time for specific jobs." },
//     ],
//   },
//   {
//     group: "Workforce Operations",
//     icon: "👥",
//     items: [
//       { name: "Contract Workers Attendance", desc: "Manage and track contract workforce attendance." },
//       { name: "Time off Management", desc: "Handle employee leave and time off requests." },
//       { name: "Time Tracking", desc: "Monitor working hours and productivity." },
//       { name: "Workforce Management", desc: "Comprehensive workforce planning and tracking." },
//     ],
//   },
// ];

// // ---- Desktop MegaMenu ----
// function MegaMenu({ data, isOpen }) {
//   if (!isOpen) return null;
//   return (
//     <div className="mega-menu">
//       <div className="mega-inner">
//         {data.map((col) => (
//           <div className="mega-col" key={col.group}>
//             <p className="mega-group-title">
//               {col.icon && <span>{col.icon}</span>}
//               {col.group}
//             </p>
//             <div className="mega-divider" />
//             {col.items.map((item) => (
//               <div className="mega-item" key={item.name}>
//                 <a href="#" className="mega-item-name">{item.name}</a>
//                 <span className="mega-item-desc">{item.desc}</span>
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ---- Mobile Accordion Section ----
// function DrawerAccordion({ label, data }) {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="drawer-section">
//       <button
//         className={`drawer-toggle ${open ? "open" : ""}`}
//         onClick={() => setOpen((p) => !p)}
//       >
//         {label}
//         <span className="drawer-chevron">▼</span>
//       </button>

//       <div className={`drawer-submenu ${open ? "open" : ""}`}>
//         {data.map((group) => (
//           <div className="drawer-submenu-group" key={group.group}>
//             <p className="drawer-submenu-group-title">
//               {group.icon && <span>{group.icon} </span>}
//               {group.group}
//             </p>
//             {group.items.map((item) => (
//               <a key={item.name} href="#" className="drawer-sub-item">
//                 {item.name}
//               </a>
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ---- Main Navbar ----
// export default function Navbar() {
//   const [activeMenu, setActiveMenu] = useState(null); // 'modules' | 'solutions' | null
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const navRef = useRef(null);

//   // Scroll detection
//   useEffect(() => {
//     const onScroll = () => {
//   if (window.scrollY > 80) {
//     setScrolled(true);
//   } else {
//     setScrolled(false);
//   }
// };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close mega menu on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setActiveMenu(null);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   // Lock body scroll when mobile drawer is open
//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [mobileOpen]);

//   const handleMenuEnter = (menu) => setActiveMenu(menu);
//   const handleNavLeave = () => setActiveMenu(null);

//   return (
//     <>
//       {/* Add "over-dark-hero" to className below if your hero has a dark bg */}
//       <nav
//         className={`haajri-nav ${scrolled ? "scrolled" : ""}`}
//         ref={navRef}
//         onMouseLeave={handleNavLeave}
//       >
//         <div className="nav-inner">
//           {/* Logo */}
//           <a href="/" className="logo-wrap">
//             <img src={logo} alt="Haajri Logo" />
//           </a>

//           {/* Desktop centre links */}
//           <div className="desktop-links">
//             <button
//               className={`nav-btn ${activeMenu === "modules" ? "active" : ""}`}
//               onMouseEnter={() => handleMenuEnter("modules")}
//             >
//               Modules <span className="chevron">▼</span>
//             </button>
//             <button
//               className={`nav-btn ${activeMenu === "solutions" ? "active" : ""}`}
//               onMouseEnter={() => handleMenuEnter("solutions")}
//             >
//               Solutions <span className="chevron">▼</span>
//             </button>
//             <a href="#stories" className="nav-link-plain">Customer Stories</a>
//             <a href="#clarity" className="nav-link-plain">Clarity by Haajri</a>
//           </div>

//           {/* Desktop right actions */}
//           <div className="desktop-actions">
//             <a href="#pricing" className="nav-link-plain">Pricing</a>
//             <a href="#login" className="nav-link-plain">Login</a>
//             <a href="#contact" className="contact-btn">Contact sales</a>
//           </div>

//           {/* Hamburger */}
//           <button
//             className={`hamburger ${mobileOpen ? "open" : ""}`}
//             onClick={() => setMobileOpen((p) => !p)}
//             aria-label="Toggle menu"
//           >
//             <span />
//             <span />
//             <span />
//           </button>
//         </div>

//         {/* Desktop Mega Menus */}
//         <MegaMenu data={modulesData} isOpen={activeMenu === "modules"} />
//         <MegaMenu data={solutionsData} isOpen={activeMenu === "solutions"} />
//       </nav>

//       {/* Mobile Drawer */}
//       {mobileOpen && (
//         <div className="mobile-drawer">
//           <div className="drawer-panel">
//             {/* Header */}
//             <div className="drawer-header">
//               <a href="/" className="logo-wrap">
//                 <img src={logo} alt="Haajri Logo" />
//               </a>
//               <button className="close-btn" onClick={() => setMobileOpen(false)}>✕</button>
//             </div>

//             {/* Nav items */}
//             <nav className="drawer-nav">
//               <DrawerAccordion label="Modules" data={modulesData} />
//               <DrawerAccordion label="Solutions" data={solutionsData} />
//               <a href="#stories" className="drawer-link">Customer Stories</a>
//               <a href="#clarity" className="drawer-link">Clarity by Haajri</a>
//               <a href="#pricing" className="drawer-link">Pricing</a>
//               <a href="#login" className="drawer-link">Login</a>
//             </nav>

//             {/* CTA */}
//             <div className="drawer-cta">
//               <a href="#contact" className="drawer-contact-btn">Contact Sales</a>
//             </div>
//           </div>

//           {/* Overlay */}
//           <div className="drawer-overlay" onClick={() => setMobileOpen(false)} />
//         </div>
//       )}
//     </>
//   );
// }


// // import { useState, useEffect, useRef } from "react";
import logo from '../../assets/logo-8-light.svg'
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

/* ─── DATA ─────────────────────────────────────────────────────────────── */
const NAV = {
  Products: [
    { name: "Labour Suite", desc: "Workforce attendance & labour control", uri: "/labor-suite" },
    { name: "Factory Suite", desc: "Shift operations & payroll automation", uri: "/factory-suite" },
    { name: "Project Suite", desc: "DPR & contractor reconciliation", uri: "/project-suite" },
    { name: "Workforce Intelligence", desc: "Analytics & workforce insights", uri: "/workflowintelligence" },
    { name: "Supervisor Mobile App", desc: "Field operations & reporting", uri: "/supervisor" },
  ],
  Platform: [
    { name: "Face ID Verification", desc: "Liveness detection & anti-proxy system", uri: "/face-verification" },
    { name: "Geo-Fence Engine", desc: "Location-locked attendance zones", uri: "/geofencing" },
    { name: "Policy & Rules Engine", desc: "Leave, OT, late marks, outdoor duty", uri: "/policy-rules" },
    { name: "Attendance Intelligence", desc: "Multi-in/out, shift and roster logic", uri: "/attendance-intel" },
    { name: "Financial Control Layer", desc: "Advances, imprest & expenses", uri: "/financial-control" },
    { name: "Salary & Payroll Engine", desc: "Automated salary sheet generation", uri: "/salary-payroll" },
    { name: "Audit & Compliance", desc: "PF, PT, MLW, ESIC, Form-11", uri: "/audit-compliance" },
    { name: "Asset & Device Management", desc: "Device registry and tool tracking", uri: "/asset-device" },
    { name: "Employee Finance System", desc: "Personal loan & advance management", uri: "/employee-finance" },
    { name: "Operational Reporting", desc: "Auto reports for HOD & management", uri: "/operational-reporting" },
  ],
  Solutions: {
    columns: [
      {
        heading: "Construction",
        items: [
          { name: "PMC", desc: "Project monitoring workforce control", uri: "/industry/construction/pmc" },
          { name: "General Contractors", desc: "Site labour verification", uri: "/industry/construction/contractors" },
          { name: "Architects", desc: "DPR & work evidence visibility", uri: "/industry/construction/architects" },
          { name: "Builders & Developers", desc: "Multi-project manpower management", uri: "/industry/construction/builders" },
          { name: "Government Tenders", desc: "Compliance & labour audit", uri: "/industry/construction/govt-tenders" },
        ],
      },
      {
        heading: "Manufacturing",
        items: [
          { name: "Factories", desc: "Shift discipline & attendance control", uri: "/industry/manufacturing/factories" },
          { name: "Plant Operations", desc: "Workforce productivity monitoring", uri: "/industry/manufacturing/plant-ops" },
          { name: "Warehouse Teams", desc: "Labour and logistics management", uri: "/industry/manufacturing/warehouse" },
          { name: "Industrial Contractors", desc: "Vendor workforce tracking", uri: "/industry/manufacturing/industrial-contractors" },
          { name: "Corporate HR", desc: "Payroll & compliance automation", uri: "/industry/manufacturing/corporate-hr" },
        ],
      },
      {
        heading: "Contract Workforce",
        items: [
          { name: "Staffing Companies", desc: "Workforce deployment tracking", uri: "/industry/contract/staffing" },
          { name: "Facility Management", desc: "Multi-client workforce control", uri: "/industry/contract/facility" },
          { name: "Security Agencies", desc: "Guard attendance monitoring", uri: "/industry/contract/security" },
          { name: "Manpower Contractors", desc: "Labour reconciliation system", uri: "/industry/contract/manpower" },
        ],
      },
      {
        heading: "Retail Chains",
        items: [
          { name: "Marble & Stone Dealers", desc: "Warehouse labour tracking", uri: "/industry/retail/marble" },
          { name: "Plywood & Veneer Chains", desc: "Store workforce monitoring", uri: "/industry/retail/plywood" },
          { name: "Building Material Stores", desc: "Staff and labour management", uri: "/industry/retail/building-materials" },
          { name: "Showroom Networks", desc: "Sales team attendance tracking", uri: "/industry/retail/showrooms" },
        ],
      },
    ],
  },
  Innovation: [
    { name: "Haajri AI Chatbot", desc: "Conversational workforce assistance", uri: "/innovation/ai-chatbot" },
    { name: "OCR Worker Registration", desc: "0.5 second Aadhaar onboarding", uri: "/innovation/ocr-registration" },
    { name: "AI Predict Console", desc: "Workforce behavior prediction", uri: "/innovation/predict-console" },
    { name: "Worker Grading System", desc: "Skill and reliability scoring", uri: "/innovation/grading-system" },
    { name: "Indent & Material System", desc: "PO based material inward tracking", uri: "/innovation/material-system" },
    { name: "Smart Devices", desc: "Face terminals and IoT attendance devices", uri: "/innovation/smart-devices" },
    { name: "Karam ID App", desc: "Worker identity & digital labour card", uri: "/innovation/karam-id" },
  ],
  Company: [
    { name: "About Haajri", desc: "Vision and product story", uri: "/company/about-haajri" },
    { name: "About Vitorscape", desc: "Parent AI mechatronics company", uri: "/company/about-vitorscape" },
    { name: "Careers", desc: "Join the Haajri team", uri: "/company/careers" },
    { name: "Contact", desc: "Sales and support", uri: "/company/contact" },
    { name: "Partner Program", desc: "Implementation & channel partners", uri: "/company/partner-program" },
  ],
};

/* ─── SMALL COMPONENTS ──────────────────────────────────────────────────── */
const Chevron = ({ open }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
    style={{ transition: "transform .24s", transform: open ? "rotate(180deg)" : "none" }}>
    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BurgerIcon = ({ open }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    {open ? (
      <>
        <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ) : (
      <>
        <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    )}
  </svg>
);

const DropItem = ({ name, desc, uri }) => {
  const [hov, setHov] = useState(false);
  return (
    <Link to={uri || "/"} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "flex", gap: 10, padding: "8px 10px", borderRadius: 8, cursor: "pointer",
          background: hov ? "rgba(240,165,0,.09)" : "transparent",
          transition: "background .16s",
        }}
      >
        <span style={{
          width: 5, height: 5, borderRadius: "50%", marginTop: 7, flexShrink: 0,
          background: hov ? "#d4900a" : "rgba(0,0,0,.15)",
          transition: "background .16s",
        }} />
        <div>
          <div style={{
            fontSize: 13, fontWeight: 500, fontFamily: "'Syne',sans-serif",
            color: hov ? "#1a0f00" : "#3a2e10",
            transition: "color .16s", lineHeight: 1.3,
          }}>{name}</div>
          <div style={{
            fontSize: 11, color: "#a09060",
            fontFamily: "'DM Sans',sans-serif", marginTop: 2,
          }}>{desc}</div>
        </div>
      </div>
    </Link>
  );
};

const Panel = ({ name, data, open }) => {
  const isSol = name === "Solutions";
  const isPlatform = name === "Platform";
  const isInno = name === "Innovation";
  const items = Array.isArray(data) ? data : null;

  return (
    <div style={{
      position: "absolute",
      top: "calc(100% + 10px)",
      left: isSol ? "50%" : isPlatform ? "-90px" : "-10px",
      transform: isSol
        ? `translateX(-50%) translateY(${open ? 0 : -6}px)`
        : `translateY(${open ? 0 : -6}px)`,
      minWidth: isSol ? 820 : isPlatform ? 360 : 290,
      background: "#fffdf5",
      backdropFilter: "blur(28px) saturate(180%)",
      WebkitBackdropFilter: "blur(28px) saturate(180%)",
      border: "1px solid rgba(200,160,0,.18)",
      borderRadius: 14,
      padding: isSol ? "22px" : "14px",
      boxShadow: "0 12px 48px rgba(180,120,0,.12)",
      opacity: open ? 1 : 0,
      visibility: open ? "visible" : "hidden",
      transition: "opacity .22s ease, transform .22s ease, visibility .22s",
      zIndex: 2000,
      pointerEvents: open ? "auto" : "none",
    }}>
      {/* top accent line */}
      <div style={{
        position: "absolute", top: 0, left: "20%", right: "20%", height: 2,
        background: "linear-gradient(90deg,transparent,rgba(240,165,0,.4),transparent)",
        borderRadius: 2,
      }} />

      {isSol ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
          {data.columns.map(col => (
            <div key={col.heading}>
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: ".12em",
                color: "#d4900a", textTransform: "uppercase",
                fontFamily: "'Syne',sans-serif", marginBottom: 10,
              }}>{col.heading}</div>
              {col.items.map(i => <DropItem key={i.name} {...i} />)}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: isPlatform ? "1fr 1fr" : "1fr", gap: 2 }}>
          {isInno && (
            <div style={{
              gridColumn: "1/-1", marginBottom: 10,
              padding: "5px 10px", borderRadius: 7,
              background: "rgba(240,165,0,.1)",
              border: "1px solid rgba(240,165,0,.25)",
              fontSize: 11, color: "#a06800",
              fontFamily: "'Syne',sans-serif", fontWeight: 600,
            }}>✦ Most exciting section</div>
          )}
          {items.map(i => <DropItem key={i.name} {...i} />)}
        </div>
      )}
    </div>
  );
};

const MobSub = ({ name, desc, uri }) => (
  <Link to={uri || "/"} style={{ textDecoration: "none" }}>
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 9,
      padding: "9px 12px", borderRadius: 8, cursor: "pointer",
    }}>
      <span style={{
        width: 4, height: 4, borderRadius: "50%",
        background: "rgba(0,0,0,.2)", marginTop: 7, flexShrink: 0,
      }} />
      <div>
        <div style={{
          fontSize: 13, fontWeight: 500, color: "#3a2e10",
          fontFamily: "'Syne',sans-serif", lineHeight: 1.3,
        }}>{name}</div>
        <div style={{
          fontSize: 11, color: "#a09060",
          fontFamily: "'DM Sans',sans-serif", marginTop: 2,
        }}>{desc}</div>
      </div>
    </div>
  </Link>
);

/* ─── NAVBAR ────────────────────────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExp, setMobileExp] = useState(null);
  const leaveTimer = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const enter = name => { clearTimeout(leaveTimer.current); setActive(name); };
  const leave = () => { leaveTimer.current = setTimeout(() => setActive(null), 120); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .hn-link {
          display:flex;align-items:center;gap:5px;
          font-family:'Syne',sans-serif;font-size:13.5px;font-weight:500;
          color:#1a1208;
          cursor:pointer;padding:6px 11px;border-radius:8px;
          border:none;background:none;white-space:nowrap;
          transition:color .18s,background .18s;
        }
        .hn-link:hover,.hn-link.on { color:#000; background:rgba(0,0,0,.07); }

        .hn-demo {
          display:inline-flex;align-items:center;gap:6px;
          font-family:'Syne',sans-serif;font-size:13px;font-weight:700;
          color:#1a0f00;
          background:linear-gradient(135deg,#f5c842,#f0a500);
          border:none;border-radius:10px;padding:9px 20px;cursor:pointer;
          box-shadow:0 4px 18px rgba(240,165,0,.3);
          position:relative;overflow:hidden;
          transition:transform .2s,box-shadow .2s;white-space:nowrap;
        }
        .hn-demo:hover { transform:translateY(-1px); box-shadow:0 8px 28px rgba(240,165,0,.46); }
        .hn-demo::before {
          content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.25),transparent);
          transition:left .48s;
        }
        .hn-demo:hover::before { left:100%; }

        .hn-burger {
          background:rgba(0,0,0,.06);
          border:1px solid rgba(0,0,0,.15);
          border-radius:9px;width:40px;height:40px;
          display:flex;align-items:center;justify-content:center;
          cursor:pointer;color:#1a1208;
          transition:background .2s,border-color .2s,color .2s;
        }
        .hn-burger.open {
          background:rgba(240,165,0,.15);
          border-color:rgba(240,165,0,.4);
          color:#a06800;
        }

        .mob-row {
          display:flex;justify-content:space-between;align-items:center;
          padding:14px 0;border-bottom:1px solid rgba(0,0,0,.07);
          font-family:'Syne',sans-serif;font-size:15px;font-weight:500;
          color:#3a2e10;cursor:pointer;transition:color .18s;
        }
        .mob-row.on { color:#1a0f00; }

        @media(min-width:1025px){.hn-burger{display:none!important;}}
        @media(max-width:1024px){.hn-desk{display:none!important;}}
        @media(max-width:560px){.hn-demo-d{display:none!important;}}
      `}</style>

      {/* ══ NAVBAR ══ */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 999 }}>
        {/* glass bg */}
        {/* <div style={{
          position: "absolute", inset: 0,
          background: scrolled ? "rgba(253,248,238,.95)" : "transparent",
          backdropFilter: scrolled ? "blur(22px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(22px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,160,0,.18)" : "none",
          boxShadow: scrolled ? "0 4px 24px rgba(180,120,0,.1)" : "none",
          transition: "all .38s ease",
        }} /> */}
        <div style={{
          position: "absolute",
          inset: 0,

          // ✨ Glass base
          background: scrolled
            ? "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.15))"
            : "transparent",

          // ✨ Strong blur for glass feel
          backdropFilter: scrolled
            ? "blur(18px) saturate(180%)"
            : "none",
          WebkitBackdropFilter: scrolled
            ? "blur(18px) saturate(180%)"
            : "none",

          // ✨ Subtle border glow
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.25)"
            : "none",

          // ✨ Inner shine (IMPORTANT)
          boxShadow: scrolled
            ? "inset 0 1px rgba(255,255,255,0.6), 0 8px 30px rgba(0,0,0,0.08)"
            : "none",

          transition: "all .4s ease",
        }} />
        {scrolled && (
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
            background: "linear-gradient(90deg,transparent,rgba(210,150,0,.35),rgba(240,180,0,.28),rgba(210,150,0,.35),transparent)",
          }} />
        )}

        <div style={{
          position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 24px",
          height: scrolled ? 60 : 68,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          transition: "height .38s ease",
        }}>

          {/* LOGO */}
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
            <img
              src={logo}
              alt="Haajri"
              style={{ height: 30, width: "auto" }}
              onError={e => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            {/* text fallback */}
            <div style={{ display: "none", alignItems: "baseline", gap: 2 }}>
              <span style={{
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22,
                color: "#1a0f00", letterSpacing: "-.03em",
              }}>haajri</span>
              <span style={{
                width: 6, height: 6, borderRadius: "50%", display: "inline-block",
                marginBottom: 12,
                background: "linear-gradient(135deg,#f5c842,#f0a500)",
                boxShadow: "0 0 7px rgba(240,165,0,.55)",
              }} />
            </div>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hn-desk" style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {Object.entries(NAV).map(([name, data]) => (
              <div key={name} style={{ position: "relative" }}
                onMouseEnter={() => enter(name)} onMouseLeave={leave}>
                <button className={`hn-link${active === name ? " on" : ""}`}>
                  {name} <Chevron open={active === name} />
                </button>
                <Panel name={name} data={data} open={active === name} />
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="hn-demo hn-demo-d">Book Demo</button>
            <button
              className={`hn-burger${mobileOpen ? " open" : ""}`}
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <BurgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </nav>

      {/* ══ MOBILE DRAWER ══ */}
      {/* backdrop */}
      <div onClick={() => setMobileOpen(false)} style={{
        position: "fixed", inset: 0, zIndex: 1097,
        background: "rgba(0,0,0,.2)", backdropFilter: "blur(3px)",
        opacity: mobileOpen ? 1 : 0,
        visibility: mobileOpen ? "visible" : "hidden",
        transition: "opacity .3s, visibility .3s",
      }} />

      {/* drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 1098,
        width: "min(360px,88vw)",
        background: "#fffdf5",
        backdropFilter: "blur(36px)",
        borderLeft: "1px solid rgba(200,160,0,.18)",
        transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform .38s cubic-bezier(.4,0,.2,1)",
        display: "flex", flexDirection: "column", overflowY: "auto",
      }}>
        {/* drawer top */}
        <div style={{
          padding: "18px 22px",
          borderBottom: "1px solid rgba(0,0,0,.07)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#1a0f00" }}>
            Menu
          </span>
          <button onClick={() => setMobileOpen(false)} style={{
            background: "rgba(0,0,0,.06)", border: "1px solid rgba(0,0,0,.1)",
            borderRadius: 8, width: 32, height: 32,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#5a4a20", fontSize: 18,
          }}>×</button>
        </div>

        {/* nav list */}
        <div style={{ padding: "6px 22px 24px", flex: 1 }}>
          {Object.entries(NAV).map(([name, data]) => (
            <div key={name}>
              <div
                className={`mob-row${mobileExp === name ? " on" : ""}`}
                onClick={() => setMobileExp(mobileExp === name ? null : name)}
              >
                <span>{name}</span>
                <Chevron open={mobileExp === name} />
              </div>
              <div style={{
                maxHeight: mobileExp === name ? 600 : 0,
                overflow: "hidden",
                transition: "max-height .38s cubic-bezier(.4,0,.2,1)",
              }}>
                <div style={{ paddingBottom: 8 }}>
                  {Array.isArray(data)
                    ? data.map(i => <MobSub key={i.name} {...i} />)
                    : data.columns.map(col => (
                      <div key={col.heading} style={{ marginBottom: 14 }}>
                        <div style={{
                          fontSize: 10, fontWeight: 700, letterSpacing: ".12em",
                          color: "#d4900a", textTransform: "uppercase",
                          fontFamily: "'Syne',sans-serif", padding: "8px 12px 4px",
                        }}>{col.heading}</div>
                        {col.items.map(i => <MobSub key={i.name} {...i} />)}
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 18 }}>
            <button className="hn-demo" style={{ width: "100%", justifyContent: "center", padding: "12px 20px", fontSize: 14 }}>
              Book Demo
            </button>
          </div>
        </div>

        {/* footer */}
        <div style={{
          padding: "14px 22px",
          borderTop: "1px solid rgba(200,160,0,.12)",
          display: "flex", justifyContent: "space-between",
        }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, color: "rgba(0,0,0,.22)" }}>
            Clarity by Haajri
          </span>
          <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, color: "rgba(0,0,0,.18)" }}>
            IP Notice
          </span>
        </div>
      </div>
    </>
  );
}


