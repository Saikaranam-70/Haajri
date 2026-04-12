import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const MaterialSystemPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);--danger:#dc2626;--warn:#d97706;}
        *{box-sizing:border-box;margin:0;padding:0;}
        .mat-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}
        
        .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:var(--ink);overflow:hidden;}
        .hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 0%,rgba(222,183,73,0.16) 0%,transparent 65%);}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(222,183,73,0.12);border:1px solid rgba(222,183,73,0.3);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:32px;}
        .hero h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,6rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:28px;letter-spacing:-1px;}
        .hero h1 em{font-style:italic;color:var(--gold);}
        .hero p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.6);max-width:680px;margin:0 auto 48px;line-height:1.75;}
        .hero-ctas{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;}
        .btn-gold{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:var(--gold);color:var(--ink);font-weight:800;font-size:1rem;border-radius:10px;text-decoration:none;transition:all 0.25s;border:none;cursor:pointer;}
        .btn-gold:hover{background:var(--gold-light);transform:translateY(-2px);box-shadow:0 12px 32px rgba(222,183,73,0.35);}
        .btn-outline{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:transparent;color:rgba(255,255,255,0.75);font-weight:700;font-size:1rem;border-radius:10px;text-decoration:none;border:1px solid rgba(255,255,255,0.2);transition:all 0.25s;}
        .btn-outline:hover{border-color:var(--gold);color:var(--gold);}
        .hero-stats{display:flex;gap:48px;justify-content:center;flex-wrap:wrap;margin-top:72px;padding-top:48px;border-top:1px solid rgba(255,255,255,0.08);}
        .hstat{text-align:center;}
        .hstat-num{font-family:'Fraunces',serif;font-size:2.8rem;font-weight:900;color:var(--gold);line-height:1;}
        .hstat-label{font-size:0.82rem;color:rgba(255,255,255,0.45);margin-top:6px;text-transform:uppercase;letter-spacing:0.5px;}

        .section{padding:120px 24px;}
        .container{max-width:1200px;margin:0 auto;}
        .container-sm{max-width:860px;margin:0 auto;}
        .eyebrow{display:inline-block;padding:6px 16px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;color:var(--gold-dark);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .eyebrow-dark{display:inline-block;padding:6px 16px;background:rgba(222,183,73,0.15);border:1px solid rgba(222,183,73,0.3);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .sec-title{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--ink);line-height:1.12;margin-bottom:20px;}
        .sec-title em{font-style:italic;color:var(--gold-dark);}
        .sec-title-white{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--white);line-height:1.12;margin-bottom:20px;}
        .sec-title-white em{font-style:italic;color:var(--gold);}
        .sec-body{font-size:1.05rem;color:var(--ink-soft);line-height:1.8;max-width:600px;}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:48px;}}

        /* LIVE TRACKER */
        .tracker-panel{background:#0f0a02;border-radius:24px;padding:36px;border:1px solid rgba(222,183,73,0.2);box-shadow:0 40px 80px rgba(0,0,0,0.25);}
        .tp-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;}
        .tp-header h3{font-family:'Fraunces',serif;color:var(--gold);font-size:1.2rem;font-weight:700;}
        .tp-live{display:flex;align-items:center;gap:6px;color:rgba(255,255,255,0.4);font-size:0.8rem;}
        .live-dot{width:7px;height:7px;background:#22c55e;border-radius:50%;animation:pulse 2s infinite;box-shadow:0 0 8px rgba(34,197,94,0.6);}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(0.8)}}
        .track-item{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px 20px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:16px;}
        .track-item:last-child{margin-bottom:0;}
        .track-item-info h4{color:var(--white);font-size:0.95rem;font-weight:600;margin-bottom:4px;}
        .track-item-info p{color:rgba(255,255,255,0.4);font-size:0.8rem;}
        .track-badge{padding:5px 12px;border-radius:100px;font-size:0.75rem;font-weight:700;white-space:nowrap;}
        .badge-red{background:rgba(220,38,38,0.2);color:#f87171;border:1px solid rgba(220,38,38,0.3);}
        .badge-yellow{background:rgba(217,119,6,0.2);color:#fbbf24;border:1px solid rgba(217,119,6,0.3);}
        .badge-green{background:rgba(34,197,94,0.2);color:#4ade80;border:1px solid rgba(34,197,94,0.3);}
        .badge-blue{background:rgba(59,130,246,0.2);color:#93c5fd;border:1px solid rgba(59,130,246,0.3);}
        .track-progress{width:100%;height:4px;background:rgba(255,255,255,0.08);border-radius:100px;margin-top:28px;overflow:hidden;}
        .track-progress-fill{height:100%;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));border-radius:100px;width:68%;}

        /* FEATURE GRID */
        .feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:64px;}
        @media(max-width:900px){.feat-grid{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.feat-grid{grid-template-columns:1fr;}}
        .feat-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:36px 28px;transition:all 0.3s;position:relative;overflow:hidden;}
        .feat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));transform:scaleX(0);transform-origin:left;transition:transform 0.3s;}
        .feat-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,0.07);border-color:var(--gold);}
        .feat-card:hover::before{transform:scaleX(1);}
        .feat-icon{font-size:2.2rem;margin-bottom:18px;}
        .feat-card h3{font-family:'Fraunces',serif;font-size:1.3rem;font-weight:700;color:var(--ink);margin-bottom:12px;}
        .feat-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.7;}

        /* FRAUD SECTION */
        .fraud-section{background:var(--ink);}
        .fraud-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.fraud-grid{grid-template-columns:1fr;}}
        .fraud-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:30px;transition:all 0.2s;}
        .fraud-card:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);}
        .fraud-card h4{font-family:'Fraunces',serif;font-size:1.2rem;font-weight:700;color:var(--gold);margin-bottom:10px;}
        .fraud-card p{color:rgba(255,255,255,0.5);font-size:0.92rem;line-height:1.65;}
        .fraud-num{font-family:'Fraunces',serif;font-size:2.5rem;font-weight:900;color:var(--white);margin-top:20px;line-height:1;}
        .fraud-num small{font-size:1rem;color:rgba(255,255,255,0.4);font-family:'Plus Jakarta Sans',sans-serif;font-weight:400;}

        /* PIPELINE */
        .pipeline-section{background:var(--gold-pale);}
        .pipeline{display:flex;gap:0;margin-top:64px;position:relative;}
        .pipeline::before{content:'';position:absolute;top:30px;left:30px;right:30px;height:2px;background:var(--border);z-index:0;}
        .pipeline-step{flex:1;text-align:center;position:relative;z-index:1;padding:0 10px;}
        .ps-circle{width:60px;height:60px;background:var(--gold);border-radius:50%;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;font-size:1.2rem;color:var(--ink);box-shadow:0 0 0 6px var(--gold-pale);}
        .pipeline-step h4{font-family:'Fraunces',serif;font-weight:700;font-size:1rem;color:var(--ink);margin-bottom:8px;}
        .pipeline-step p{color:var(--ink-soft);font-size:0.85rem;line-height:1.55;}
        @media(max-width:700px){.pipeline{flex-direction:column;gap:32px;}.pipeline::before{display:none;}.ps-circle{width:48px;height:48px;font-size:1rem;}}

        /* INTEGRATION */
        .int-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:18px;margin-top:56px;}
        .int-chip{background:var(--white);border:1px solid var(--border);border-radius:14px;padding:22px 18px;text-align:center;font-weight:700;color:var(--ink-mid);font-size:0.9rem;transition:all 0.2s;}
        .int-chip:hover{border-color:var(--gold);background:var(--gold-pale);}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="mat-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Inventory Intelligence</div>
            <h1>Stop Losing <em>12% of Your</em><br />Raw Materials.</h1>
            <p>
              Up to 12% of raw materials on construction and manufacturing sites vanish to theft, phantom shipments, and misallocation. Haajri's Material Intelligence System brings end-to-end transparency to every kilogram of material—from vendor dispatch to site consumption.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Stop Inventory Leaks →</Link>
              <Link to="/contact" className="btn-outline">See ROI Calculator</Link>
            </div>
            <div className="hero-stats">
              <div className="hstat"><div className="hstat-num">12%</div><div className="hstat-label">Avg. Material Loss on Sites</div></div>
              <div className="hstat"><div className="hstat-num">₹4.2L</div><div className="hstat-label">Saved Per Month Per Site</div></div>
              <div className="hstat"><div className="hstat-num">94%</div><div className="hstat-label">GRN Fraud Detection Rate</div></div>
              <div className="hstat"><div className="hstat-num">Real-time</div><div className="hstat-label">Supply Chain Visibility</div></div>
            </div>
          </div>
        </section>

        {/* LIVE TRACKER */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div className="tracker-panel">
                <div className="tp-header">
                  <h3>Live Supply Chain — Site MH-07</h3>
                  <div className="tp-live"><div className="live-dot"></div>Live Feed</div>
                </div>
                {[
                  { name: 'Cement Batch #842', detail: 'Weighbridge mismatch — Expected 10T, Actual 8.5T', badge: 'Shortage', cls: 'badge-red' },
                  { name: 'Steel Rebar 12mm — 45T', detail: 'Dispatched from Raipur depot 6h ago. ETA: Gate 2 in 40 min', badge: 'In Transit', cls: 'badge-yellow' },
                  { name: 'Bricks (Red) — 12,000 units', detail: 'OCR GRN auto-verified against PO #4429. Accepted.', badge: 'Verified', cls: 'badge-green' },
                  { name: 'TMT Bars 16mm — 28T', detail: 'Lab test pending. Awaiting QC officer sign-off.', badge: 'Hold', cls: 'badge-blue' },
                  { name: 'M-Sand Batch #221', detail: 'Weight verified. Stockpile Zone 3 updated automatically.', badge: 'Stocked', cls: 'badge-green' },
                  { name: 'Diesel Drum #9', detail: 'Unexpected movement detected at 02:14 AM — Camera alert fired.', badge: 'Alert', cls: 'badge-red' },
                ].map((item, i) => (
                  <div key={i} className="track-item">
                    <div className="track-item-info">
                      <h4>{item.name}</h4>
                      <p>{item.detail}</p>
                    </div>
                    <div className={`track-badge ${item.cls}`}>{item.badge}</div>
                  </div>
                ))}
                <div style={{ marginTop: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Today's Inventory Accuracy</span>
                    <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 700 }}>96.4%</span>
                  </div>
                  <div className="track-progress"><div className="track-progress-fill" style={{ width: '96.4%' }}></div></div>
                </div>
              </div>
              <div>
                <span className="eyebrow">The Problem</span>
                <h2 className="sec-title">Manual GRNs Are <em>Fraud Waiting</em> to Happen</h2>
                <p className="sec-body">Manual Good Receipt Notes written by entry-level storekeepers—often under pressure from contractors—are India's construction industry's most exploited vulnerability. Weight understatements, quantity padding, and duplicate delivery entries cost large projects ₹50 lakh to ₹2 crore annually.</p>
                <p className="sec-body" style={{ marginTop: '20px' }}>Haajri's Material System eliminates manual GRNs entirely. Every receipt is OCR-verified against the original PO, weighed on integrated digital weighbridges, and logged immutably. Zero manual intervention. Zero manipulation opportunity.</p>
                <div style={{ marginTop: '36px' }}>
                  <Link to="/contact" className="btn-gold">See Live Demo →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE FEATURES */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Core Capabilities</span>
              <h2 className="sec-title">Six Layers of <em>Material Intelligence</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>The Material System is not just an inventory tracker. It's an end-to-end intelligence layer that covers every stage from vendor dispatch to site consumption and wastage analysis.</p>
            </div>
            <div className="feat-grid">
              {[
                { icon: '📷', title: 'OCR-Powered Indent Matching', desc: 'The Haajri mobile app photographs the vendor\'s physical delivery challan. AI extracts items and quantities, cross-verifies them against the approved PO in real time. Discrepancies are flagged before the truck\'s wheels stop rolling.' },
                { icon: '⚖️', title: 'Digital Weighbridge Integration', desc: 'Integrates with portable and fixed weighbridges via Bluetooth. Weight data is captured automatically and matched against the vendor\'s declared tonnage—detecting short deliveries that would otherwise go unnoticed.' },
                { icon: '📹', title: 'Stockpile Vision AI', desc: 'Connect your existing site CCTV. Haajri\'s computer vision models continuously monitor material stockpiles—detecting unauthorized vehicle movement, after-hours access, and unusual material volume changes from overhead camera angles.' },
                { icon: '🔗', title: 'Vendor Reliability Scoring', desc: 'Every vendor is scored on delivery accuracy, time adherence, and quality certification compliance. Repeat short-deliverers are flagged automatically, and procurement teams get data-backed reason to blacklist or renegotiate terms.' },
                { icon: '📊', title: 'Consumption vs. Progress Analytics', desc: 'Cross-references material issued from the store against the daily work progress report. Detects unusual consumption—e.g., 2x cement issued but only standard masonry work logged—flagging potential diversion.' },
                { icon: '📄', title: 'Automated GRN & PO Lifecycle', desc: 'From PO creation to delivery receipt to store issuance to consumption logging—every step is digitized, timestamped, and audit-trail preserved. Eliminates the paper register entirely.' },
              ].map((f, i) => (
                <div key={i} className="feat-card">
                  <div className="feat-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FRAUD TYPES */}
        <section className="section fraud-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow-dark">What We Stop</span>
              <h2 className="sec-title-white">The Four Fraud Types <em>We Eliminate</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>Material fraud in construction has four distinct typologies. Haajri's Material System is specifically engineered to detect and prevent each one.</p>
            </div>
            <div className="fraud-grid">
              {[
                { title: 'Phantom Deliveries', body: 'Vendors invoice for 10 truckloads of aggregate but only 8 arrive. The missing 2 are billed identically. Without weighbridge integration, this is nearly impossible to catch manually.', num: '₹2.1 Cr', small: ' avg. phantom delivery loss per large project' },
                { title: 'Short-Weight Deliveries', body: 'A cement truck dispatches as "50 bags" but arrives with 46. The storekeeper accepts without counting, often incentivized by the transporter. Haajri\'s weighbridge catch detects sub-1% weight variances.', num: '8–15%', small: ' underweight rate on manual GRN sites' },
                { title: 'Material Diversion', body: 'Issued materials are redirected to an adjacent site owned by the same contractor. Consumption-vs-progress analytics flag when material issuance patterns deviate from the work milestone.', num: '₹85L', small: ' avg. diversion loss per large site annually' },
                { title: 'After-Hours Theft', body: 'Diesel, copper wiring, and premium fasteners are the most stolen assets. Haajri\'s vision AI monitors stockpile zones continuously—firing WhatsApp alerts within 90 seconds of unauthorized movement.', num: '<90s', small: ' alert response time for unauthorized access' },
              ].map((f, i) => (
                <div key={i} className="fraud-card">
                  <h4>{f.title}</h4>
                  <p>{f.body}</p>
                  <div className="fraud-num">{f.num}<small>{f.small}</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DELIVERY PIPELINE */}
        <section className="section pipeline-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">End-to-End Coverage</span>
              <h2 className="sec-title">From Vendor Dispatch to <em>Site Consumption</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Haajri's Material System covers the entire lifecycle of every material—not just the gate entry. Every stage is digitized, linked, and auditable.</p>
            </div>
            <div className="pipeline">
              {[
                { num: '1', title: 'PO Creation', body: 'Digital PO raised in Haajri or synced from your ERP. Vendor is notified via SMS.' },
                { num: '2', title: 'Dispatch Tracking', body: 'Vendor scans dispatch QR. GPS tracking begins. ETA calculated for site gate.' },
                { num: '3', title: 'Gate Entry & Weighing', body: 'Truck arrives. Weighbridge captures net weight. Camera captures challan. OCR extracts line items.' },
                { num: '4', title: 'PO Matching & GRN', body: 'AI cross-checks challan against approved PO. Discrepancies escalated. Clean deliveries auto-accepted.' },
                { num: '5', title: 'Stockpile Update', body: 'Inventory ledger updated in real time. Location tagged on site map. Vision AI monitoring activated.' },
                { num: '6', title: 'Consumption Logging', body: 'Materials issued from store logged against work orders. Variance vs. progress report auto-generated daily.' },
              ].map((s, i) => (
                <div key={i} className="pipeline-step">
                  <div className="ps-circle">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ERP INTEGRATIONS */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">ERP & System Integrations</span>
              <h2 className="sec-title">Works Inside Your <em>Existing Stack</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Haajri Material System doesn't replace your ERP—it supercharges it with real-time field data. Bi-directional API sync keeps your central systems current without manual entry.</p>
            </div>
            <div className="int-grid">
              {['SAP MM Module', 'Oracle Procurement', 'Procore Materials', 'Tally Inventory', 'MS Dynamics 365', 'Custom ERP (API)', 'e-Way Bill API', 'GST Portal', 'GSTIN Verification', 'Weighbridge (IoT)', 'CCTV Systems', 'WhatsApp Alerts'].map((int, i) => (
                <div key={i} className="int-chip">{int}</div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Protect Your Material Budget</span>
            <h2>Stop Funding Fraud <em>on Your Own Site.</em></h2>
            <p>Most enterprise projects recoup the full Haajri subscription cost within 6 weeks purely from material leak prevention. Request a free audit of your current material management process.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Request Free Site Audit →</Link>
              <Link to="/contact" className="btn-outline">Download Case Study</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default MaterialSystemPage;