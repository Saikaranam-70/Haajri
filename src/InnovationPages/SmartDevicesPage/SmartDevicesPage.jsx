import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SmartDevicesPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .devices-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--white);background:#0a0a0a;overflow-x:hidden;}
        
        .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:radial-gradient(circle at 50% 0%,#1a1000 0%,#000 100%);overflow:hidden;}
        .hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 50% at 50% 0%,rgba(222,183,73,0.14) 0%,transparent 65%);}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(222,183,73,0.1);border:1px solid rgba(222,183,73,0.25);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:32px;}
        .hero h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,6rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:28px;letter-spacing:-1px;}
        .hero h1 em{font-style:italic;color:var(--gold);}
        .hero p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.55);max-width:680px;margin:0 auto 48px;line-height:1.75;}
        .hero-ctas{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;}
        .btn-gold{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:var(--gold);color:#0a0a0a;font-weight:800;font-size:1rem;border-radius:10px;text-decoration:none;transition:all 0.25s;border:none;cursor:pointer;}
        .btn-gold:hover{background:var(--gold-light);transform:translateY(-2px);box-shadow:0 12px 32px rgba(222,183,73,0.4);}
        .btn-outline-white{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:transparent;color:rgba(255,255,255,0.7);font-weight:700;font-size:1rem;border-radius:10px;text-decoration:none;border:1px solid rgba(255,255,255,0.15);transition:all 0.25s;}
        .btn-outline-white:hover{border-color:var(--gold);color:var(--gold);}
        .hero-stats{display:flex;gap:48px;justify-content:center;flex-wrap:wrap;margin-top:72px;padding-top:48px;border-top:1px solid rgba(255,255,255,0.06);}
        .hstat-num{font-family:'Fraunces',serif;font-size:2.8rem;font-weight:900;color:var(--gold);line-height:1;}
        .hstat-label{font-size:0.82rem;color:rgba(255,255,255,0.4);margin-top:6px;text-transform:uppercase;letter-spacing:0.5px;}
        
        .section{padding:120px 24px;}
        .section-light{background:#fff;color:var(--ink);}
        .section-pale{background:var(--gold-pale);color:var(--ink);}
        .section-dark{background:#0f0f0f;}
        .container{max-width:1200px;margin:0 auto;}
        .container-sm{max-width:860px;margin:0 auto;}
        .eyebrow{display:inline-block;padding:6px 16px;background:rgba(222,183,73,0.12);border:1px solid rgba(222,183,73,0.25);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .eyebrow-gold{display:inline-block;padding:6px 16px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;color:var(--gold-dark);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .sec-title{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--white);line-height:1.12;margin-bottom:20px;}
        .sec-title em{font-style:italic;color:var(--gold);}
        .sec-title-ink{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--ink);line-height:1.12;margin-bottom:20px;}
        .sec-title-ink em{font-style:italic;color:var(--gold-dark);}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:48px;}}

        /* DEVICE MOCKUP */
        .device-wrap{display:flex;justify-content:center;position:relative;padding:40px 0;}
        .device-glow-ring{position:absolute;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(222,183,73,0.15) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-50%);}
        .device-body{width:280px;height:480px;background:#111;border:10px solid #1e1e1e;border-radius:32px;position:relative;overflow:hidden;box-shadow:0 60px 100px rgba(0,0,0,0.8),inset 0 0 30px rgba(255,255,255,0.03);}
        .device-screen-bg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(222,183,73,0.15) 0%,rgba(0,0,0,0) 60%);}
        .device-notch{width:60px;height:6px;background:#1e1e1e;border-radius:100px;margin:12px auto 0;}
        .face-scan-zone{width:140px;height:140px;border:2px dashed rgba(0,255,180,0.7);border-radius:24px;margin:30px auto 0;display:flex;align-items:center;justify-content:center;position:relative;}
        .face-scan-zone::before{content:'';position:absolute;inset:0;background:radial-gradient(circle,rgba(0,255,180,0.08) 0%,transparent 70%);}
        .face-scan-label{font-size:0.65rem;color:rgba(0,255,180,0.8);font-weight:700;letter-spacing:1px;text-align:center;}
        .scan-line-h{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#00ffb4,transparent);animation:scanH 2s infinite;opacity:0.7;}
        @keyframes scanH{0%{top:10%}50%{top:90%}100%{top:10%}}
        .device-brand{text-align:center;margin-top:24px;}
        .device-brand h3{font-family:'Fraunces',serif;color:var(--gold);font-size:1.3rem;font-weight:700;}
        .device-brand p{color:rgba(255,255,255,0.3);font-size:0.75rem;margin-top:2px;}
        .device-status-row{display:flex;justify-content:center;gap:12px;margin-top:16px;flex-wrap:wrap;}
        .device-status{padding:4px 12px;border-radius:100px;font-size:0.7rem;font-weight:700;}
        .ds-green{background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);color:#4ade80;}
        .ds-blue{background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);color:#93c5fd;}

        /* SPEC GRID */
        .spec-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;}
        .spec-card{background:#111;border:1px solid #222;border-radius:14px;padding:22px;transition:all 0.2s;}
        .spec-card:hover{background:#1a1a1a;border-color:rgba(222,183,73,0.3);}
        .spec-card h4{font-family:'Fraunces',serif;color:var(--gold);font-size:1.1rem;font-weight:700;margin-bottom:6px;}
        .spec-card p{color:rgba(255,255,255,0.45);font-size:0.88rem;line-height:1.55;}

        /* PRODUCT LINE */
        .product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:64px;}
        @media(max-width:900px){.product-grid{grid-template-columns:1fr;}}
        .product-card{background:#111;border:1px solid #1e1e1e;border-radius:20px;overflow:hidden;transition:all 0.3s;}
        .product-card:hover{border-color:rgba(222,183,73,0.4);box-shadow:0 20px 50px rgba(0,0,0,0.5);}
        .product-card.featured{border-color:rgba(222,183,73,0.5);box-shadow:0 0 0 1px rgba(222,183,73,0.2);}
        .pc-badge{background:var(--gold);color:#0a0a0a;text-align:center;padding:8px;font-size:0.78rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;}
        .pc-body{padding:32px;}
        .pc-model{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700;color:var(--white);margin-bottom:6px;}
        .pc-tagline{color:rgba(255,255,255,0.4);font-size:0.85rem;margin-bottom:24px;}
        .pc-features{display:flex;flex-direction:column;gap:10px;margin-bottom:28px;}
        .pc-feat{display:flex;gap:10px;align-items:flex-start;font-size:0.88rem;color:rgba(255,255,255,0.55);}
        .pc-feat::before{content:'✓';color:var(--gold);font-weight:700;flex-shrink:0;}

        /* TECH SPECS TABLE */
        .specs-table{width:100%;border-collapse:collapse;margin-top:48px;}
        .specs-table th{text-align:left;padding:14px 20px;background:#111;color:var(--gold);font-weight:700;font-size:0.85rem;border-bottom:1px solid #222;}
        .specs-table td{padding:14px 20px;border-bottom:1px solid #1a1a1a;font-size:0.88rem;color:rgba(255,255,255,0.55);}
        .specs-table td:first-child{color:rgba(255,255,255,0.8);font-weight:600;}
        .specs-table tr:last-child td{border-bottom:none;}

        /* DEPLOYMENT */
        .deploy-section{background:var(--gold-pale);}
        .deploy-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.deploy-grid{grid-template-columns:1fr;}}
        .deploy-card{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:28px;transition:all 0.2s;text-align:center;}
        .deploy-card:hover{border-color:var(--gold);box-shadow:0 8px 24px rgba(0,0,0,0.05);}
        .deploy-icon{font-size:2.5rem;margin-bottom:16px;}
        .deploy-card h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.2rem;color:var(--ink);margin-bottom:8px;}
        .deploy-card p{color:var(--ink-soft);font-size:0.92rem;line-height:1.65;}

        /* CTA */
        .cta-dark{background:linear-gradient(135deg,#000 0%,#1a0f00 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-dark::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.12) 0%,transparent 70%);}
        .cta-dark h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-dark h2 em{color:var(--gold);font-style:italic;}
        .cta-dark p{font-size:1.15rem;color:rgba(255,255,255,0.5);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="devices-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Industrial Edge Hardware</div>
            <h1>Built for Dust, Heat,<br />and <em>100% Uptime.</em></h1>
            <p>
              Consumer tablets fail on active construction and manufacturing sites within weeks. Haajri's T-Rugged terminal series is purpose-engineered for the brutal realities of the built world—operating fully offline with biometric precision that never misses a clock-in.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Request Hardware Specs →</Link>
              <Link to="/contact" className="btn-outline-white">Watch Field Demo</Link>
            </div>
            <div className="hero-stats">
              {[
                { num: 'IP67', label: 'Dust & Water Rating' },
                { num: '48hr', label: 'Battery Life' },
                { num: '10,000', label: 'Offline Face Capacity' },
                { num: '99.9%', label: 'Recognition Accuracy' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEVICE SHOWCASE */}
        <section className="section section-dark">
          <div className="container">
            <div className="two-col">
              <div className="device-wrap">
                <div className="device-glow-ring"></div>
                <div className="device-body">
                  <div className="device-screen-bg"></div>
                  <div className="device-notch"></div>
                  <div className="face-scan-zone">
                    <div className="scan-line-h"></div>
                    <div className="face-scan-label">FACIAL RECOGNITION<br />ACTIVE</div>
                  </div>
                  <div className="device-brand">
                    <h3>HAAJRI T-RUGGED V2</h3>
                    <p>Industrial Biometric Terminal</p>
                  </div>
                  <div className="device-status-row">
                    <div className="device-status ds-green">● Offline Mode</div>
                    <div className="device-status ds-blue">● 10,000 Faces Loaded</div>
                  </div>
                </div>
              </div>
              <div>
                <span className="eyebrow">Flagship Hardware</span>
                <h2 className="sec-title">Built <em>Tank-Tough</em> for the Real World</h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '520px', marginBottom: '32px' }}>
                  The T-Rugged V2 houses a dedicated Neural Processing Unit (NPU) capable of recognizing up to 10,000 unique faces locally without a single server ping. Even in a 100-meter deep tunnel with no connectivity, every check-in and check-out is recorded accurately.
                </p>
                <div className="spec-grid">
                  {[
                    { title: 'IP67 Certified', desc: 'Complete protection from cement dust ingress and direct high-pressure water jets.' },
                    { title: '48-Hour Battery', desc: 'Operates through 2 full 12-hour shifts plus a complete power cut—with capacity to spare.' },
                    { title: 'PPE Recognition', desc: 'AI identifies workers correctly through hard hats, respirator masks, and safety goggles.' },
                    { title: 'Anti-Spoof IR', desc: 'Infrared depth sensors prevent proxy via photos, videos, or 3D-printed face models.' },
                    { title: '-20°C to 60°C', desc: 'Operates flawlessly from Ladakh winters to Rajasthan summers without throttling.' },
                    { title: '1.4s Recognition', desc: 'Average face recognition and attendance log time from sensor trigger to confirmation.' },
                  ].map((s, i) => (
                    <div key={i} className="spec-card">
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT LINE */}
        <section className="section section-dark">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow">Product Family</span>
              <h2 className="sec-title">Three Devices for <em>Every Site Type</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>Not every site is the same. Haajri's hardware lineup covers high-volume infrastructure mega-sites, medium construction projects, and indoor manufacturing floors—with the right form factor for each.</p>
            </div>
            <div className="product-grid">
              {[
                {
                  featured: false,
                  badge: null,
                  model: 'T-Rugged V2',
                  tagline: 'For active construction & outdoor sites',
                  features: ['10,000 face offline capacity', 'IP67 dust and water resistance', '48-hour battery with solar charging port', 'Facial + fingerprint dual mode', 'Helmet and mask recognition', 'GSM + Wi-Fi + Bluetooth sync'],
                },
                {
                  featured: true,
                  badge: 'Most Deployed',
                  model: 'T-Gate Pro',
                  tagline: 'For mega-sites with 500+ workers',
                  features: ['50,000 face offline capacity', 'Dual-camera stereo depth sensing', '4K anti-spoof capture', 'Industrial UPS with 72-hour backup', 'Turnstile integration port', 'Real-time sync over mesh network'],
                },
                {
                  featured: false,
                  badge: null,
                  model: 'T-Slim M1',
                  tagline: 'For manufacturing and indoor floors',
                  features: ['5,000 face capacity', 'Slim wall-mount form factor', 'Wristband NFC + face hybrid', '24-hour battery (indoor use)', 'Food-grade ABS enclosure', 'WiFi 6 connectivity'],
                },
              ].map((p, i) => (
                <div key={i} className={`product-card${p.featured ? ' featured' : ''}`}>
                  {p.badge && <div className="pc-badge">{p.badge}</div>}
                  <div className="pc-body">
                    <div className="pc-model">{p.model}</div>
                    <div className="pc-tagline">{p.tagline}</div>
                    <div className="pc-features">
                      {p.features.map((f, j) => (
                        <div key={j} className="pc-feat">{f}</div>
                      ))}
                    </div>
                    <Link to="/contact" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>Request Specs →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECH SPECS */}
        <section className="section section-dark">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="eyebrow">Technical Specifications</span>
              <h2 className="sec-title">T-Rugged V2 — <em>Full Spec Sheet</em></h2>
            </div>
            <div style={{ background: '#111', borderRadius: '20px', overflow: 'hidden', border: '1px solid #222' }}>
              <table className="specs-table">
                <thead><tr><th>Specification</th><th>Value</th><th>Notes</th></tr></thead>
                <tbody>
                  {[
                    ['Processor', 'Quad-core 2.0GHz + NPU 4 TOPS', 'Dedicated neural processing unit for on-device AI'],
                    ['Face Recognition Engine', 'Haajri FaceOS v3.1', 'In-house model, trained on Indian demographic data'],
                    ['Camera Resolution', '13MP RGB + 5MP IR depth', 'Stereo anti-spoof with infrared depth sensing'],
                    ['Recognition Speed', '< 1.4 seconds', 'Face detection to attendance log, including data write'],
                    ['Offline Storage', '10,000 face templates', 'Expandable to 30,000 with SD card module'],
                    ['Battery Capacity', '12,000mAh Li-Ion', '48h standby / 16h active use at 100% recognition load'],
                    ['Operating Temperature', '-20°C to +60°C', 'Tested at ISRO-certified environmental chamber'],
                    ['Ingress Protection', 'IP67 rated', 'Full immersion up to 1m for 30 min'],
                    ['Drop Resistance', '1.5m concrete drop', 'MIL-STD-810H certified'],
                    ['Connectivity', 'LTE Cat4, WiFi 6, BT 5.2', 'Mesh sync between multiple terminals on same site'],
                    ['Display', '5.5" IPS, 600 nit brightness', 'Glare-resistant Gorilla Glass for direct sunlight'],
                    ['Dimensions', '165 × 88 × 22mm / 480g', 'Rugged bumper case included in package'],
                  ].map((row, i) => (
                    <tr key={i}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DEPLOYMENT */}
        <section className="section deploy-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow-gold">Deployment & Support</span>
              <h2 className="sec-title-ink">From Unboxing to <em>First Check-In</em> in 2 Hours</h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Haajri's field implementation team handles end-to-end hardware deployment. No IT department required on your end. Our certified site engineers travel to you.</p>
            </div>
            <div className="deploy-grid">
              {[
                { icon: '📦', title: 'Doorstep Delivery', desc: 'Devices shipped pan-India with 3-day delivery to tier-1 and tier-2 cities. Fully charged and pre-configured with your organization\'s profile.' },
                { icon: '🔧', title: 'On-Site Installation', desc: 'Our field engineers mount, connect, and configure each terminal. Worker face enrollment for your first batch is completed in the same visit.' },
                { icon: '📱', title: 'App Sync Setup', desc: 'Haajri Field App is installed on site engineer phones. Wi-Fi mesh network between terminals is tested and validated before sign-off.' },
                { icon: '🎓', title: 'Staff Training', desc: 'A 90-minute on-site training session covers terminal operation, troubleshooting, and the Haajri Field App for all responsible staff members.' },
                { icon: '🛡️', title: '3-Year Warranty', desc: 'All hardware carries a 3-year comprehensive warranty covering physical damage from site environments, sensor degradation, and firmware issues.' },
                { icon: '☎️', title: '24/7 Site Support', desc: 'Dedicated hardware support hotline for all enterprise clients. Remote diagnostics and next-day replacement dispatch for critical failures.' },
              ].map((d, i) => (
                <div key={i} className="deploy-card">
                  <div className="deploy-icon">{d.icon}</div>
                  <h4>{d.title}</h4>
                  <p>{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-dark">
          <div className="container-sm">
            <span className="eyebrow">Request Hardware</span>
            <h2>Engineered for the <em>Toughest Sites.</em></h2>
            <p>Get a complete hardware consultation including site assessment, device recommendation, and pricing within 48 hours. Pilot hardware available for 30-day evaluation at no cost.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Request 30-Day Pilot Hardware →</Link>
              <Link to="/contact" className="btn-outline-white">Download Full Spec Sheet</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default SmartDevicesPage;