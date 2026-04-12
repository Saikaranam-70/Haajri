import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const OCRRegistrationPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .ocr-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}
        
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

        /* OCR DEMO */
        .ocr-demo{background:#0f0a02;border-radius:24px;padding:40px;position:relative;overflow:hidden;min-height:340px;display:flex;align-items:center;justify-content:center;box-shadow:0 40px 80px rgba(0,0,0,0.25);}
        .scan-beam{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00ffcc,transparent);box-shadow:0 0 16px #00ffcc;animation:scanMove 2.5s infinite ease-in-out;z-index:3;}
        @keyframes scanMove{0%{top:15%}50%{top:85%}100%{top:15%}}
        .id-mockup-card{background:var(--white);border-radius:12px;width:280px;height:170px;padding:18px;position:relative;z-index:2;border:1px solid #ddd;}
        .id-photo-box{width:50px;height:60px;background:#e5e5e5;position:absolute;top:18px;left:18px;border-radius:4px;}
        .id-line{height:8px;background:#f0f0f0;border-radius:4px;margin-left:70px;margin-bottom:8px;}
        .id-line-short{margin-left:0;margin-top:80px;}
        .extracted-overlay{position:absolute;right:-10px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.97);padding:20px;border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,0.2);z-index:4;width:200px;backdrop-filter:blur(10px);}
        .ext-status{color:#16a34a;font-weight:700;font-size:0.85rem;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #e5e5e5;display:flex;align-items:center;gap:6px;}
        .ext-row{margin-bottom:8px;}
        .ext-label{display:block;font-size:0.7rem;color:#888;text-transform:uppercase;font-weight:700;margin-bottom:2px;}
        .ext-val{font-size:0.85rem;font-weight:600;color:var(--ink);}
        .corner-marks{position:absolute;z-index:5;}
        .corner{position:absolute;width:20px;height:20px;border-color:#00ffcc;border-style:solid;}
        .corner.tl{top:20%;left:15%;border-width:2px 0 0 2px;}
        .corner.tr{top:20%;right:15%;border-width:2px 2px 0 0;}
        .corner.bl{bottom:20%;left:15%;border-width:0 0 2px 2px;}
        .corner.br{bottom:20%;right:15%;border-width:0 2px 2px 0;}

        /* FEATURE CARDS */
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

        /* DOCUMENTS SUPPORTED */
        .doc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin-top:56px;}
        .doc-card{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:24px;text-align:center;transition:all 0.2s;}
        .doc-card:hover{border-color:var(--gold);box-shadow:0 8px 24px rgba(0,0,0,0.05);}
        .doc-card h4{font-weight:700;color:var(--ink);font-size:1rem;margin-top:12px;}
        .doc-card p{color:var(--ink-soft);font-size:0.82rem;margin-top:4px;}

        /* FRAUD DETECTION */
        .fraud-dark{background:var(--ink);}
        .fraud-items{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:56px;}
        @media(max-width:700px){.fraud-items{grid-template-columns:1fr;}}
        .fraud-item{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:28px;transition:all 0.2s;}
        .fraud-item:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);}
        .fraud-item h4{font-family:'Fraunces',serif;font-size:1.15rem;font-weight:700;color:var(--gold);margin-bottom:10px;}
        .fraud-item p{color:rgba(255,255,255,0.5);font-size:0.92rem;line-height:1.65;}

        /* ONBOARDING TIME */
        .time-section{background:var(--gold-pale);}
        .time-compare{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:56px;}
        @media(max-width:700px){.time-compare{grid-template-columns:1fr;}}
        .time-card{border-radius:20px;padding:36px;border:2px solid transparent;}
        .time-card.before{background:var(--white);border-color:#fca5a5;}
        .time-card.after{background:var(--ink);border-color:rgba(222,183,73,0.4);}
        .time-label{font-size:0.8rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .time-card.before .time-label{color:#dc2626;}
        .time-card.after .time-label{color:var(--gold);}
        .time-num{font-family:'Fraunces',serif;font-size:4rem;font-weight:900;line-height:1;margin-bottom:8px;}
        .time-card.before .time-num{color:#dc2626;}
        .time-card.after .time-num{color:var(--gold);}
        .time-card.before p{color:var(--ink-soft);}
        .time-card.after p{color:rgba(255,255,255,0.55);}
        .time-list{margin-top:20px;display:flex;flex-direction:column;gap:8px;}
        .time-list li{font-size:0.9rem;display:flex;align-items:flex-start;gap:8px;}
        .time-card.before .time-list li{color:var(--ink-soft);}
        .time-card.after .time-list li{color:rgba(255,255,255,0.5);}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="ocr-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Computer Vision · Edge AI</div>
            <h1>Onboard 50 Workers in <em>30 Minutes.</em><br />Not 5 Hours.</h1>
            <p>
              Haajri's Edge OCR engine scans, authenticates, and extracts data from national IDs in under 30 seconds per worker—processing entirely on-device, even with zero internet connectivity. Eliminate the administrative bottleneck at your project gates.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Test the OCR Engine →</Link>
              <Link to="/contact" className="btn-outline">View Data Compliance Specs</Link>
            </div>
            <div className="hero-stats">
              {[
                { num: '30s', label: 'Per Worker Onboarding' },
                { num: '99.3%', label: 'OCR Extraction Accuracy' },
                { num: '94%', label: 'Fake ID Detection Rate' },
                { num: '0', label: 'Internet Required (Edge Mode)' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OCR DEMO */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div className="ocr-demo">
                <div className="scan-beam"></div>
                <div className="corner tl"></div>
                <div className="corner tr"></div>
                <div className="corner bl"></div>
                <div className="corner br"></div>
                <div className="id-mockup-card">
                  <div className="id-photo-box"></div>
                  <div className="id-line" style={{ width: '55%' }}></div>
                  <div className="id-line" style={{ width: '40%' }}></div>
                  <div className="id-line" style={{ width: '65%' }}></div>
                  <div className="id-line id-line-short" style={{ width: '80%', marginLeft: 0 }}></div>
                  <div className="id-line" style={{ width: '60%', marginLeft: 0 }}></div>
                </div>
                <div className="extracted-overlay">
                  <div className="ext-status">✅ ID Authenticated</div>
                  <div className="ext-row"><span className="ext-label">Name</span><span className="ext-val">Aakash Verma</span></div>
                  <div className="ext-row"><span className="ext-label">Aadhar No.</span><span className="ext-val">XXXX-XXXX-9402</span></div>
                  <div className="ext-row"><span className="ext-label">Date of Birth</span><span className="ext-val">14-Aug-1992</span></div>
                  <div className="ext-row"><span className="ext-label">State</span><span className="ext-val">Uttar Pradesh</span></div>
                  <div className="ext-row"><span className="ext-label">Fraud Check</span><span className="ext-val" style={{ color: '#16a34a' }}>PASSED ✓</span></div>
                </div>
              </div>
              <div>
                <span className="eyebrow">Zero Typos. Zero Fraud.</span>
                <h2 className="sec-title">The Camera <em>Replaces</em><br />the Clipboard.</h2>
                <p className="sec-body">When a contractor brings a bus of 50 new workers to your site, the old process required a full administrative day: manual Aadhar transcription, bank detail entry, photo capture, and compliance form submission. One typo in an account number means a delayed wage. One unverified ID means a ghost worker. Haajri OCR eliminates both risks entirely.</p>
                <p className="sec-body" style={{ marginTop: '20px' }}>The site engineer opens the Haajri Edge App, points the phone camera at the Aadhar card. Within 30 seconds: identity verified, data extracted, cross-checked for fraud patterns, and pushed to the HR master ledger. No data entry. No verification lag.</p>
                <div style={{ marginTop: '36px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link to="/contact" className="btn-gold">See Live Demo</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OCR CAPABILITIES */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">OCR Engine Capabilities</span>
              <h2 className="sec-title">Beyond Reading Text. <em>Understanding Identity.</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Simple OCR reads characters. Haajri's identity intelligence layer understands documents—verifying authenticity, detecting tampering, and cross-referencing multi-document identity claims.</p>
            </div>
            <div className="feat-grid">
              {[
                { icon: '🔍', title: 'Edge-Side AI Processing', desc: 'The neural network model runs entirely on the smartphone\'s NPU chip. No cloud call needed. This enables instant scanning in basements, remote highway sites, or any location without 4G—common in active construction zones.' },
                { icon: '🛡️', title: 'Hologram & Spoof Detection', desc: 'Haajri\'s vision model analyzes micro-patterns, holographic depth, and physical card texture. Detects photocopied IDs, digitally printed fakes, and screen recordings with 94% accuracy.' },
                { icon: '🔗', title: 'Multi-Document Cross-Reference', desc: 'Scan Aadhar, PAN, and a cancelled cheque in sequence. AI fuzzy-matches names across all three documents, flags mismatches, and validates that the bank account belongs to the stated ID holder.' },
                { icon: '🧠', title: 'Handwritten Field Parsing', desc: 'Old Aadhar cards and state-issued labor cards often have handwritten or damaged text. Haajri\'s ensemble OCR handles degraded text, regional scripts, and mixed-language documents with high accuracy.' },
                { icon: '📱', title: 'Feature Phone Compatibility', desc: 'The lightweight Haajri Edge App works on Android 8+ devices from ₹5,000 price range. No premium hardware required—making it accessible to even the smallest sub-contractors on your site.' },
                { icon: '🔒', title: 'DPDP Act Compliance', desc: 'All identity data is tokenized at capture and stored encrypted with AES-256. Raw Aadhar numbers are never stored. Fully compliant with India\'s Digital Personal Data Protection Act 2023 and UIDAI guidelines.' },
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

        {/* DOCUMENTS SUPPORTED */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Supported Documents</span>
              <h2 className="sec-title">Every Document <em>Your Site Needs</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Haajri OCR is pre-trained on India's complete identity document ecosystem. All documents are automatically classified before extraction—no manual document type selection required.</p>
            </div>
            <div className="doc-grid">
              {[
                { icon: '🪪', name: 'Aadhar Card', note: 'Original + e-Aadhar PDF' },
                { icon: '💳', name: 'PAN Card', note: 'Physical + e-PAN' },
                { icon: '🏦', name: 'Cancelled Cheque', note: 'Handwritten & printed' },
                { icon: '📘', name: 'Driving License', note: 'All state formats' },
                { icon: '📗', name: 'Voter ID (EPIC)', note: 'Including QR variant' },
                { icon: '📄', name: 'BOCW Card', note: 'State welfare board' },
                { icon: '🏥', name: 'ESIC Card', note: 'Health insurance ID' },
                { icon: '📋', name: 'Contractor Form II', note: 'Construction labor form' },
                { icon: '🏦', name: 'Passbook Cover', note: 'Account number + IFSC' },
                { icon: '📝', name: 'Wage Register', note: 'Bulk extraction support' },
              ].map((d, i) => (
                <div key={i} className="doc-card">
                  <div style={{ fontSize: '2rem' }}>{d.icon}</div>
                  <h4>{d.name}</h4>
                  <p>{d.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FRAUD DETECTION */}
        <section className="section fraud-dark">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow-dark">Fraud Prevention</span>
              <h2 className="sec-title-white">Stopping the <em>Identity Fraud</em> Epidemic</h2>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>Ghost workers and fake IDs cost India's construction industry an estimated ₹8,000 crore annually. Haajri's identity layer is trained to detect every known fraud pattern in the industry.</p>
            </div>
            <div className="fraud-items">
              {[
                { title: 'Photocopy Submission', body: 'Workers submit photocopies of another person\'s Aadhar claiming it as their own. Haajri detects the flat, non-holographic surface of a photocopy via its depth analysis module.' },
                { title: 'Digital Screen Forgery', body: 'Displaying another person\'s Aadhar on a phone screen. Haajri detects screen pixel grids and refresh patterns invisible to the human eye, flagging screen-shown documents instantly.' },
                { title: 'Manipulated Documents', body: 'Physical IDs with altered names, photos, or DOB via printing. AI detects font inconsistencies, border artifacts, and lamination anomalies that indicate physical document manipulation.' },
                { title: 'Duplicate Enrollment', body: 'The same worker enrolling at 2+ sites simultaneously under minor name variants (Ramesh vs. Ramesh Kumar). Haajri\'s biometric cross-reference detects and links the same face to multiple profiles.' },
                { title: 'Contractor ID Padding', body: 'Contractors enrolling 200 workers but only deploying 170, billing for 200. Biometric attendance data is cross-referenced against enrollment records daily to detect inactive enrolled workers.' },
                { title: 'Expired Document Acceptance', body: 'Many sites unknowingly accept expired licenses and voter IDs. Haajri extracts and validates expiry dates against current date, flagging expired documents for rejection or renewal follow-up.' },
              ].map((f, i) => (
                <div key={i} className="fraud-item">
                  <h4>{f.title}</h4>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BEFORE vs AFTER */}
        <section className="section time-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Real-World Impact</span>
              <h2 className="sec-title">The Onboarding <em>Transformation</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Numbers from a 340-worker site deployment in Hyderabad that switched from manual onboarding to Haajri OCR in Q2 2024.</p>
            </div>
            <div className="time-compare">
              <div className="time-card before">
                <div className="time-label">Before Haajri OCR</div>
                <div className="time-num">6.5hrs</div>
                <p>To onboard a batch of 50 new workers</p>
                <ul className="time-list">
                  {['Manual Aadhar transcription: 4 min/worker', 'Bank account entry with verification: 3 min', 'Photo capture and system upload: 2 min', 'PF & ESIC form paper submission: 1 min', 'Data entry errors: ~12% correction required', 'Fraud detection: None — manual eye check only'].map((item, i) => (
                    <li key={i} style={{ listStyle: 'none' }}><span style={{ color: '#dc2626' }}>✗</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div className="time-card after">
                <div className="time-label">After Haajri OCR</div>
                <div className="time-num">28min</div>
                <p style={{ color: 'rgba(255,255,255,0.55)' }}>To onboard a batch of 50 new workers</p>
                <ul className="time-list">
                  {['AI OCR extraction: 30 seconds/worker', 'Auto bank account validation via IFSC', 'Biometric photo taken simultaneously', 'Digital PF/ESIC auto-filed to EPFO', 'Data entry errors: 0% — zero manual typing', 'Fraud detection: 94% fake ID catch rate'].map((item, i) => (
                    <li key={i} style={{ listStyle: 'none' }}><span style={{ color: '#4ade80' }}>✓</span> {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Start in 48 Hours</span>
            <h2>30 Seconds Per Worker. <em>Zero Compromise.</em></h2>
            <p>Request a pilot setup and your team can start scanning IDs within 48 hours. No hardware purchase required for the pilot. Works on any Android phone your site engineers already carry.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Start OCR Pilot →</Link>
              <Link to="/contact" className="btn-outline">View DPDP Compliance Docs</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default OCRRegistrationPage;