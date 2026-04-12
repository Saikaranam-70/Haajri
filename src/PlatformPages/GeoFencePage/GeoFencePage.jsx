import React, { useState } from 'react';
import './GeoFencePage.css';

const IMGS = {
  heroMap:      "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=80", // map and pin
  satMap:       "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80", // Earth from space / network
  dashboard:    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80", // tech UI dashboard
  construction: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80", // worksite
  fieldWorker:  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=80", // field worker
  spoofGuard:   "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&q=80", // cybersecurity
  office:       "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80", // corporate office
};

const FEATURES = [
  {
    icon: "🗺️",
    title: "Polygon Geofencing",
    desc: "Don't settle for simple radius circles. Draw exact site boundaries using custom polygons to fit odd-shaped properties, construction sites, and remote campuses."
  },
  {
    icon: "🛡️",
    title: "Mock Location Defense",
    desc: "Advanced OS-level detection blocks mock GPS apps, VPN spoofing, and developer mode location overrides. Fake punches are instantly flagged."
  },
  {
    icon: "🔋",
    title: "Zero Battery Drain",
    desc: "Unlike constant tracking apps, Haajri optimally pings location only during punch-in/out and specific shift hours, saving worker battery life."
  },
  {
    icon: "📡",
    title: "Offline Coordinates",
    desc: "No internet? No problem. The app grabs raw GPS satellite coordinates, hashes the timestamp, and pushes the tamper-proof data once back online."
  },
  {
    icon: "📍",
    title: "Multi-Site Auto-Detect",
    desc: "Employees assigned to multiple locations or branches are automatically checked into the correct site based on proximity."
  },
  {
    icon: "📈",
    title: "Live Breadcrumbs",
    desc: "For field executives, enable 'waypoint tracking' to get periodic location updates without draining battery, visualized on an admin map."
  }
];

