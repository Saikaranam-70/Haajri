import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AboutVitorscapePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .vs-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--white);background:#0a0a0a;overflow-x:hidden;}

        .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:linear-gradient(135deg,#0f0a02 0%,#1a1000 50%,#0a0a0a 100%);overflow:hidden;}
        .hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 0%,rgba(222,183,73,0.14) 0%,transparent 65%);}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(222,183,73,0.1);border:1px solid rgba(222,183,73,0.25);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:32px;}
        .hero h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,6rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:28px;letter-spacing:-1px;}
        .hero h1 em{font-style:italic;color:var(--gold);}
        .hero p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.55);max-width:680px;margin:0 auto 48px;line-height:1.75;}
        .hero-ctas{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;}
        .btn-gold{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:var(--gold);color:#0a0a0a;font-weight:800;font-size:1rem;border-radius:10px;text-decoration:none;transition:all 0.25s;border:none;cursor:pointer;}
        .btn-gold:hover{background:var(--gold-light);transform:translateY(-2px);box-shadow:0 12px 32px rgba(222,183,73,0.4);}
        .btn-outline{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:transparent;color:rgba(255,255,255,0.7);font-weight:700;font-size:1rem;border-radius:10px;text-decoration:none;border:1px solid rgba(255,255,255,0.15);transition:all 0.25s;}
        .btn-outline:hover{border-color:var(--gold);color:var(--gold);}

        .section{padding:120px 24px;}
        .section-light{background:var(--surface);color:var(--ink);}
        .section-pale{background:var(--gold-pale);color:var(--ink);}
        .container{max-width:1200px;margin:0 auto;}
        .container-sm{max-width:860px;margin:0 auto;}
        .eyebrow{display:inline-block;padding:6px 16px;background:rgba(222,183,73,0.1);border:1px solid rgba(222,183,73,0.25);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .eyebrow-gold{display:inline-block;padding:6px 16px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;color:var(--gold-dark);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .sec-title{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--white);line-height:1.12;margin-bottom:20px;}
        .sec-title em{font-style:italic;color:var(--gold);}
        .sec-title-ink{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--ink);line-height:1.12;margin-bottom:20px;}
        .sec-title-ink em{font-style:italic;color:var(--gold-dark);}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:48px;}}
        .three-col{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
        @media(max-width:900px){.three-col{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.three-col{grid-template-columns:1fr;}}

        /* ABOUT SECTION */
        .about-img{border-radius:24px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.4);}
        .about-img img{width:100%;height:500px;object-fit:cover;display:block;}

        /* PHILOSOPHY CARDS */
        .phil-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:40px;transition:all 0.3s;}
        .phil-card:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);transform:translateY(-4px);}
        .phil-card h3{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700;color:var(--gold);margin-bottom:14px;}
        .phil-card p{color:rgba(255,255,255,0.5);font-size:0.97rem;line-height:1.8;}

        /* PORTFOLIO */
        .portfolio-section{background:var(--gold-pale);}
        .portfolio-cards{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:56px;}
        @media(max-width:700px){.portfolio-cards{grid-template-columns:1fr;}}
        .port-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:40px;transition:all 0.3s;}
        .port-card:hover{border-color:var(--gold);box-shadow:0 16px 48px rgba(0,0,0,0.07);transform:translateY(-4px);}
        .port-badge{display:inline-block;padding:4px 14px;border-radius:100px;font-size:0.75rem;font-weight:700;margin-bottom:20px;letter-spacing:0.5px;}
        .badge-active{background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);color:#16a34a;}
        .badge-dev{background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.3);color:#2563eb;}
        .badge-research{background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.3);color:#7c3aed;}
        .port-card h3{font-family:'Fraunces',serif;font-size:1.6rem;font-weight:700;color:var(--ink);margin-bottom:10px;}
        .port-card .sector{color:var(--gold-dark);font-size:0.85rem;font-weight:700;margin-bottom:14px;text-transform:uppercase;letter-spacing:0.5px;}
        .port-card p{color:var(--ink-soft);font-size:0.95rem;line-height:1.75;margin-bottom:20px;}
        .port-stats{display:flex;gap:24px;flex-wrap:wrap;}
        .port-stat strong{display:block;font-family:'Fraunces',serif;font-size:1.5rem;color:var(--ink);font-weight:900;}
        .port-stat span{font-size:0.78rem;color:var(--ink-soft);}

        /* APPROACH */
        .approach-section{background:#111;}
        .approach-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.approach-grid{grid-template-columns:1fr;}}
        .approach-card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:32px;transition:all 0.2s;}
        .approach-card:hover{background:rgba(222,183,73,0.06);border-color:rgba(222,183,73,0.25);}
        .approach-card h4{font-family:'Fraunces',serif;font-size:1.25rem;font-weight:700;color:var(--gold);margin-bottom:10px;}
        .approach-card p{color:rgba(255,255,255,0.45);font-size:0.93rem;line-height:1.7;}
        .approach-num{font-family:'Fraunces',serif;font-size:3rem;font-weight:900;color:rgba(222,183,73,0.15);margin-bottom:16px;}

        /* SECTORS */
        .sectors-section{background:var(--surface);}
        .sector-pills{display:flex;gap:12px;flex-wrap:wrap;margin-top:40px;}
        .sector-pill{padding:12px 24px;border-radius:100px;background:var(--white);border:1px solid var(--border);color:var(--ink-mid);font-weight:700;font-size:0.9rem;transition:all 0.2s;cursor:default;}
        .sector-pill:hover{border-color:var(--gold);background:var(--gold-pale);}
        .sector-pill.active{background:var(--gold);border-color:var(--gold);color:var(--ink);}

        /* TEAM PRINCIPLES */
        .principles-section{background:var(--ink);}
        .principle-list{display:flex;flex-direction:column;gap:20px;margin-top:56px;max-width:760px;margin-left:auto;margin-right:auto;}
        .principle-item{display:flex;gap:24px;align-items:flex-start;padding:28px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:16px;transition:all 0.2s;}
        .principle-item:hover{background:rgba(222,183,73,0.07);border-color:rgba(222,183,73,0.25);}
        .pi-num{flex-shrink:0;width:44px;height:44px;background:var(--gold);border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;font-size:1rem;color:var(--ink);}
        .principle-item h4{font-weight:700;color:var(--white);font-size:1.05rem;margin-bottom:6px;}
        .principle-item p{color:rgba(255,255,255,0.45);font-size:0.93rem;line-height:1.65;}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,#000 0%,#1a0f00 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.12) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.5);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="vs-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">The Parent Company</div>
            <h1>Meet <em>Vitorscape.</em></h1>
            <p>
              Vitorscape is a deep-tech product studio dedicated to solving multi-billion dollar inefficiencies in the built world, heavy manufacturing, and unstructured economies. We don't build software for software's sake—we engineer vertical solutions for industries that technology has left behind.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Partner with Vitorscape →</Link>
              <Link to="/" className="btn-outline">Explore Haajri Platform</Link>
            </div>
          </div>
        </section>

        {/* ABOUT VITORSCAPE */}
        <section className="section" style={{ background: '#111' }}>
          <div className="container">
            <div className="two-col">
              <div className="about-img">
                <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80" alt="Vitorscape technology team" />
              </div>
              <div>
                <span className="eyebrow">Who We Are</span>
                <h2 className="sec-title">Engineering the Future of <em>Infrastructure Intelligence</em></h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>
                  While software has eaten consumer markets, industries like construction, heavy manufacturing, and logistics have been operating on the same paper-based, trust-dependent systems for decades. Vitorscape was founded on the belief that these sectors represent the largest untapped opportunity for technology-driven transformation.
                </p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>
                  We identify the most painful, costly inefficiencies in these legacy sectors and build specialized product ventures—not generic SaaS tools—to solve them at the root. Each venture combines proprietary edge hardware, purpose-trained AI models, and sector-specific SaaS platforms into an integrated solution that no horizontal software vendor can replicate.
                </p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', lineHeight: 1.8 }}>
                  <strong style={{ color: 'var(--gold)' }}>Haajri</strong> is our flagship venture—targeting the $18.5B Indian labor management market. It is proof that the Vitorscape model works: deep domain expertise, vertical hardware-software integration, and relentless focus on ground-level realities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="section" style={{ background: '#0a0a0a' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="sec-title">Four Principles of <em>Deep-Tech Venturing</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>These are the constraints that govern every product we build and every venture we launch at Vitorscape.</p>
            </div>
            <div className="three-col" style={{ marginTop: '56px' }}>
              {[
                { title: 'Solve Ground-Level Reality', body: 'We do not build software in ivory towers. Every product is field-tested in sweltering construction sites, noisy factory floors, and remote infrastructure projects before any investor ever sees a slide deck.' },
                { title: 'Hardware + Software Synergy', body: 'True transformation in physical industries requires vertical integration. Vitorscape pairs SaaS platforms with proprietary ruggedized IoT edge devices—guaranteeing data fidelity that no API-only solution can match.' },
                { title: 'Sector Depth over Market Breadth', body: 'We build for construction first. When we are the definitive standard there, we expand adjacently. A mediocre solution across many sectors is infinitely less valuable than a dominant solution in one.' },
                { title: 'Worker Dignity as a Design Constraint', body: 'Every feature we build for enterprise clients must demonstrably improve—not exploit—the workers it touches. Products that create efficiency for businesses at the expense of workers are not shipped.' },
                { title: 'Indian Infrastructure, Global Standards', body: 'We build for India\'s chaotic reality: intermittent power, weak connectivity, multiple languages, and regulatory complexity. If it works here, it works anywhere in the emerging world.' },
                { title: 'Compound Moats Through Data', body: 'Our hardware generates proprietary datasets that no competitor can replicate. With every shift logged, every material weighed, every ID verified, our AI models get sharper. The moat compounds daily.' },
              ].map((p, i) => (
                <div key={i} className="phil-card">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="section portfolio-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow-gold">Venture Portfolio</span>
              <h2 className="sec-title-ink">The Vitorscape <em>Product Ecosystem</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Each Vitorscape venture is a purpose-built product company targeting a specific multi-billion dollar inefficiency in the built and industrial world.</p>
            </div>
            <div className="portfolio-cards">
              {[
                {
                  badge: 'badge-active', badgeLabel: 'Live · Flagship',
                  name: 'Haajri', sector: 'Workforce Management · Labor Tech',
                  body: 'India\'s most comprehensive blue-collar workforce intelligence platform. Biometric attendance, KaramID portable worker identity, AI forecasting, material management, and financial inclusion for 450M+ unorganized workers.',
                  stats: [{ v: '850+', l: 'Active Sites' }, { v: '₹2B+', l: 'Wages Processed' }, { v: '4.8M', l: 'KaramIDs' }]
                },
                {
                  badge: 'badge-dev', badgeLabel: 'In Development',
                  name: 'StructIQ', sector: 'Construction Intelligence · Quality',
                  body: 'AI-powered construction quality assurance platform using computer vision to detect structural defects, measure concrete pour consistency, and verify reinforcement placement against engineering drawings in real time.',
                  stats: [{ v: '2026', l: 'Target Launch' }, { v: 'CV + BIM', l: 'Core Tech' }, { v: '₹15,000 Cr', l: 'Market Size' }]
                },
                {
                  badge: 'badge-research', badgeLabel: 'Research Phase',
                  name: 'GridVault', sector: 'Industrial Energy Management',
                  body: 'Smart energy optimization platform for industrial and manufacturing facilities, combining IoT sensor networks with ML-based demand prediction to reduce energy costs by 20–35% without capital expenditure.',
                  stats: [{ v: '2027', l: 'Target Launch' }, { v: 'IoT + ML', l: 'Core Tech' }, { v: 'ESG', l: 'Compliance Driver' }]
                },
                {
                  badge: 'badge-research', badgeLabel: 'Research Phase',
                  name: 'TradeFlux', sector: 'Supply Chain · Logistics',
                  body: 'Last-mile material logistics intelligence for construction supply chains—tracking raw material movement from quarry to site with IoT-tagged transport fleets and ML-based delivery prediction and fraud detection.',
                  stats: [{ v: '2027', l: 'Target Launch' }, { v: 'Logistics', l: 'Sector' }, { v: 'GPS + ML', l: 'Core Tech' }]
                },
              ].map((p, i) => (
                <div key={i} className="port-card">
                  <div className={`port-badge ${p.badge}`}>{p.badgeLabel}</div>
                  <h3>{p.name}</h3>
                  <div className="sector">{p.sector}</div>
                  <p>{p.body}</p>
                  <div className="port-stats">
                    {p.stats.map((s, j) => (
                      <div key={j} className="port-stat">
                        <strong>{s.v}</strong>
                        <span>{s.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="section approach-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow">How We Build</span>
              <h2 className="sec-title">The Vitorscape <em>Venture Playbook</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>We follow a repeatable 4-stage process for every new venture—reducing the risk of building the wrong thing while accelerating time-to-market.</p>
            </div>
            <div className="approach-grid">
              {[
                { num: '01', title: 'Pain Discovery', body: 'Our venture scouts spend 90+ days on active sites before writing a single line of code. We interview contractors, workers, project managers, and finance controllers to map every workflow, failure mode, and cost leak.' },
                { num: '02', title: 'Minimum Viable Hardware', body: 'For physical industries, a mobile app alone never works. We prototype the minimum hardware needed to collect ground truth data—before building any SaaS layer. Hardware shapes software, not the other way around.' },
                { num: '03', title: 'Data Flywheel Engineering', body: 'We architect every product to generate proprietary data assets from day one. The data collected by our edge hardware continuously trains AI models that become more accurate—creating defensible moats no competitor can easily replicate.' },
                { num: '04', title: 'Enterprise-Led Distribution', body: 'We close one large enterprise client first. Their implementation generates case studies, refines the product, and funds the next 10 smaller clients. We scale from proven enterprise deployments, never from unvalidated product assumptions.' },
              ].map((a, i) => (
                <div key={i} className="approach-card">
                  <div className="approach-num">{a.num}</div>
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS */}
        <section className="section sectors-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow-gold">Target Sectors</span>
              <h2 className="sec-title-ink">Industries We're <em>Transforming</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Vitorscape's ventures focus exclusively on asset-heavy, labor-intensive industries that have historically been underserved by conventional SaaS software.</p>
            </div>
            <div className="sector-pills">
              {[
                'Residential Construction', 'Infrastructure (Roads & Highways)', 'Metro & Rail Projects',
                'Heavy Manufacturing', 'Port & Logistics Operations', 'Mining & Quarrying',
                'Power Plant Construction', 'Industrial Facility Management', 'Real Estate Development',
                'Oil & Gas Projects', 'Renewable Energy (Solar Farms)', 'Warehousing & Cold Chain',
              ].map((s, i) => (
                <div key={i} className={`sector-pill${i < 3 ? ' active' : ''}`}>{s}</div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM PRINCIPLES */}
        <section className="section principles-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow">Team & Culture</span>
              <h2 className="sec-title">What It Means to <em>Build at Vitorscape</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>We are looking for engineers, researchers, and operators who are as comfortable on a dusty construction site as they are in a code review.</p>
            </div>
            <div className="principle-list">
              {[
                { title: 'Go to the Site Before Writing Code', body: 'Every engineer at Vitorscape spends time on active deployment sites in their first month. Understanding the actual environment your software runs in is non-negotiable.' },
                { title: 'Extreme Ownership, Minimal Bureaucracy', body: 'We operate as a studio, not a corporation. When you own a problem, you own it completely—from first principles research to production deployment. No committee approvals for shipping.' },
                { title: 'Build for the Worker, Not Just the Buyer', body: 'Enterprise clients pay the invoice. Workers use the product daily. The best products serve both well. If a feature degrades the worker\'s experience to save the client money, it doesn\'t ship.' },
                { title: 'Deep Tech Over Shallow Integrations', body: 'We do not build thin wrappers around existing APIs and call it a product. Every Vitorscape product has a genuine technical moat: proprietary hardware, custom-trained models, or unique data assets.' },
                { title: 'Solve Indian Reality, Win Global Markets', body: 'Building for India\'s extreme constraints—low bandwidth, power cuts, multi-language, informal economies—creates solutions robust enough to work anywhere in the emerging world.' },
              ].map((p, i) => (
                <div key={i} className="principle-item">
                  <div className="pi-num">{i + 1}</div>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow">Work with Vitorscape</span>
            <h2>We're Building for <em>the Next Decade.</em></h2>
            <p>Whether you want to explore Haajri for your sites, co-invest in our next venture, or join the team as a builder—we'd love to hear from you.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Get in Touch →</Link>
              <Link to="/" className="btn-outline">Explore the Haajri Platform</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AboutVitorscapePage;