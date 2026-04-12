import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const PartnerProgramPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .partner-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}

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
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:48px;}}
        .three-col{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
        @media(max-width:900px){.three-col{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.three-col{grid-template-columns:1fr;}}

        /* PARTNER TYPES */
        .partner-type-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:800px){.partner-type-grid{grid-template-columns:1fr;}}
        .pt-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:36px;transition:all 0.3s;}
        .pt-card:hover{border-color:var(--gold);box-shadow:0 16px 48px rgba(0,0,0,0.07);transform:translateY(-4px);}
        .pt-icon{font-size:2.4rem;margin-bottom:20px;}
        .pt-card h3{font-family:'Fraunces',serif;font-size:1.35rem;font-weight:700;color:var(--ink);margin-bottom:10px;}
        .pt-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.7;margin-bottom:20px;}
        .pt-examples{display:flex;gap:6px;flex-wrap:wrap;}
        .pt-tag{background:var(--gold-muted);border:1px solid var(--border);color:var(--gold-dark);padding:3px 10px;border-radius:100px;font-size:0.75rem;font-weight:600;}

        /* TIER CARDS */
        .tier-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:64px;}
        @media(max-width:800px){.tier-grid{grid-template-columns:1fr;}}
        .tier-card{border-radius:24px;padding:44px 32px;display:flex;flex-direction:column;position:relative;border:2px solid transparent;transition:all 0.3s;}
        .tier-card.silver{background:var(--white);border-color:var(--border);}
        .tier-card.gold{background:var(--ink);border-color:rgba(222,183,73,0.5);}
        .tier-card.platinum{background:var(--gold-pale);border-color:var(--gold-dark);}
        .tier-card:hover{transform:translateY(-6px);box-shadow:0 24px 60px rgba(0,0,0,0.1);}
        .tier-badge-label{position:absolute;top:-15px;left:50%;transform:translateX(-50%);padding:5px 18px;border-radius:100px;font-size:0.75rem;font-weight:800;letter-spacing:0.5px;white-space:nowrap;}
        .tier-badge-label.gold-badge{background:var(--gold);color:var(--ink);}
        .tier-name{font-family:'Fraunces',serif;font-size:2rem;font-weight:700;margin-bottom:6px;}
        .tier-card.silver .tier-name{color:var(--ink);}
        .tier-card.gold .tier-name{color:var(--gold);}
        .tier-card.platinum .tier-name{color:var(--ink);}
        .tier-for{font-size:0.85rem;margin-bottom:24px;}
        .tier-card.silver .tier-for{color:var(--ink-soft);}
        .tier-card.gold .tier-for{color:rgba(255,255,255,0.4);}
        .tier-card.platinum .tier-for{color:var(--ink-soft);}
        .tier-rev{font-family:'Fraunces',serif;font-size:3.5rem;font-weight:900;line-height:1;margin-bottom:6px;}
        .tier-card.silver .tier-rev{color:var(--gold-dark);}
        .tier-card.gold .tier-rev{color:var(--gold);}
        .tier-card.platinum .tier-rev{color:var(--gold-dark);}
        .tier-rev-label{font-size:0.85rem;margin-bottom:28px;}
        .tier-card.silver .tier-rev-label{color:var(--ink-soft);}
        .tier-card.gold .tier-rev-label{color:rgba(255,255,255,0.35);}
        .tier-card.platinum .tier-rev-label{color:var(--ink-soft);}
        .tier-features{list-style:none;padding:0;margin-bottom:32px;flex:1;display:flex;flex-direction:column;gap:12px;}
        .tier-feat{display:flex;gap:10px;align-items:flex-start;font-size:0.9rem;}
        .tier-feat::before{content:'✓';font-weight:800;flex-shrink:0;margin-top:1px;}
        .tier-card.silver .tier-feat{color:var(--ink-soft);}
        .tier-card.silver .tier-feat::before{color:var(--gold-dark);}
        .tier-card.gold .tier-feat{color:rgba(255,255,255,0.5);}
        .tier-card.gold .tier-feat::before{color:var(--gold);}
        .tier-card.platinum .tier-feat{color:var(--ink-soft);}
        .tier-card.platinum .tier-feat::before{color:var(--gold-dark);}

        /* API SECTION */
        .api-section{background:var(--ink);}
        .api-box{background:#0a0500;border-radius:20px;padding:32px;border:1px solid rgba(255,255,255,0.06);overflow-x:auto;font-family:monospace;font-size:0.88rem;line-height:1.7;color:#a6e22e;margin-top:40px;}
        .code-comment{color:#75715e;}
        .code-key{color:#66d9ef;}
        .code-string{color:#e6db74;}
        .code-fn{color:#a6e22e;}

        /* STEPS */
        .steps-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.steps-grid{grid-template-columns:repeat(2,1fr);}}
        .step-card{text-align:center;}
        .step-circle{width:56px;height:56px;background:var(--gold);border-radius:50%;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;font-size:1.2rem;color:var(--ink);}
        .step-card h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.1rem;color:var(--ink);margin-bottom:8px;}
        .step-card p{color:var(--ink-soft);font-size:0.88rem;line-height:1.6;}

        /* PARTNER LOGOS */
        .logos-section{background:var(--gold-pale);}
        .logos-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px;margin-top:48px;}
        .logo-chip{background:var(--white);border:1px solid var(--border);border-radius:12px;padding:20px;text-align:center;font-weight:700;color:var(--ink-mid);font-size:0.88rem;transition:all 0.2s;}
        .logo-chip:hover{border-color:var(--gold);background:var(--gold-pale);}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="partner-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Ecosystem Partners</div>
            <h1>Grow With <em>Haajri.</em></h1>
            <p>
              Join India's fastest-growing blue-collar workforce intelligence ecosystem. Whether you are a tech integrator, hardware reseller, industry consultant, or ERP vendor, there's a partnership model built for you—with revenue shares from 15% to 35%.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Become a Partner →</Link>
              <Link to="/contact" className="btn-outline">Download Partner Kit</Link>
            </div>
            <div className="hero-stats">
              {[
                { num: '140+', label: 'Active Partners' },
                { num: '35%', label: 'Max Revenue Share' },
                { num: '₹4.2Cr', label: 'Partner Payouts FY24' },
                { num: '18 States', label: 'Partner Coverage' },
              ].map((s, i) => (
                <div key={i} className="hstat">
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNER TYPES */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Who We Partner With</span>
              <h2 className="sec-title">Six Types of <em>Ecosystem Partners</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Haajri's partner program is designed for diversity. Every type of player in India's construction and manufacturing technology stack has a natural role in our ecosystem.</p>
            </div>
            <div className="partner-type-grid">
              {[
                { icon: '🔧', title: 'System Integrators', body: 'IT service companies deploying ERP and SaaS solutions for construction and manufacturing enterprises. You already have access—Haajri becomes a premium add-on in your stack.', tags: ['SAP Partners', 'Oracle VARs', 'IT Services'] },
                { icon: '🏗️', title: 'Industry Consultants', body: 'Construction management, labor law compliance, and HR consulting firms whose enterprise clients face exactly the problems Haajri solves. Refer and earn recurring commissions.', tags: ['HR Consultants', 'Labour Law Firms', 'Project Advisors'] },
                { icon: '📦', title: 'Hardware Resellers', body: 'IoT and industrial technology distributors with established relationships at construction sites and manufacturing plants. Sell and service the Haajri T-Rugged hardware product line.', tags: ['IoT Distributors', 'Security Tech', 'IT Resellers'] },
                { icon: '💻', title: 'Software ISVs', body: 'Independent software vendors whose platforms complement Haajri—payroll software, project management tools, ERP modules. Build native integrations and co-sell to shared enterprise clients.', tags: ['Payroll ISVs', 'Procore Partners', 'ERP Vendors'] },
                { icon: '🏦', title: 'Fintech & NBFC Partners', body: 'Financial institutions wanting to underwrite micro-loans, insurance products, and savings accounts for blue-collar workers—using KaramScore as a verified alternative credit metric.', tags: ['NBFCs', 'Neo-Banks', 'Insurers'] },
                { icon: '📡', title: 'Connectivity Partners', body: 'Telecom operators and enterprise connectivity providers serving construction sites and industrial parks where Haajri hardware needs reliable LTE, satellite, or private 5G coverage.', tags: ['Telecom Operators', 'Private 5G', 'Satellite ISPs'] },
              ].map((pt, i) => (
                <div key={i} className="pt-card">
                  <div className="pt-icon">{pt.icon}</div>
                  <h3>{pt.title}</h3>
                  <p>{pt.body}</p>
                  <div className="pt-examples">
                    {pt.tags.map((t, j) => <span key={j} className="pt-tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TIERS */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Partnership Tiers</span>
              <h2 className="sec-title">Choose Your <em>Partnership Level</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Our three-tier program is structured to reward commitment. As your involvement deepens and your sales volume grows, you move up—with higher revenue shares and richer benefits.</p>
            </div>
            <div className="tier-grid">
              {[
                {
                  cls: 'silver', badge: null, name: 'Silver', rev: '15%',
                  forLabel: 'For independent consultants & referral partners',
                  revLabel: 'revenue share on referred deals',
                  feats: [
                    'Referral commissions on closed deals',
                    'Standard Haajri API access',
                    'Co-branded marketing materials',
                    'Partner portal access',
                    'Email support (48h SLA)',
                    'Quarterly partner webinars',
                    'Haajri Partner badge & certification',
                  ],
                  btn: '#', btnLabel: 'Apply for Silver →'
                },
                {
                  cls: 'gold', badge: 'Most Popular', name: 'Gold', rev: '25%',
                  forLabel: 'For tech integrators, agencies & active resellers',
                  revLabel: 'recurring revenue share + hardware margins',
                  feats: [
                    'Recurring monthly commissions on ARR',
                    'Advanced API & webhook access',
                    'Dedicated Partner Success Manager',
                    'Priority lead routing from Haajri sales',
                    'Hardware reseller margins (8–14%)',
                    'Joint go-to-market campaigns',
                    'Implementation certification program',
                    'Priority tech support (8h SLA)',
                  ],
                  btn: '#', btnLabel: 'Apply for Gold →'
                },
                {
                  cls: 'platinum', badge: null, name: 'Platinum', rev: '35%',
                  forLabel: 'For global enterprise vendors & strategic allies',
                  revLabel: 'revenue share + custom commercial arrangements',
                  feats: [
                    'Custom integration engineering support',
                    'White-label analytics dashboards',
                    'Strategic board-level alignment',
                    'On-site executive support for major deployments',
                    'Co-development of industry-specific modules',
                    'Exclusive vertical rights in specific industries',
                    'Dedicated 4h SLA support hotline',
                  ],
                  btn: '#', btnLabel: 'Contact Sales →'
                },
              ].map((t, i) => (
                <div key={i} className={`tier-card ${t.cls}`}>
                  {t.badge && <div className="tier-badge-label gold-badge">{t.badge}</div>}
                  <div className="tier-name">{t.name}</div>
                  <div className="tier-for">{t.forLabel}</div>
                  <div className="tier-rev">{t.rev}</div>
                  <div className="tier-rev-label">{t.revLabel}</div>
                  <ul className="tier-features">
                    {t.feats.map((f, j) => <li key={j} className="tier-feat">{f}</li>)}
                  </ul>
                  <Link to="/contact" className="btn-gold" style={{ width: '100%', justifyContent: 'center', background: t.cls === 'gold' ? 'var(--gold)' : 'var(--gold)', color: 'var(--ink)' }}>{t.btnLabel}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* API INTEGRATION */}
        <section className="section api-section">
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow-dark">API & Integration</span>
                <h2 className="sec-title-white">Seamless <em>API Integration</em> for Your Platform</h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '24px' }}>
                  Haajri doesn't replace your existing ERP or payroll system—it powers it. Our REST APIs and real-time webhooks pipe live biometric field data straight into your central financial and HR systems. Build once. Get live attendance, wage, and compliance data everywhere.
                </p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '36px' }}>
                  Gold and Platinum partners get access to advanced webhook events, batch data export APIs, and a dedicated sandbox environment for testing integrations before production deployment.
                </p>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link to="/contact" className="btn-gold">View Full API Docs →</Link>
                  <Link to="/contact" className="btn-outline">Request Sandbox Access</Link>
                </div>
              </div>
              <div>
                <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', background: '#0a0500', padding: '6px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>attendance_summary.js</div>
                </div>
                <div className="api-box">
                  <div><span className="code-comment">// Live attendance data via Haajri Partner API</span></div>
                  <div><span className="code-fn">fetch</span>(<span className="code-string">'https://api.haajri.in/v2/attendance/summary'</span>, {'{'}</div>
                  <div>&nbsp;&nbsp;<span className="code-key">method</span>: <span className="code-string">'GET'</span>,</div>
                  <div>&nbsp;&nbsp;<span className="code-key">headers</span>: {'{'}</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">'Authorization'</span>: <span className="code-string">'Bearer YOUR_PARTNER_TOKEN'</span>,</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">'X-Site-ID'</span>: <span className="code-string">'ST-94829'</span>,</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">'X-Date'</span>: <span className="code-string">'2025-01-15'</span></div>
                  <div>&nbsp;&nbsp;{'}'}</div>
                  <div>{')'}</div>
                  <div><span className="code-fn">.then</span>(res =&gt; res.<span className="code-fn">json</span>())</div>
                  <div><span className="code-fn">.then</span>(data =&gt; {'{'}</div>
                  <div>&nbsp;&nbsp;console.<span className="code-fn">log</span>(<span className="code-string">"Present:"</span>, data.presentCount);</div>
                  <div>&nbsp;&nbsp;console.<span className="code-fn">log</span>(<span className="code-string">"OT Hours:"</span>, data.otHours);</div>
                  <div>&nbsp;&nbsp;console.<span className="code-fn">log</span>(<span className="code-string">"Wage Liability:"</span>, data.wageLiability);</div>
                  <div>&nbsp;&nbsp;<span className="code-comment">// Push to your ERP or payroll system</span></div>
                  <div>{'}'});</div>
                </div>
                <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {['REST API v2', 'Real-time Webhooks', 'Batch Export CSV', 'OpenAPI Spec', 'SDKs: Node, Python', 'Postman Collection'].map((chip, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>{chip}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO JOIN */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Getting Started</span>
              <h2 className="sec-title">From Application to <em>First Commission</em> in 7 Days</h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto' }}>We've made the onboarding process as fast as our product deployment. No lengthy paperwork. No months of back-and-forth. You can be earning commissions within a week.</p>
            </div>
            <div className="steps-grid">
              {[
                { num: '1', title: 'Apply Online', body: 'Submit the partner application form. We review every application within 24 hours and respond with tier recommendation.' },
                { num: '2', title: 'Onboarding Call', body: 'A 60-minute call with your dedicated Partner Success Manager. We align on your focus verticals, client base, and sales approach.' },
                { num: '3', title: 'Training & Certification', body: 'Complete the Haajri Partner Certification (online, ~4 hours). Access the full demo environment and partner portal.' },
                { num: '4', title: 'First Referral', body: 'Submit your first qualified lead. We handle all enterprise sales conversations—you get the commission on close.' },
              ].map((s, i) => (
                <div key={i} className="step-card">
                  <div className="step-circle">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNER ECOSYSTEM */}
        <section className="section logos-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Integration Ecosystem</span>
              <h2 className="sec-title">Haajri Works with <em>Your Existing Stack</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto' }}>Gold and Platinum partners get access to our full integration marketplace—seamlessly connecting Haajri field data with every enterprise system your clients already run.</p>
            </div>
            <div className="logos-grid">
              {['SAP S/4HANA', 'Oracle HCM', 'Procore', 'Tally Prime', 'Zoho People', 'GreyTip', 'Keka HR', 'MS Dynamics 365', 'Razorpay Payroll', 'WhatsApp Business', 'Microsoft Teams', 'Slack', 'Google Workspace', 'QuickBooks', 'FreshDesk', 'Jira'].map((int, i) => (
                <div key={i} className="logo-chip">{int}</div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Ready to Partner?</span>
            <h2>Let's Grow <em>Together.</em></h2>
            <p>India's blue-collar workforce digitization is a decade-long opportunity worth hundreds of billions. Get positioned at the center of it with a Haajri partnership.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Apply for Partnership →</Link>
              <Link to="/contact" className="btn-outline">Download Partner Kit</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default PartnerProgramPage;