export default function GeoFencePage() {
  const [activeIndustry, setActiveIndustry] = useState('construction');

  const industryData = {
    construction: {
      title: "Construction & Infrastructure",
      desc: "Draw precise polygon fences around scattered job sites. Verify that daily-wage workers and sub-contractors are actually on the mud before their attendance logs in.",
      img: IMGS.construction,
      tags: ["Polygon Maps", "Offline Check-in", "Contractor View"]
    },
    fieldSales: {
      title: "Field Sales & Logistics",
      desc: "Track client visits and delivery drops. Sales agents can only punch their meetings when they are within 50 meters of the client's mapped address.",
      img: IMGS.fieldWorker,
      tags: ["Live Tracking", "Client Geotags", "Reimbursement Sync"]
    },
    corporate: {
      title: "Corporate Campuses",
      desc: "Eliminate proxy attendance and tailgating. Combine Geo-fencing with Face ID to ensure employees are strictly at their designated office building.",
      img: IMGS.office,
      tags: ["Multi-Branch", "Wi-Fi IP Binding", "Shift Integration"]
    }
  };

  const activeContent = industryData[activeIndustry];

  return (
    <div className="gf-page">
      
      {/* ── HERO SECTION ── */}
      <section className="gf-hero">
        <div className="gfh-bg">
          <img src={IMGS.heroMap} alt="Map Background" />
          <div className="gfh-glow" />
          <div className="gfh-grid" />
        </div>
        
        <div className="gfh-container">
          <div className="gfh-content">
            <div className="gfh-pill">
              <span className="dot-pulse" /> Precision Tracking Engine
            </div>
            <h1 className="gfh-title">
              Location-Locked <em>Attendance Zones.</em>
            </h1>
            <p className="gfh-desc">
              Define virtual boundaries around your worksites. 
              Haajri's Geo-Fence Engine ensures that employees can only check in when they are physically present, eliminating remote proxy attendance.
            </p>
            <div className="gfh-actions">
              <button className="gf-btn-primary">Create Your First Fence</button>
              <button className="gf-btn-outline">See How It Works</button>
            </div>
          </div>

          <div className="gfh-visual">
            <div className="map-card">
              <img src={IMGS.satMap} alt="Satellite fencing view" />
              <div className="mc-overlay" />
              
              {/* Radar Animation */}
              <div className="radar">
                <div className="radar-beam" />
              </div>
              
              {/* Target / Pulse */}
              <div className="map-pin">
                <div className="pin-circle" />
                <div className="pin-pulse" />
              </div>

              {/* Status Chips */}
              <div className="mc-chip mcc-top">
                <div className="mcc-icon">🎯</div>
                <div>
                  <div className="mcc-lbl">Target Site</div>
                  <div className="mcc-val">Surat Plant Area B</div>
                </div>
              </div>
              <div className="mc-chip mcc-bot">
                <div className="mcc-dot ok" />
                <span>Geofence Status: Verified ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <div className="gf-stats-bar">
        <div className="gfs-item">
          <div className="gfs-val">3m</div>
          <div className="gfs-lbl">GPS Accuracy</div>
        </div>
        <div className="gfs-item">
          <div className="gfs-val">100%</div>
          <div className="gfs-lbl">Spoof Proof</div>
        </div>
        <div className="gfs-item">
          <div className="gfs-val">∞</div>
          <div className="gfs-lbl">Custom Polygons</div>
        </div>
        <div className="gfs-item">
          <div className="gfs-val">0</div>
          <div className="gfs-lbl">Hardware Initialized</div>
        </div>
      </div>

      {/* ── ANTI-SPOOF & TECH SUMMARY ── */}
      <section className="gf-split">
        <div className="gfs-container">
          <div className="gfs-text">
            <h4 className="gf-eyebrow">Mock Location Defense</h4>
            <h2 className="gf-heading">Fake GPS Apps Don't Stand a <span>Chance</span></h2>
            <p className="gf-subtext">
              Typical HR apps can be easily tricked by $1 "Fake GPS" tools. Haajri's engine sits deeper.
            </p>
            <ul className="gf-check-list">
              <li>Detects "Allow Mock Locations" in Developer Settings</li>
              <li>Flags abnormal GPS jump sequences (teleportation)</li>
              <li>Cross-references network IP geolocation vs GPS satellites</li>
              <li>Rejects altered timestamps from manipulated device clocks</li>
            </ul>
          </div>
          <div className="gfs-image-wrap">
            <img src={IMGS.spoofGuard} alt="Anti Spoof Guard" />
            <div className="gfs-img-glow" />
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="gf-features">
        <div className="gff-container">
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h4 className="gf-eyebrow">Engine Features</h4>
            <h2 className="gf-heading">Precision Location Intelligence</h2>
            <p className="gf-subtext" style={{ margin: "0 auto" }}>
              Tailored for complex Indian site environments where standard location services fail.
            </p>
          </div>
          
          <div className="gff-grid">
            {FEATURES.map((feat, idx) => (
              <div className="gff-card" key={idx}>
                <div className="gff-icon">{feat.icon}</div>
                <h3 className="gff-title">{feat.title}</h3>
                <p className="gff-desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS STEPS ── */}
      <section className="gf-steps-sec">
        <div className="gfs-container" style={{ flexDirection: "column" }}>
          <div className="gf-text-center">
            <h4 className="gf-eyebrow">Deployment</h4>
            <h2 className="gf-heading">Live in <span>3 Simple Steps</span></h2>
          </div>
          
          <div className="gf-steps-flex">
            <div className="gf-step">
              <div className="gfs-num">01</div>
              <h3>Draw Boundaries</h3>
              <p>Admin uses the dashboard map tool to outline the physical borders of your workspace or office.</p>
            </div>
            <div className="gf-step-connector" />
            <div className="gf-step">
              <div className="gfs-num">02</div>
              <h3>Employee Arrives</h3>
              <p>Worker opens the Haajri app inside the zone. Background GPS triangulates position within seconds.</p>
            </div>
            <div className="gf-step-connector" />
            <div className="gf-step">
              <div className="gfs-num">03</div>
              <h3>Verification & Log</h3>
              <p>Combined with Face ID, the location is verified. The successful punch is immediately synced to HR.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── INDUSTRY USE CASES ── */}
      <section className="gf-industries">
        <div className="gfi-container">
          <div className="gfi-sidebar">
            <h4 className="gf-eyebrow">Tailored Solutions</h4>
            <h2 className="gf-heading" style={{ fontSize: "36px" }}>Perfect for Any <span>Workforce</span></h2>
            <div className="gfi-tabs">
              <button 
                className={`gfi-tab ${activeIndustry === 'construction' ? 'active' : ''}`}
                onClick={() => setActiveIndustry('construction')}
              >
                Construction & Infra
              </button>
              <button 
                className={`gfi-tab ${activeIndustry === 'fieldSales' ? 'active' : ''}`}
                onClick={() => setActiveIndustry('fieldSales')}
              >
                Field Sales & Logistics
              </button>
              <button 
                className={`gfi-tab ${activeIndustry === 'corporate' ? 'active' : ''}`}
                onClick={() => setActiveIndustry('corporate')}
              >
                Corporate Campuses
              </button>
            </div>
          </div>
          
          <div className="gfi-content">
            <div className="gfi-card">
              <img src={activeContent.img} alt={activeContent.title} className="gfi-card-img" />
              <div className="gfi-card-body">
                <h3>{activeContent.title}</h3>
                <p>{activeContent.desc}</p>
                <div className="gfi-tags">
                  {activeContent.tags.map(t => (
                    <span className="gfi-tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ── */}
      <section className="gf-dashboard-sec">
        <div className="gfd-container">
          <div className="gf-text-center">
            <h2 className="gf-heading" style={{ color: "var(--ink)" }}>Admin Map Dashboard</h2>
            <p className="gf-subtext" style={{ margin: "0 auto", paddingBottom: "40px" }}>
              See where your workforce is in real-time, completely unified with your biometric attendance logs.
            </p>
          </div>
          <div className="gfd-image">
            <img src={IMGS.dashboard} alt="Geofence Admin Dashboard" className="dash-img" />
            <div className="dash-overlay" />
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="gf-cta">
        <div className="gfc-content">
          <h2 className="gfc-title">Ready to Lock Down Your Sites?</h2>
          <p className="gfc-desc">
            No expensive bio-metric machines. Just accurate satellite geometry combined with AI facial recognition. Start tracking your attendance cleanly today.
          </p>
          <div className="gfc-actions">
            <button className="gf-btn-primary" style={{ background: "var(--ink)", color: "var(--surface)" }}>Start Free Trial</button>
            <button className="gf-btn-outline" style={{ borderColor: "var(--ink)", color: "var(--ink)" }}>Request Demo</button>
          </div>
        </div>
      </section>
      
    </div>
  );
}
