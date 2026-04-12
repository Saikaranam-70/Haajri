import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AIPredictConsolePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [hoverBar, setHoverBar] = useState(null);

  const bars = [
    { h: 94, l: 'Mon', v: 447, label: 'Normal', color: '#deb749' },
    { h: 91, l: 'Tue', v: 432, label: 'Normal', color: '#deb749' },
    { h: 85, l: 'Wed', v: 404, label: 'Watch', color: '#f5a623' },
    { h: 38, l: 'Thu', v: 181, label: 'Risk', color: '#e05c3a' },
    { h: 18, l: 'Fri', v: 86, label: 'High Risk', color: '#c0392b' },
    { h: 62, l: 'Sat', v: 295, label: 'Recovery', color: '#f5a623' },
    { h: 88, l: 'Sun', v: 418, label: 'Normal', color: '#deb749' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root {
          --gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);
          --ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);
          --danger:#c0392b;--warn:#e67e22;
        }
        *{box-sizing:border-box;margin:0;padding:0;}
        .predict-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}
        
        /* HERO */
        .pc-hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:var(--ink);overflow:hidden;}
        .pc-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 90% 50% at 50% 0%,rgba(222,183,73,0.15) 0%,transparent 65%);}
        .pc-hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(222,183,73,0.12);border:1px solid rgba(222,183,73,0.3);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:32px;}
        .hero-pill span{width:6px;height:6px;background:var(--danger);border-radius:50%;animation:blink 1.5s infinite;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}
        .pc-hero h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,6rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:28px;letter-spacing:-1px;}
        .pc-hero h1 em{font-style:italic;color:var(--gold);}
        .pc-hero p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.6);max-width:680px;margin:0 auto 48px;line-height:1.75;}
        .hero-ctas{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;}
        .btn-gold{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:var(--gold);color:var(--ink);font-weight:800;font-size:1rem;border-radius:10px;text-decoration:none;transition:all 0.25s;border:none;cursor:pointer;}
        .btn-gold:hover{background:var(--gold-light);transform:translateY(-2px);box-shadow:0 12px 32px rgba(222,183,73,0.35);}
        .btn-outline{display:inline-flex;align-items:center;gap:8px;padding:16px 36px;background:transparent;color:rgba(255,255,255,0.75);font-weight:700;font-size:1rem;border-radius:10px;text-decoration:none;border:1px solid rgba(255,255,255,0.2);transition:all 0.25s;}
        .btn-outline:hover{border-color:var(--gold);color:var(--gold);}
        .hero-stats{display:flex;gap:48px;justify-content:center;flex-wrap:wrap;margin-top:72px;padding-top:48px;border-top:1px solid rgba(255,255,255,0.08);}
        .hstat{text-align:center;}
        .hstat-num{font-family:'Fraunces',serif;font-size:2.8rem;font-weight:900;color:var(--gold);line-height:1;}
        .hstat-label{font-size:0.82rem;color:rgba(255,255,255,0.45);margin-top:6px;text-transform:uppercase;letter-spacing:0.5px;}

        /* SECTIONS */
        .section{padding:120px 24px;}
        .container{max-width:1200px;margin:0 auto;}
        .container-sm{max-width:860px;margin:0 auto;}
        .eyebrow{display:inline-block;padding:6px 16px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;color:var(--gold-dark);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .sec-title{font-family:'Fraunces',serif;font-size:clamp(2.2rem,4.5vw,3.5rem);font-weight:900;color:var(--ink);line-height:1.12;margin-bottom:20px;}
        .sec-title em{font-style:italic;color:var(--gold-dark);}
        .sec-body{font-size:1.05rem;color:var(--ink-soft);line-height:1.8;max-width:600px;}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:48px;}}

        /* FORECAST CHART */
        .forecast-card{background:#0f0a02;border-radius:24px;padding:36px;border:1px solid rgba(222,183,73,0.2);box-shadow:0 40px 80px rgba(0,0,0,0.3);}
        .fc-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;}
        .fc-header h3{font-family:'Fraunces',serif;font-size:1.2rem;color:var(--gold);font-weight:700;}
        .alert-banner{background:rgba(192,57,43,0.15);border:1px solid rgba(192,57,43,0.4);border-radius:12px;padding:16px 20px;display:flex;align-items:center;gap:14px;margin-bottom:28px;}
        .alert-banner h4{color:#e05c3a;font-size:0.95rem;font-weight:700;margin-bottom:4px;}
        .alert-banner p{color:rgba(255,255,255,0.6);font-size:0.85rem;}
        .chart-area{display:flex;align-items:flex-end;gap:8px;height:180px;margin-bottom:16px;}
        .bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;cursor:pointer;}
        .bar-fill{width:100%;border-radius:6px 6px 0 0;transition:all 0.3s;position:relative;}
        .bar-label{font-size:0.75rem;color:rgba(255,255,255,0.4);margin-top:8px;}
        .bar-val-tip{position:absolute;top:-28px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,0.1);padding:2px 8px;border-radius:6px;font-size:0.75rem;color:#fff;white-space:nowrap;opacity:0;transition:opacity 0.2s;}
        .bar-col:hover .bar-val-tip{opacity:1;}

        /* INTELLIGENCE MODULES */
        .module-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:64px;}
        @media(max-width:900px){.module-grid{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.module-grid{grid-template-columns:1fr;}}
        .module-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:36px 28px;transition:all 0.3s;position:relative;overflow:hidden;}
        .module-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));transform:scaleX(0);transform-origin:left;transition:transform 0.3s;}
        .module-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,0.07);border-color:var(--gold);}
        .module-card:hover::before{transform:scaleX(1);}
        .mod-icon{font-size:2.2rem;margin-bottom:18px;}
        .module-card h3{font-family:'Fraunces',serif;font-size:1.35rem;font-weight:700;color:var(--ink);margin-bottom:12px;}
        .module-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.7;}

        /* HOW IT WORKS */
        .hiw-section{background:var(--ink);}
        .steps-timeline{display:flex;flex-direction:column;gap:0;margin-top:64px;max-width:760px;margin-left:auto;margin-right:auto;}
        .step{display:flex;gap:32px;align-items:flex-start;position:relative;}
        .step:not(:last-child)::after{content:'';position:absolute;left:24px;top:56px;bottom:-40px;width:1px;background:rgba(222,183,73,0.2);}
        .step-num{flex-shrink:0;width:48px;height:48px;background:var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-weight:900;font-size:1.1rem;color:var(--ink);}
        .step-body{padding-bottom:48px;}
        .step-body h4{font-family:'Fraunces',serif;font-size:1.25rem;font-weight:700;color:var(--gold);margin-bottom:8px;}
        .step-body p{color:rgba(255,255,255,0.55);line-height:1.7;font-size:0.97rem;}

        /* DATA INPUTS */
        .input-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:56px;}
        @media(max-width:600px){.input-grid{grid-template-columns:1fr;}}
        .input-card{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:28px;display:flex;gap:18px;align-items:flex-start;transition:all 0.2s;}
        .input-card:hover{border-color:var(--gold);box-shadow:0 8px 24px rgba(0,0,0,0.05);}
        .input-icon{font-size:1.8rem;flex-shrink:0;}
        .input-card h4{font-weight:700;color:var(--ink);font-size:1rem;margin-bottom:6px;}
        .input-card p{color:var(--ink-soft);font-size:0.9rem;line-height:1.6;}

        /* RISK TIERS */
        .risk-section{background:var(--gold-pale);}
        .risk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.risk-grid{grid-template-columns:1fr;}}
        .risk-card{border-radius:20px;padding:36px 28px;border:1px solid transparent;}
        .risk-card.low{background:#f0fdf4;border-color:#86efac;}
        .risk-card.medium{background:#fffbeb;border-color:#fcd34d;}
        .risk-card.high{background:#fef2f2;border-color:#fca5a5;}
        .risk-badge{display:inline-block;padding:4px 14px;border-radius:100px;font-size:0.78rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:20px;}
        .risk-card.low .risk-badge{background:#dcfce7;color:#16a34a;}
        .risk-card.medium .risk-badge{background:#fef9c3;color:#b45309;}
        .risk-card.high .risk-badge{background:#fee2e2;color:#dc2626;}
        .risk-card h3{font-family:'Fraunces',serif;font-size:1.3rem;font-weight:700;color:var(--ink);margin-bottom:10px;}
        .risk-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.65;}
        .risk-range{font-family:'Fraunces',serif;font-size:2rem;font-weight:900;margin-top:20px;}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="predict-page">

        {/* HERO */}
        <section className="pc-hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill"><span></span>Predictive Analytics Engine</div>
            <h1>See Labor Shortages<br /><em>Weeks Before</em> They Happen</h1>
            <p>
              The Haajri Predict Console uses machine learning trained on 5M+ man-hours of field data to forecast workforce absenteeism, contractor dropoffs, and site-level labor risks—before they derail your project timeline.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Request a Forecast Demo →</Link>
              <Link to="/contact" className="btn-outline">See Accuracy Reports</Link>
            </div>
            <div className="hero-stats">
              <div className="hstat"><div className="hstat-num">87%</div><div className="hstat-label">Forecast Accuracy</div></div>
              <div className="hstat"><div className="hstat-num">21</div><div className="hstat-label">Days Ahead Prediction</div></div>
              <div className="hstat"><div className="hstat-num">340+</div><div className="hstat-label">Variables Analyzed</div></div>
              <div className="hstat"><div className="hstat-num">₹2.1B</div><div className="hstat-label">Delay Costs Averted</div></div>
            </div>
          </div>
        </section>

        {/* LIVE FORECAST DEMO */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow">Live Forecast View</span>
                <h2 className="sec-title">Foresee the Future of <em>Your Critical Sites</em></h2>
                <p className="sec-body">In construction and heavy manufacturing, labor is inherently volatile. Attrition spikes around salary payouts, harvest seasons, and regional festivals. The Predict Console models all of it—weeks in advance.</p>
                <div style={{ marginTop: '40px' }}>
                  {[
                    'Regional festival calendars mapped to worker home districts',
                    'Historical post-salary day absenteeism curves',
                    'Live weather and air quality indices for each site',
                    'Contractor historical reliability & ghosting patterns',
                    'eShram and migrant worker seasonal movement data',
                    'Site milestone pressure — overtime accumulation signals',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '16px' }}>
                      <div style={{ width: '22px', height: '22px', background: 'var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <span style={{ fontSize: '0.6rem', color: 'var(--ink)', fontWeight: 900 }}>✓</span>
                      </div>
                      <span style={{ color: 'var(--ink-soft)', fontSize: '0.97rem', lineHeight: 1.6 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="forecast-card">
                <div className="fc-header">
                  <h3>Site B — Manpower Forecast</h3>
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Next 7 Days</span>
                </div>
                <div className="alert-banner">
                  <div style={{ fontSize: '1.6rem' }}>⚠️</div>
                  <div>
                    <h4>High Risk Alert — Diwali Eve</h4>
                    <p>Projected 60% drop in Masonry & Steel squads Oct 23–24. Mobilize backup contractor pool now.</p>
                  </div>
                </div>
                <div className="chart-area">
                  {bars.map((bar, i) => (
                    <div key={i} className="bar-col" onMouseEnter={() => setHoverBar(i)} onMouseLeave={() => setHoverBar(null)}>
                      <div className="bar-fill" style={{ height: `${bar.h}%`, background: hoverBar === i ? 'rgba(255,255,255,0.9)' : bar.color, opacity: hoverBar !== null && hoverBar !== i ? 0.5 : 1 }}>
                        <div className="bar-val-tip">{bar.v} workers</div>
                      </div>
                      <div className="bar-label">{bar.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
                  {[{ c: '#deb749', l: 'Normal' }, { c: '#f5a623', l: 'Watch' }, { c: '#c0392b', l: 'High Risk' }].map((leg, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '10px', height: '10px', background: leg.c, borderRadius: '2px' }}></div>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>{leg.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DATA INPUTS */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Intelligence Sources</span>
              <h2 className="sec-title">340+ Variables Feed the <em>Prediction Engine</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>The Predict Console ingests structured and unstructured data from dozens of real-world signals, building an accurate probabilistic model for every site.</p>
            </div>
            <div className="input-grid">
              {[
                { icon: '🗓️', title: 'Festival & Holiday Intelligence', desc: 'Maps 2,400+ regional festivals, harvest seasons, and government holidays against each worker\'s home district—not just the site location.' },
                { icon: '💸', title: 'Salary Disbursement Cycles', desc: 'Analyzes historical attendance drops in the 3 days following each salary payment date, per contractor and worker category.' },
                { icon: '🌤️', title: 'Weather & Climate Data', desc: 'Integrates IMD weather forecasts. Predicts productivity loss from heat waves, monsoon delays, and extreme cold affecting specific site types.' },
                { icon: '🔗', title: 'Contractor Reliability Scores', desc: 'Historical dropout rates, double-booking patterns, and sudden site abandonment events are factored per contractor entity.' },
                { icon: '🚌', title: 'Worker Migration Patterns', desc: 'Tracks seasonal labor migration corridors—when workers from Bihar return home for Chhath, from Bengal for Durga Puja, etc.' },
                { icon: '📈', title: 'Project Milestone Pressure', desc: 'Detects compounding overtime as milestones approach—a leading indicator of mass fatigue leave shortly after.' },
                { icon: '🏥', title: 'Health & Safety Events', desc: 'Tracks ESIC hospitalization clusters, heatstroke incidents, and safety accidents as predictors of team demorale and absenteeism spikes.' },
                { icon: '🌍', title: 'Macro Economic Signals', desc: 'Wage movements in competing sectors (real estate boom, harvest market prices) affect blue-collar labor supply dynamically.' },
              ].map((inp, i) => (
                <div key={i} className="input-card">
                  <div className="input-icon">{inp.icon}</div>
                  <div>
                    <h4>{inp.title}</h4>
                    <p>{inp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTELLIGENCE MODULES */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Prediction Modules</span>
              <h2 className="sec-title">Six Intelligence Modules. <em>One Console.</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>The Predict Console is not a single algorithm—it's a suite of specialized forecasting engines, each trained on a distinct class of labor risk events.</p>
            </div>
            <div className="module-grid">
              {[
                { icon: '💰', title: 'Salary Flight Risk', desc: 'Identifies workers who historically quit or take extended unapproved leave immediately after salary payout. Flags them 5 days before payday so contractors can pre-mobilize replacements.' },
                { icon: '🗺️', title: 'Project Delay Heatmap', desc: 'Cross-references predicted labor capacity against your Gantt chart milestones. Highlights exactly which deliverables are at risk of delay—weeks before the gap appears on-site.' },
                { icon: '🔗', title: 'Contractor Over-Commitment', desc: 'Flags contractors who are simultaneously deploying the same pool of workers across competing sites—a major cause of sudden "ghosting" that leaves your site understaffed overnight.' },
                { icon: '🌡️', title: 'Climate Labor Risk', desc: 'Forecasts productivity loss percentage for outdoor sites during heat wave warnings, monsoon alerts, or AQI spikes, helping you reschedule critical structural work intelligently.' },
                { icon: '📊', title: 'Attrition Velocity Tracker', desc: 'Measures the rate at which workers are leaving the network from a specific site. Detects abnormal acceleration (e.g., a toxic site supervisor) before it becomes a crisis.' },
                { icon: '🏭', title: 'Shift Productivity Index', desc: 'Predicts actual versus scheduled output for any team on any day, incorporating skill mix, tool availability, and historical performance—not just headcount.' },
              ].map((mod, i) => (
                <div key={i} className="module-card">
                  <div className="mod-icon">{mod.icon}</div>
                  <h3>{mod.title}</h3>
                  <p>{mod.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RISK TIERS */}
        <section className="section risk-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Risk Classification</span>
              <h2 className="sec-title">Every Site Gets a <em>Daily Risk Rating</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Each morning at 6 AM, the Predict Console re-scores every active site and pushes a digest to project managers, so their day starts with clarity—not surprises.</p>
            </div>
            <div className="risk-grid">
              <div className="risk-card low">
                <div className="risk-badge">Low Risk</div>
                <h3>Green Zone — Operate Normally</h3>
                <p>All signals nominal. No festival conflicts, no weather disruption, contractor reliability above 90%. Proceed with standard staffing plan.</p>
                <div className="risk-range" style={{ color: '#16a34a' }}>91–100%</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: '4px' }}>Predicted headcount vs. target</div>
              </div>
              <div className="risk-card medium">
                <div className="risk-badge">Watch</div>
                <h3>Amber Zone — Pre-empt Gaps</h3>
                <p>Moderate risk signals detected. Weekend effect, minor festival in adjacent district, or contractor showing reliability decline. Activate standby team.</p>
                <div className="risk-range" style={{ color: '#b45309' }}>70–90%</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: '4px' }}>Predicted headcount vs. target</div>
              </div>
              <div className="risk-card high">
                <div className="risk-badge">High Risk</div>
                <h3>Red Zone — Immediate Action</h3>
                <p>Severe labor drop predicted. Major festival, post-salary weekend, or contractor double-booking detected. Emergency backup mobilization required now.</p>
                <div className="risk-range" style={{ color: '#dc2626' }}>&lt;70%</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: '4px' }}>Predicted headcount vs. target</div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section hiw-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow" style={{ background: 'rgba(222,183,73,0.15)', borderColor: 'rgba(222,183,73,0.3)', color: 'var(--gold-light)' }}>How It Works</span>
              <h2 className="sec-title" style={{ color: 'var(--white)' }}>From Raw Site Data to <em>Actionable Forecast</em></h2>
            </div>
            <div className="steps-timeline">
              {[
                { title: 'Continuous Data Ingestion', body: 'Biometric terminals stream real-time attendance data. Historical payroll cycles, contractor records, and festival calendars are loaded into the prediction pipeline every night.' },
                { title: 'Multi-Variable Probabilistic Modeling', body: 'Haajri\'s ensemble ML model (a combination of gradient boosting, time series forecasting, and anomaly detection) processes all variables simultaneously, generating probability distributions for each risk event.' },
                { title: 'Site-Specific Calibration', body: 'The model self-calibrates per site. A coal mine in Jharkhand has very different patterns from a metro rail project in Chennai. Each site\'s 90-day history tunes the weights of each prediction factor.' },
                { title: 'Risk Digest Delivery at 6 AM', body: 'Every morning, each project manager receives a WhatsApp and email digest: site risk levels, specific teams at risk, and a recommended pre-emptive action card.' },
                { title: 'Feedback Loop & Model Improvement', body: 'Supervisors mark forecasts as accurate or inaccurate. This ground-truth feedback is used to re-train the model monthly, improving accuracy over time for your specific project context.' },
              ].map((step, i) => (
                <div key={i} className="step">
                  <div className="step-num">{i + 1}</div>
                  <div className="step-body">
                    <h4>{step.title}</h4>
                    <p>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow" style={{ background: 'rgba(222,183,73,0.15)', borderColor: 'rgba(222,183,73,0.3)', color: 'var(--gold-light)' }}>Stop Reacting. Start Predicting.</span>
            <h2>Your Next Labor Shortage<br /><em>is Already Visible.</em></h2>
            <p>Request a personalized forecast demo using your own site data. Our team sets up a pilot in 72 hours with zero disruption to your existing workflow.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Request Forecast Demo →</Link>
              <Link to="/contact" className="btn-outline">View Accuracy Reports</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AIPredictConsolePage;