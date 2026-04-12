import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CareersPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Engineering', 'Operations', 'R&D', 'Sales'];

  const jobs = [
    { title: 'Senior Full Stack Developer', location: 'Remote (India)', team: 'Engineering', exp: '4+ Years', desc: 'Lead development of our enterprise dashboards and core SaaS platform. Deep expertise required in React, Node.js microservices, and distributed systems design.' },
    { title: 'ML Engineer — Edge AI', location: 'Bangalore / Remote', team: 'Engineering', exp: '3+ Years', desc: 'Optimize and retrain our on-device face recognition models for the T-Rugged hardware platform. Experience with TensorFlow Lite and NPU deployment essential.' },
    { title: 'DevOps / Platform Engineer', location: 'Remote (India)', team: 'Engineering', exp: '3+ Years', desc: 'Own our AWS/GCP infrastructure, CI/CD pipelines, and multi-tenant SaaS architecture. Handle 850+ active sites syncing in real time.' },
    { title: 'Field Implementation Manager', location: 'Mumbai / Pune / NCR', team: 'Operations', exp: '2+ Years', desc: 'Own end-to-end deployment of Haajri devices across large construction sites. Requires travel, stakeholder management, and comfort on active project sites.' },
    { title: 'Customer Success Manager', location: 'Hyderabad / Remote', team: 'Operations', exp: '2+ Years', desc: 'Own the post-sales relationship with enterprise accounts. Drive adoption, reduce churn, and identify expansion opportunities across existing deployments.' },
    { title: 'Hardware / IoT Architect', location: 'Bangalore / Remote', team: 'R&D', exp: '5+ Years', desc: 'Design the next generation of rugged, offline-first biometric terminals for industrial environments. Experience with embedded systems, IP67 enclosure design, and field IoT essential.' },
    { title: 'AI Research Engineer — Computer Vision', location: 'Bangalore', team: 'R&D', exp: '3+ Years', desc: 'Research and develop new vision AI capabilities: PPE detection, material volume estimation from cameras, and safety incident detection for construction sites.' },
    { title: 'Enterprise Sales Lead', location: 'Delhi / Mumbai', team: 'Sales', exp: '3+ Years', desc: 'Drive revenue growth by closing large B2B deals with construction conglomerates, EPC contractors, and manufacturing enterprises across India.' },
    { title: 'Solutions Engineer (Pre-Sales)', location: 'Remote (India)', team: 'Sales', exp: '2+ Years', desc: 'Own technical pre-sales: demos, POC scoping, integration consultations, and RFP responses. Bridge between enterprise sales and engineering teams.' },
  ];

  const filtered = activeFilter === 'All' ? jobs : jobs.filter(j => j.team === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .careers-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}

        .hero{min-height:90vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:var(--ink);overflow:hidden;}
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

        /* CULTURE */
        .culture-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:40px;text-align:center;transition:all 0.3s;position:relative;overflow:hidden;}
        .culture-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));transform:scaleX(0);transform-origin:left;transition:transform 0.3s;}
        .culture-card:hover{transform:translateY(-6px);border-color:var(--gold);box-shadow:0 20px 50px rgba(0,0,0,0.07);}
        .culture-card:hover::before{transform:scaleX(1);}
        .culture-icon{width:72px;height:72px;background:var(--gold-muted);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.8rem;margin:0 auto 24px;}
        .culture-card h3{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:700;color:var(--ink);margin-bottom:12px;}
        .culture-card p{color:var(--ink-soft);font-size:0.95rem;line-height:1.75;}

        /* PERKS */
        .perks-section{background:var(--ink);}
        .perks-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:56px;}
        @media(max-width:800px){.perks-grid{grid-template-columns:repeat(2,1fr);}}
        @media(max-width:500px){.perks-grid{grid-template-columns:1fr;}}
        .perk-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:28px;text-align:center;transition:all 0.2s;}
        .perk-card:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);}
        .perk-icon{font-size:2rem;margin-bottom:14px;}
        .perk-card h4{font-family:'Fraunces',serif;font-size:1.1rem;color:var(--gold);font-weight:700;margin-bottom:8px;}
        .perk-card p{color:rgba(255,255,255,0.4);font-size:0.85rem;line-height:1.55;}

        /* TEAM PHOTO */
        .team-img{border-radius:24px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.12);}
        .team-img img{width:100%;height:480px;object-fit:cover;display:block;}

        /* JOB LISTINGS */
        .jobs-section{background:var(--gold-pale);}
        .filter-bar{display:flex;gap:8px;margin-bottom:36px;flex-wrap:wrap;}
        .filter-btn{padding:10px 22px;border-radius:8px;border:1px solid var(--border);background:var(--white);color:var(--ink-mid);font-weight:600;font-size:0.88rem;cursor:pointer;transition:all 0.2s;}
        .filter-btn.active{background:var(--gold);border-color:var(--gold);color:var(--ink);}
        .jobs-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
        @media(max-width:800px){.jobs-grid{grid-template-columns:1fr;}}
        .job-card{background:var(--white);border:1px solid var(--border);border-radius:18px;padding:32px;display:flex;flex-direction:column;transition:all 0.3s;}
        .job-card:hover{border-color:var(--gold);box-shadow:0 12px 32px rgba(0,0,0,0.06);transform:translateY(-3px);}
        .job-header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;}
        .job-title{font-family:'Fraunces',serif;font-size:1.3rem;font-weight:700;color:var(--ink);}
        .team-badge{padding:4px 12px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;font-size:0.72rem;font-weight:700;color:var(--gold-dark);white-space:nowrap;}
        .job-meta{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;}
        .meta-tag{background:#f5f5f5;border:1px solid #eaeaea;color:var(--ink-soft);padding:5px 12px;border-radius:8px;font-size:0.8rem;font-weight:600;}
        .job-desc{color:var(--ink-soft);font-size:0.93rem;line-height:1.7;flex:1;margin-bottom:20px;}
        .apply-link{display:inline-flex;align-items:center;gap:6px;color:var(--gold-dark);font-weight:700;text-decoration:none;font-size:0.9rem;letter-spacing:0.5px;text-transform:uppercase;}
        .apply-link:hover{color:var(--ink);}

        /* HIRING PROCESS */
        .process-section{background:#fff;}
        .process-steps{display:flex;gap:0;margin-top:56px;}
        .process-step{flex:1;text-align:center;position:relative;padding:0 16px;}
        .process-step:not(:last-child)::after{content:'→';position:absolute;right:-12px;top:22px;color:var(--gold);font-size:1.4rem;font-weight:700;}
        .ps-circle{width:48px;height:48px;background:var(--gold);border-radius:50%;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;color:var(--ink);}
        .process-step h4{font-family:'Fraunces',serif;font-size:1rem;font-weight:700;color:var(--ink);margin-bottom:6px;}
        .process-step p{color:var(--ink-soft);font-size:0.83rem;line-height:1.5;}
        @media(max-width:700px){.process-steps{flex-direction:column;gap:24px;}.process-step:not(:last-child)::after{display:none;}}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="careers-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Join the Team</div>
            <h1>Build Software That <em>Changes Lives.</em></h1>
            <p>
              We are on a mission to modernize the workforce infrastructure for 450 million blue-collar workers across India. We need engineers who are comfortable on construction sites, researchers who care about social impact, and operators who thrive in ambiguity.
            </p>
            <div className="hero-ctas">
              <a href="#open-roles" className="btn-gold">View Open Roles →</a>
              <Link to="/about-haajri" className="btn-outline">Learn About Haajri</Link>
            </div>
          </div>
        </section>

        {/* CULTURE */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <span className="eyebrow">Life at Haajri</span>
              <h2 className="sec-title">We Build. We Ship. <em>We Go to the Site.</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>Haajri is not a typical SaaS startup. Our customers work in 48°C heat, our hardware deploys in tunnels without internet, and our users speak 11 different languages. Our culture reflects that complexity.</p>
            </div>
            <div className="three-col">
              {[
                { icon: '🚀', title: 'Extreme Ownership', body: 'No red tape. No ticket queues for permission. If you identify a problem, you own the solution from first principles to production deployment. We trust our team completely to make the right call.' },
                { icon: '🌍', title: 'Massive Real-World Impact', body: 'Your code ensures a laborer in a remote town gets his wage on time this week. Your AI model catches a fake ID at a site gate. The impact of your work is immediate, visible, and profound—not an OKR on a dashboard.' },
                { icon: '🧠', title: 'Deep-Tech Culture', body: 'Work with advanced edge biometrics, real-time distributed sync systems, complex predictive ML models, and ruggedized IoT hardware. This is not a CRUD app company.' },
                { icon: '📍', title: 'Ground-Level Perspective', body: 'Every engineer spends time on active construction and manufacturing sites within their first 30 days. We believe you cannot build great software for a context you\'ve never experienced.' },
                { icon: '⚡', title: 'Rapid Shipping Culture', body: 'We deploy to production multiple times per week. Feature flags, canary deployments, and fast rollbacks give us the speed of a startup with the safety of an enterprise SaaS product.' },
                { icon: '💙', title: 'Empathy as Engineering', body: 'The best feature ideas at Haajri come from watching a site supervisor struggle with a three-second screen load on a 2G connection. Design empathy for the real user—not the demo user.' },
              ].map((c, i) => (
                <div key={i} className="culture-card">
                  <div className="culture-icon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PERKS */}
        <section className="section perks-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow-dark">Why Work Here</span>
              <h2 className="sec-title-white">What We Offer Beyond <em>the Mission</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto' }}>The mission matters most. But we also believe in taking care of the people building it—with genuine benefits, not just ping-pong tables.</p>
            </div>
            <div className="perks-grid">
              {[
                { icon: '💰', title: 'Competitive Equity', body: 'ESOPs at fair strike prices with a 4-year vest and 1-year cliff. We want you to share in what you build.' },
                { icon: '🏥', title: 'Full Health Coverage', body: 'Comprehensive health insurance for you and your immediate family. Mental health coverage included.' },
                { icon: '🏠', title: 'Remote-First', body: 'Work from anywhere in India. We have optional workspace access in Bangalore, Pune, and NCR.' },
                { icon: '📚', title: 'Learning Stipend', body: '₹50,000 annual budget for courses, conferences, certifications, and books. No approval needed.' },
                { icon: '✈️', title: 'Quarterly Offsites', body: 'Team offsites every quarter—sometimes at a resort, sometimes on an active construction site. Both matter.' },
                { icon: '🔧', title: 'Hardware Stipend', body: 'Full budget for your work setup. MacBook, monitors, keyboard, peripherals—whatever you need to do your best work.' },
                { icon: '🌱', title: 'Growth Budget', body: 'We budget for your career growth explicitly. Promotions are not annual ceremonies—they happen when you\'re ready.' },
                { icon: '💛', title: 'Worker Welfare Days', body: '2 paid days per year to volunteer at a site with our social impact partner NGOs—directly with the workers our platform serves.' },
              ].map((p, i) => (
                <div key={i} className="perk-card">
                  <div className="perk-icon">{p.icon}</div>
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM PHOTO + ABOUT */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div className="two-col">
              <div className="team-img">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" alt="Haajri team collaborating" />
              </div>
              <div>
                <span className="eyebrow">Team & Values</span>
                <h2 className="sec-title">We are Builders, <em>Not Just Employees</em></h2>
                <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '24px' }}>The Haajri team is a mix of infrastructure industry veterans, deep-tech researchers, enterprise software engineers, and social impact operators. What unites us is a genuine conviction that this problem matters—and that technology can solve it correctly.</p>
                <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '36px' }}>We celebrate crossing finish lines, not just starting races. We're explicit about expectations, give honest feedback, and create the conditions for our people to do their best work—wherever that work happens best.</p>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    'Median engineering tenure: 2.4 years (high for a startup)',
                    '34% of our team came from non-traditional backgrounds',
                    'Quarterly hackathons with ₹5L prize pool for the best field innovation',
                    '100% remote-capable roles with optional offices in 3 cities',
                  ].map((item, i) => (
                    <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--ink-soft)', fontSize: '0.97rem' }}>
                      <span style={{ color: 'var(--gold-dark)', fontWeight: 700, flexShrink: 0 }}>✔</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* JOB LISTINGS */}
        <section id="open-roles" className="section jobs-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="eyebrow">Current Openings</span>
              <h2 className="sec-title">Find Your <em>Role at Haajri</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '540px', margin: '0 auto' }}>We hire for potential and values as much as experience. If you're genuinely excited about this problem, reach out even if you don't see an exact match.</p>
            </div>
            <div className="filter-bar">
              {filters.map(f => (
                <button key={f} className={`filter-btn${activeFilter === f ? ' active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="jobs-grid">
              {filtered.map((job, i) => (
                <div key={i} className="job-card">
                  <div className="job-header">
                    <div className="job-title">{job.title}</div>
                    <div className="team-badge">{job.team}</div>
                  </div>
                  <div className="job-meta">
                    <span className="meta-tag">📍 {job.location}</span>
                    <span className="meta-tag">⏱ {job.exp}</span>
                  </div>
                  <p className="job-desc">{job.desc}</p>
                  <Link to="/contact" className="apply-link">Apply Now →</Link>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '56px', padding: '40px', background: 'var(--white)', borderRadius: '20px', border: '1px solid var(--border)' }}>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.6rem', color: 'var(--ink)', marginBottom: '12px' }}>Don't see your exact role?</h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '24px', lineHeight: 1.7 }}>We're always looking for exceptional people, even without a specific opening. Send us a note about what you'd build here, and we'll make room for the right person.</p>
              <Link to="/contact" className="btn-gold">Pitch Us Your Role →</Link>
            </div>
          </div>
        </section>

        {/* HIRING PROCESS */}
        <section className="section process-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <span className="eyebrow">Hiring Process</span>
              <h2 className="sec-title">We Respect Your <em>Time</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '540px', margin: '0 auto' }}>Our hiring process is designed to be thorough but fast. From application to offer, we target under 3 weeks for most roles.</p>
            </div>
            <div className="process-steps">
              {[
                { num: '1', title: 'Application Review', body: '72-hour response time. No ghosting. Every application gets a real read.' },
                { num: '2', title: '30-Min Intro Call', body: 'A casual conversation with the hiring manager. No trick questions.' },
                { num: '3', title: 'Technical / Skill Assessment', body: 'A real problem we\'ve faced. No LeetCode grind. Paid for senior roles.' },
                { num: '4', title: 'Team Interviews', body: '2 conversations with future teammates. Culture and collaboration focused.' },
                { num: '5', title: 'Offer & Onboarding', body: 'Fast offer turnaround. Onboarding includes a day on an active project site.' },
              ].map((s, i) => (
                <div key={i} className="process-step">
                  <div className="ps-circle">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Ready to Build?</span>
            <h2>Your Code Will Run <em>on 850+ Real Sites.</em></h2>
            <p>Join the team that's building India's most critical labor infrastructure—and building it properly, with the depth and empathy it deserves.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <a href="#open-roles" className="btn-gold">View Open Roles →</a>
              <Link to="/contact" className="btn-outline">Send a Speculative Application</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CareersPage;