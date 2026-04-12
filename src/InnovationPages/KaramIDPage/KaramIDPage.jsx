import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const KaramIDPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root {
          --gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);
          --ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);
        }
        *{box-sizing:border-box;margin:0;padding:0;}
        .karam-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}
        
        /* HERO */
        .kh{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:var(--ink);overflow:hidden;}
        .kh::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 0%,rgba(222,183,73,0.16) 0%,transparent 65%);}
        .kh::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(222,183,73,0.12);border:1px solid rgba(222,183,73,0.3);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:32px;}
        .kh h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,6rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:28px;letter-spacing:-1px;}
        .kh h1 em{font-style:italic;color:var(--gold);}
        .kh p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.6);max-width:680px;margin:0 auto 48px;line-height:1.75;}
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

        /* ID CARD */
        .id-card-wrap{display:flex;justify-content:center;align-items:center;position:relative;padding:40px 0;}
        .id-card{background:var(--white);border-radius:20px;box-shadow:0 40px 80px rgba(0,0,0,0.18);width:340px;overflow:hidden;border:1px solid var(--border);transform:rotate(-4deg);transition:transform 0.5s;}
        .id-card:hover{transform:rotate(0deg) scale(1.03);}
        .id-top{background:var(--ink);padding:22px 24px;display:flex;justify-content:space-between;align-items:center;}
        .id-top-brand{font-family:'Fraunces',serif;font-weight:900;color:var(--gold);font-size:1.3rem;}
        .id-top-id{font-size:0.8rem;color:rgba(255,255,255,0.5);}
        .id-body{padding:28px 24px;text-align:center;}
        .id-photo{width:90px;height:90px;border-radius:50%;border:3px solid var(--gold);margin:0 auto 16px;overflow:hidden;}
        .id-photo img{width:100%;height:100%;object-fit:cover;}
        .id-name{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:700;color:var(--ink);}
        .id-sub{color:var(--ink-soft);font-size:0.88rem;margin:4px 0 18px;}
        .id-stats{background:var(--gold-pale);border-radius:12px;padding:16px;border:1px solid var(--border);text-align:left;}
        .id-stat-row{display:flex;justify-content:space-between;padding:6px 0;}
        .id-stat-row:not(:last-child){border-bottom:1px solid var(--border);}
        .id-stat-label{color:var(--ink-soft);font-size:0.85rem;}
        .id-stat-val{font-weight:700;color:var(--ink);font-size:0.9rem;}
        .id-badges{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap;}
        .id-badge{background:rgba(222,183,73,0.15);border:1px solid var(--gold);color:var(--gold-dark);padding:4px 12px;border-radius:100px;font-size:0.75rem;font-weight:700;}
        .id-qr{width:60px;height:60px;background:var(--ink);border-radius:8px;margin:16px auto 0;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:0.6rem;font-weight:700;text-align:center;line-height:1.3;}

        /* PROBLEM SECTION */
        .problem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.problem-grid{grid-template-columns:1fr;}}
        .prob-card{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:30px;transition:all 0.2s;}
        .prob-card:hover{border-color:var(--gold);box-shadow:0 8px 24px rgba(0,0,0,0.06);}
        .prob-icon{font-size:2rem;margin-bottom:14px;}
        .prob-card h4{font-family:'Fraunces',serif;font-weight:700;font-size:1.2rem;color:var(--ink);margin-bottom:8px;}
        .prob-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.65;}

        /* FEATURE TABS */
        .feat-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:56px;}
        @media(max-width:800px){.feat-grid{grid-template-columns:1fr;}}
        .feat-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:36px;transition:all 0.3s;}
        .feat-card:hover{border-color:var(--gold);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,0.06);}
        .feat-card.gold-card{background:var(--ink);border-color:transparent;}
        .feat-icon{font-size:2rem;margin-bottom:20px;}
        .feat-card h3{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:700;color:var(--ink);margin-bottom:12px;}
        .feat-card.gold-card h3{color:var(--gold);}
        .feat-card p{color:var(--ink-soft);font-size:0.95rem;line-height:1.7;}
        .feat-card.gold-card p{color:rgba(255,255,255,0.55);}
        .feat-metric{margin-top:24px;padding-top:24px;border-top:1px solid var(--border);}
        .feat-metric strong{font-family:'Fraunces',serif;font-size:2.4rem;font-weight:900;color:var(--gold-dark);display:block;}
        .feat-metric span{font-size:0.82rem;color:var(--ink-soft);margin-top:2px;display:block;}
        .feat-card.gold-card .feat-metric{border-color:rgba(255,255,255,0.08);}
        .feat-card.gold-card .feat-metric strong{color:var(--gold);}
        .feat-card.gold-card .feat-metric span{color:rgba(255,255,255,0.4);}

        /* FINANCIAL INCLUSION */
        .fintech-section{background:var(--ink);}
        .fintech-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.fintech-grid{grid-template-columns:1fr;}}
        .fintech-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:30px;transition:all 0.2s;}
        .fintech-card:hover{background:rgba(222,183,73,0.1);border-color:rgba(222,183,73,0.3);}
        .fintech-card h4{font-family:'Fraunces',serif;font-size:1.2rem;font-weight:700;color:var(--gold);margin-bottom:10px;}
        .fintech-card p{color:rgba(255,255,255,0.5);font-size:0.92rem;line-height:1.65;}
        .fintech-num{font-family:'Fraunces',serif;font-size:2.4rem;font-weight:900;color:var(--white);margin-top:16px;}

        /* NETWORK */
        .network-section{background:var(--gold-pale);}
        .network-items{display:flex;flex-direction:column;gap:20px;margin-top:48px;}
        .network-item{display:flex;gap:24px;align-items:flex-start;padding:28px;background:var(--white);border:1px solid var(--border);border-radius:16px;transition:all 0.2s;}
        .network-item:hover{border-color:var(--gold);box-shadow:0 6px 20px rgba(0,0,0,0.05);}
        .ni-icon{width:48px;height:48px;background:var(--gold);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;}
        .network-item h4{font-weight:700;color:var(--ink);font-size:1.05rem;margin-bottom:6px;}
        .network-item p{color:var(--ink-soft);font-size:0.93rem;line-height:1.65;}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="karam-page">

        {/* HERO */}
        <section className="kh">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Identity Network</div>
            <h1>The Universal<br /><em>Worker Identity.</em></h1>
            <p>
              White-collar workers have LinkedIn. Blue-collar workers have fragmented, unverifiable memories. KaramID changes that—giving every worker a portable, biometric, and verifiable professional identity that follows them for life.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Explore KaramID →</Link>
              <Link to="/contact" className="btn-outline">Partner with Our Fintech Wing</Link>
            </div>
            <div className="hero-stats">
              <div className="hstat"><div className="hstat-num">4.8M</div><div className="hstat-label">Active KaramIDs Issued</div></div>
              <div className="hstat"><div className="hstat-num">30s</div><div className="hstat-label">New Site Onboarding Time</div></div>
              <div className="hstat"><div className="hstat-num">₹180Cr</div><div className="hstat-label">Micro-Loans Facilitated</div></div>
              <div className="hstat"><div className="hstat-num">99.2%</div><div className="hstat-label">ID Verification Accuracy</div></div>
            </div>
          </div>
        </section>

        {/* THE PROBLEM */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 0' }}>
              <span className="eyebrow">The Problem We're Solving</span>
              <h2 className="sec-title">Every Site Treat Workers <em>Like Strangers</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>India has over 450 million blue-collar workers—the largest such workforce on earth. Yet every time a worker moves to a new contractor or site, their entire professional history vanishes. They are permanent strangers in their own industry.</p>
            </div>
            <div className="problem-grid">
              {[
                { icon: '📂', title: 'Zero Portable History', desc: '8 years of skilled masonry work becomes invisible the moment a worker changes contractors. No record, no reference, no negotiating power.' },
                { icon: '🔄', title: 'KYC Re-done Every Time', desc: 'The same Aadhar card is photocopied at 14 different sites across a career. Each onboarding takes a full day of administrative effort—multiplied by thousands of workers.' },
                { icon: '💳', title: 'No Financial Identity', desc: 'Without a formal employment trail, banks deny loans. Workers turn to predatory local moneylenders at 36–60% annual interest for basic family emergencies.' },
                { icon: '❓', title: 'Skill Claims Unverifiable', desc: 'A worker claiming to be a "Senior Electrician" could be a first-year apprentice. Contractors take costly risks hiring unknown workers at premium rates.' },
                { icon: '👻', title: 'Ghost Worker Ecosystem', desc: 'Unverified identities enable systematic fraud—contractors bill for workers who never showed up, costing the industry thousands of crores annually.' },
                { icon: '📉', title: 'No Career Progression Incentive', desc: 'Without a record system, punctuality and excellence go unrewarded. High performers earn the same as chronic absentees—destroying the incentive to excel.' },
              ].map((p, i) => (
                <div key={i} className="prob-card">
                  <div className="prob-icon">{p.icon}</div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE SOLUTION — ID CARD */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div className="two-col">
              <div className="id-card-wrap">
                <div className="id-card">
                  <div className="id-top">
                    <div className="id-top-brand">KaramID</div>
                    <div className="id-top-id">ID: K-84920 · Verified</div>
                  </div>
                  <div className="id-body">
                    <div className="id-photo">
                      <img src="https://images.unsplash.com/photo-1545996124-0501ebae84d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Worker" />
                    </div>
                    <div className="id-name">Rajesh Kumar</div>
                    <div className="id-sub">Master Mason · 8 Years Experience</div>
                    <div className="id-stats">
                      <div className="id-stat-row"><span className="id-stat-label">Reliability Score</span><span className="id-stat-val" style={{ color: 'var(--gold-dark)' }}>9.4 / 10</span></div>
                      <div className="id-stat-row"><span className="id-stat-label">Verified Shifts</span><span className="id-stat-val">1,240</span></div>
                      <div className="id-stat-row"><span className="id-stat-label">Sites Worked</span><span className="id-stat-val">14</span></div>
                      <div className="id-stat-row"><span className="id-stat-label">Skills Certified</span><span className="id-stat-val">3 Trade Certs</span></div>
                    </div>
                    <div className="id-badges">
                      <span className="id-badge">Safety Trained</span>
                      <span className="id-badge">Top 5% Punctual</span>
                      <span className="id-badge">BOCW Registered</span>
                    </div>
                    <div className="id-qr">SCAN QR FOR INSTANT<br />ONBOARDING</div>
                  </div>
                </div>
              </div>
              <div>
                <span className="eyebrow">The Solution</span>
                <h2 className="sec-title">One Scan. <em>Complete Trust.</em></h2>
                <p className="sec-body">
                  KaramID is a biometric-linked, tamper-proof digital identity issued to every worker in the Haajri network. It stores their complete professional history, skill certifications, compliance status, and reliability score—all accessible via a QR scan in under 30 seconds.
                </p>
                <p className="sec-body" style={{ marginTop: '20px' }}>
                  When a contractor brings Rajesh to a new site, the site engineer scans his KaramID QR. Instantly: Aadhar verified, PF number auto-populated, bank account linked, reliability score displayed, and his shift history on 14 previous sites visible. No paperwork. No delays. No fraud.
                </p>
                <div style={{ marginTop: '36px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link to="/contact" className="btn-gold">Get KaramID for Your Site</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">What KaramID Contains</span>
              <h2 className="sec-title">A Complete Professional <em>Profile for Life</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>KaramID is not just an attendance card. It's a living document that grows with every shift worked, skill acquired, and safety training completed—across any Haajri-powered site in India.</p>
            </div>
            <div className="feat-grid">
              {[
                { icon: '📋', gold: false, title: 'Immutable Work History', body: 'Every shift completed, overtime logged, and role performed across all Haajri-powered sites is permanently and tamper-proof recorded against the worker\'s biometric profile. No contractor can retroactively edit attendance records.', metric: '1,240+', metricLabel: 'avg. shifts tracked per experienced worker' },
                { icon: '🎓', gold: true, title: 'Skill & Certification Registry', body: 'Trade certifications from NSDC, CIDC, and private training institutes are linked to the KaramID after biometric verification. Employers can instantly validate claimed skills without calling previous contractors.', metric: '3 tiers', metricLabel: 'of skill verification: self-declared, contractor-endorsed, NSDC-certified' },
                { icon: '📄', gold: false, title: 'Compliance Document Vault', body: 'Aadhar, PAN, BOCW registration, ESIC card, bank details, nominee forms, and health checkup records are stored encrypted in the KaramID vault. Pulled automatically on new site onboarding—never re-submitted.', metric: '7 docs', metricLabel: 'typically required per onboarding—all auto-fetched from vault' },
                { icon: '⭐', gold: true, title: 'Reliability Score', body: 'A dynamic score from 1-10 calculated from attendance consistency, shift completion rate, supervisor ratings, and overtime reliability. Updates in real time. Workers in the top 10% get preferential contractor assignments and priority wage payments.', metric: 'Top 10%', metricLabel: 'scorers get 2.3x more job offers via the Haajri network' },
              ].map((f, i) => (
                <div key={i} className={`feat-card${f.gold ? ' gold-card' : ''}`}>
                  <div className="feat-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                  <div className="feat-metric">
                    <strong>{f.metric}</strong>
                    <span>{f.metricLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINANCIAL INCLUSION */}
        <section className="section fintech-section">
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow-dark">Fintech Impact</span>
                <h2 className="sec-title-white">The Bridge to <em>Financial Inclusion</em></h2>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontSize: '1.05rem', maxWidth: '520px' }}>
                  450 million blue-collar workers are invisible to India's formal financial system. Without payslips or employment records, they are denied home loans, education loans, and even basic insurance. KaramID's verified earning logs become their financial passport.
                </p>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontSize: '1.05rem', maxWidth: '520px', marginTop: '20px' }}>
                  We partner with NBFCs and neo-banks to offer micro-loans, BNPL for tool purchases, and health insurance plans directly based on KaramID reliability metrics—saving workers from predatory moneylenders charging 36–60% annual interest.
                </p>
                <div style={{ marginTop: '36px' }}>
                  <Link to="/contact" className="btn-gold">Partner with Our Fintech Wing →</Link>
                </div>
              </div>
              <div className="fintech-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                {[
                  { title: 'Micro-Loans via KaramScore', body: 'Workers with a Reliability Score above 8.5 qualify for unsecured micro-loans up to ₹50,000 within 4 hours. No bank branch visit required. Disbursed directly to their linked account.', num: '₹180 Cr' },
                  { title: 'Health Insurance Coverage', body: 'Group health policies underwritten by partner insurers for workers and their families—priced at industry-lowest premiums due to Haajri\'s verified workforce data reducing underwriting risk.', num: '2.8L Workers Covered' },
                  { title: 'Tool Purchase BNPL', body: 'Skilled workers can buy tools, PPE equipment, and safety gear on 3–12 month no-interest installment plans via Haajri\'s NBFC partnerships, reducing dependence on advance salary requests.', num: '₹0 Interest for 90 Days' },
                ].map((f, i) => (
                  <div key={i} className="fintech-card">
                    <h4>{f.title}</h4>
                    <p>{f.body}</p>
                    <div className="fintech-num">{f.num}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* NETWORK EFFECTS */}
        <section className="section network-section">
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow">The Network Effect</span>
                <h2 className="sec-title">More Sites. <em>More Value.</em></h2>
                <p className="sec-body">The KaramID Network becomes more powerful with every new site that adopts Haajri. Each site contributes verified data that enriches every worker's profile. Each worker's strong score makes them more employable across the entire ecosystem.</p>
                <div className="network-items">
                  {[
                    { icon: '🏗️', title: 'Contractor Network Discovery', desc: 'Contractors can search the KaramID database for workers with specific skills, certifications, and reliability scores in their region—replacing informal naka hiring with verified talent.' },
                    { icon: '📊', title: 'Industry Benchmarking', desc: 'Enterprises can compare their workforce\'s aggregate reliability scores and skill levels against industry benchmarks—identifying training gaps before productivity suffers.' },
                    { icon: '🤝', title: 'Cross-Site Mobility', desc: 'When one site project ends, the system automatically surfaces available verified workers from the departing project to contractors starting new sites nearby—reducing mobilization time by 60%.' },
                  ].map((ni, i) => (
                    <div key={i} className="network-item">
                      <div className="ni-icon">{ni.icon}</div>
                      <div>
                        <h4>{ni.title}</h4>
                        <p>{ni.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Construction worker with safety gear" style={{ borderRadius: '24px', width: '100%', objectFit: 'cover', height: '500px', boxShadow: '0 40px 80px rgba(0,0,0,0.12)' }} />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Give Workers Their Identity</span>
            <h2>Every Shift Worked Should<br /><em>Count Forever.</em></h2>
            <p>Deploy KaramID across your workforce and give every worker the professional identity they've earned. Contact our team to start your pilot program within 5 business days.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Launch KaramID Pilot →</Link>
              <Link to="/contact" className="btn-outline">Download Whitepaper</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default KaramIDPage;