import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AboutHaajriPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .about-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}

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
        .three-col{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
        @media(max-width:900px){.three-col{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.three-col{grid-template-columns:1fr;}}

        /* MISSION */
        .mission-img{border-radius:24px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.12);}
        .mission-img img{width:100%;height:480px;object-fit:cover;display:block;}

        /* STATS BANNER */
        .stats-banner{background:var(--ink);padding:100px 24px;position:relative;overflow:hidden;}
        .stats-banner::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 50%,rgba(222,183,73,0.08) 0%,transparent 70%);}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:40px;}
        @media(max-width:800px){.stats-grid{grid-template-columns:repeat(2,1fr);}}
        .stat-box{text-align:center;position:relative;z-index:1;}
        .stat-box h3{font-family:'Fraunces',serif;font-size:3.5rem;font-weight:900;color:var(--gold);line-height:1;margin-bottom:10px;}
        .stat-box p{color:rgba(255,255,255,0.5);font-size:1rem;}

        /* PILLARS */
        .pillar-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:40px;transition:all 0.3s;position:relative;overflow:hidden;}
        .pillar-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));transform:scaleX(0);transform-origin:left;transition:transform 0.3s;}
        .pillar-card:hover{transform:translateY(-6px);border-color:var(--gold);box-shadow:0 20px 50px rgba(0,0,0,0.07);}
        .pillar-card:hover::before{transform:scaleX(1);}
        .pillar-icon{width:64px;height:64px;background:var(--gold-muted);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;margin-bottom:24px;}
        .pillar-card h3{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700;color:var(--ink);margin-bottom:14px;}
        .pillar-card p{color:var(--ink-soft);font-size:0.95rem;line-height:1.75;}

        /* TIMELINE */
        .timeline-section{background:var(--gold-pale);}
        .timeline{display:flex;flex-direction:column;gap:0;margin-top:64px;max-width:800px;margin-left:auto;margin-right:auto;}
        .tl-item{display:flex;gap:32px;position:relative;}
        .tl-item:not(:last-child)::after{content:'';position:absolute;left:23px;top:52px;bottom:-40px;width:2px;background:var(--border);}
        .tl-dot{flex-shrink:0;width:48px;height:48px;background:var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;font-size:1rem;color:var(--ink);box-shadow:0 0 0 6px var(--gold-pale);}
        .tl-body{padding-bottom:48px;}
        .tl-year{font-size:0.8rem;color:var(--gold-dark);font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;}
        .tl-body h4{font-family:'Fraunces',serif;font-size:1.3rem;font-weight:700;color:var(--ink);margin-bottom:8px;}
        .tl-body p{color:var(--ink-soft);line-height:1.7;font-size:0.97rem;}

        /* TEAM */
        .team-section{background:var(--ink);}
        .team-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.team-grid{grid-template-columns:1fr 1fr;}}
        .team-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:32px;text-align:center;transition:all 0.3s;}
        .team-card:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);}
        .team-avatar{width:80px;height:80px;border-radius:50%;background:var(--gold);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-size:1.8rem;font-weight:900;color:var(--ink);}
        .team-card h4{font-family:'Fraunces',serif;font-size:1.2rem;color:var(--white);font-weight:700;margin-bottom:4px;}
        .team-card p{color:rgba(255,255,255,0.4);font-size:0.85rem;}
        .team-domain{margin-top:14px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;}
        .team-tag{background:rgba(222,183,73,0.1);border:1px solid rgba(222,183,73,0.2);color:var(--gold-light);padding:3px 10px;border-radius:100px;font-size:0.72rem;font-weight:600;}

        /* VISION */
        .vision-section{background:#fff;}
        .vision-cards{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:56px;}
        @media(max-width:700px){.vision-cards{grid-template-columns:1fr;}}
        .vision-card{border-radius:20px;padding:40px;}
        .vision-card.light{background:var(--gold-pale);border:1px solid var(--border);}
        .vision-card.dark{background:var(--ink);}
        .vision-card h3{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700;margin-bottom:14px;}
        .vision-card.light h3{color:var(--ink);}
        .vision-card.dark h3{color:var(--gold);}
        .vision-card p{font-size:0.97rem;line-height:1.8;}
        .vision-card.light p{color:var(--ink-soft);}
        .vision-card.dark p{color:rgba(255,255,255,0.5);}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="about-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Our Story</div>
            <h1>Organizing the <em>Unorganized.</em></h1>
            <p>
              Haajri was born from a singular belief: that the 450 million blue-collar workers forming the backbone of India's economy deserve the same dignity, transparency, and financial access as any white-collar professional. We're building the infrastructure to make that happen.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Join Our Movement →</Link>
              <Link to="/about-vitorscape" className="btn-outline">Meet Our Parent Company</Link>
            </div>
            <div className="hero-stats">
              {[
                { num: '5M+', label: 'Man-Hours Tracked' },
                { num: '850+', label: 'Active Sites' },
                { num: '320+', label: 'Enterprise Partners' },
                { num: '₹2B+', label: 'Wages Processed' },
              ].map((s, i) => (
                <div key={i} className="hstat">
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow">Why We Exist</span>
                <h2 className="sec-title">A Backbone That Long <em>Remained Invisible</em></h2>
                <p className="sec-body">India's blue-collar workforce builds our cities, manufactures our goods, and powers our fast-growing economy. Construction alone employs over 51 million workers—making it the second largest employer in India after agriculture.</p>
                <p className="sec-body" style={{ marginTop: '20px' }}>Yet for decades, these workers have suffered from a lack of reliable identity, unfair wage distribution, zero portable work history, and complete exclusion from formal financial systems. Contractors bleed money through ghost workers, proxy attendance, and compliance penalties. The entire ecosystem is broken—and the cost is borne by those who can least afford it.</p>
                <p className="sec-body" style={{ marginTop: '20px' }}><strong style={{ color: 'var(--ink)' }}>This is where Haajri steps in.</strong> We are building an end-to-end intelligence system designed for the ground reality—bridging the gap between the chaotic site floor and the corporate boardroom, with technology that actually works in Indian conditions.</p>
                <div style={{ marginTop: '36px' }}>
                  <Link to="/contact" className="btn-gold">Partner with Haajri →</Link>
                </div>
              </div>
              <div className="mission-img">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" alt="Construction workers on site" />
              </div>
            </div>
          </div>
        </section>

        {/* STATS BANNER */}
        <section className="stats-banner">
          <div className="container">
            <div className="stats-grid">
              {[
                { num: '5M+', label: 'Man-Hours Tracked Annually' },
                { num: '850+', label: 'Active Project Sites' },
                { num: '₹2B+', label: 'Wages Processed Safely' },
                { num: '4.8M', label: 'KaramIDs Issued' },
              ].map((s, i) => (
                <div key={i} className="stat-box">
                  <h3>{s.num}</h3>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUE PILLARS */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <span className="eyebrow">Our Value Pillars</span>
              <h2 className="sec-title">Three Principles That <em>Drive Everything</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>These are not marketing words. They are the engineering constraints we impose on every product decision, every partnership, and every line of code.</p>
            </div>
            <div className="three-col">
              {[
                { icon: '🤝', title: 'Dignity for Every Worker', body: 'We ensure every worker receives exactly what they earned—with professional payslips, a unified identity, and a verifiable work history that commands respect. A laborer with a 9.2 KaramScore is not an unknown face at a gate. They are a proven professional.' },
                { icon: '🔍', title: 'Radical Transparency', body: 'Zero ghost workers. Zero manipulated attendance ledgers. Enterprises get 100% biometrically-verified visibility into every rupee spent on labor—from the contractor\'s books to the worker\'s bank account. Information asymmetry is the enemy.' },
                { icon: '🏗️', title: 'Structure from Chaos', body: 'We replace fragmented WhatsApp groups, messy Excel registers, and paper wage slips with a streamlined, predictive, deep-tech platform built for the harsh reality of Indian construction and manufacturing sites.' },
              ].map((p, i) => (
                <div key={i} className="pillar-card">
                  <div className="pillar-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE PROBLEM IN NUMBERS */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow">The Scale of the Problem</span>
                <h2 className="sec-title">A ₹8,000 Crore Industry <em>Hemorrhage</em></h2>
                <p className="sec-body">The inefficiencies in blue-collar workforce management are not abstract—they translate directly to project delays, cost overruns, and human misery. Here are the numbers that drove us to build Haajri.</p>
                <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { stat: '₹8,000 Cr', label: 'Annual loss from ghost workers and fraudulent attendance in Indian construction' },
                    { stat: '450M', label: 'Blue-collar workers in India with no portable professional identity or credit history' },
                    { stat: '18.4%', label: 'Average absenteeism rate on unmanaged construction sites—costing 1 in 5 work-days' },
                    { stat: '12%', label: 'Average raw material loss per site due to fraud, theft, and misallocation' },
                    { stat: '36–60%', label: 'Annual interest rate charged by informal moneylenders to workers with no formal credit history' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', padding: '20px', background: 'var(--gold-pale)', borderRadius: '14px', border: '1px solid var(--border)' }}>
                      <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.6rem', fontWeight: 900, color: 'var(--gold-dark)', flexShrink: 0, minWidth: '100px' }}>{item.stat}</div>
                      <div style={{ color: 'var(--ink-soft)', fontSize: '0.93rem', lineHeight: 1.65, paddingTop: '4px' }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" alt="Infrastructure construction" style={{ borderRadius: '24px', width: '100%', height: '580px', objectFit: 'cover', boxShadow: '0 40px 80px rgba(0,0,0,0.12)' }} />
              </div>
            </div>
          </div>
        </section>

        {/* JOURNEY TIMELINE */}
        <section className="section timeline-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow">Our Journey</span>
              <h2 className="sec-title">From Idea to <em>Industry Standard</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>What started as a single site pilot in 2021 has grown into India's most comprehensive blue-collar workforce intelligence platform.</p>
            </div>
            <div className="timeline">
              {[
                { year: '2021', title: 'The Spark — First Site Pilot', body: 'Haajri was piloted on a 280-worker construction site in Pune after the founding team witnessed a contractor billing for 60 workers who never showed up. The biometric attendance prototype reduced ghost workers to zero in week one.' },
                { year: '2022', title: 'KaramID Launch & Series A', body: 'The KaramID portable worker identity network launched with 50,000 initial profiles. Haajri raised its Series A from prominent infrastructure and deep-tech investors, expanding to 40+ sites across Maharashtra and Gujarat.' },
                { year: '2022', title: 'Predict Console — AI Forecasting', body: 'After analyzing 2 million shift records, the team built the Predict Console—India\'s first ML-powered labor absenteeism forecasting engine trained specifically on construction and manufacturing workforce patterns.' },
                { year: '2023', title: 'Hardware Launch: T-Rugged V1', body: 'Haajri launched its first proprietary edge hardware terminal—designed for IP67 environments, functioning 100% offline. The T-Rugged V1 deployed across 150+ sites within 9 months of launch.' },
                { year: '2024', title: 'Financial Inclusion Wing & NBFC Partnerships', body: 'KaramScore-based micro-loans launched in partnership with 3 NBFCs—disbursing ₹180 crore to blue-collar workers in FY2024, breaking their dependence on predatory informal lenders.' },
                { year: '2025', title: '850+ Sites. Pan-India Scale.', body: 'Haajri now operates across 850+ active sites in 18 states, tracking 5M+ man-hours annually. The platform is live across construction, heavy manufacturing, logistics, and facility management sectors.' },
              ].map((tl, i) => (
                <div key={i} className="tl-item">
                  <div className="tl-dot">{i + 1}</div>
                  <div className="tl-body">
                    <div className="tl-year">{tl.year}</div>
                    <h4>{tl.title}</h4>
                    <p>{tl.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="section team-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow-dark">The Team</span>
              <h2 className="sec-title-white">Built by People Who <em>Know the Ground</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>Haajri's founding team combines deep construction industry experience, enterprise software engineering, and AI research—a combination purpose-built for this problem.</p>
            </div>
            <div className="team-grid">
              {[
                { initials: 'AK', name: 'Arjun Kapoor', role: 'CEO & Co-Founder', tags: ['Construction Ops', 'Strategy', '15 Yrs Industry'] },
                { initials: 'PS', name: 'Priya Sharma', role: 'CTO & Co-Founder', tags: ['Edge AI', 'ML Systems', 'Ex-DRDO'] },
                { initials: 'RV', name: 'Rahul Verma', role: 'CPO', tags: ['Product Design', 'B2B SaaS', 'Ex-SAP'] },
                { initials: 'SM', name: 'Sunita Mehta', role: 'VP Finance & Fintech', tags: ['NBFC Partnerships', 'Compliance', 'Ex-HDFC'] },
                { initials: 'VN', name: 'Vikram Nair', role: 'VP Hardware', tags: ['IoT Design', 'Rugged Systems', 'MIL-STD'] },
                { initials: 'DG', name: 'Deepa Gupta', role: 'VP Enterprise Sales', tags: ['B2B Sales', 'Construction', 'Pan-India'] },
              ].map((t, i) => (
                <div key={i} className="team-card">
                  <div className="team-avatar">{t.initials}</div>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                  <div className="team-domain">
                    {t.tags.map((tag, j) => <span key={j} className="team-tag">{tag}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VISION */}
        <section className="section vision-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <span className="eyebrow">The Road Ahead</span>
              <h2 className="sec-title">Building the <em>Golden Standard</em> for Blue-Collar Empowerment</h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Tomorrow's workforce management is about more than attendance—it's about financial inclusion, safety intelligence, and career mobility for 450 million people.</p>
            </div>
            <div className="vision-cards">
              {[
                { dark: false, title: 'Pan-India KaramID Network', body: 'Our goal is 25 million active KaramIDs by 2027—creating the world\'s largest verified blue-collar professional identity network. Every worker, from a Tier-3 town sub-contractor to a mega metro site, carries a universally recognized professional credential.' },
                { dark: true, title: 'Financial Ecosystem for Blue-Collar India', body: 'We are building toward a full financial services stack on top of KaramScore: insurance, savings accounts, educational loans for workers\' children, and home loans underwritten by biometric employment history—not CIBIL scores.' },
                { dark: false, title: 'Southeast Asia Expansion', body: 'India\'s blue-collar workforce management gap is replicated across Bangladesh, Vietnam, Indonesia, and the Philippines. Haajri\'s playbook—biometric edge hardware + portable identity + AI analytics—is being adapted for pan-Asian deployment starting 2026.' },
                { dark: true, title: 'Safety Intelligence Platform', body: 'The next frontier: using computer vision to monitor PPE compliance, near-miss detection, and ergonomic risk on active sites in real time. Every year, 48,000 construction workers die in India. AI-driven safety monitoring will change this.' },
              ].map((v, i) => (
                <div key={i} className={`vision-card ${v.dark ? 'dark' : 'light'}`}>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Join the Movement</span>
            <h2>Build the Future <em>With Us.</em></h2>
            <p>Whether you're an enterprise looking to deploy Haajri, an investor aligned with our mission, or a builder who wants to join our team—we'd love to talk.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Get in Touch →</Link>
              <Link to="/about-vitorscape" className="btn-outline">Meet Vitorscape</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AboutHaajriPage;