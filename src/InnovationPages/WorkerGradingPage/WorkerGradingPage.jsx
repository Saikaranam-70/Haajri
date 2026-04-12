import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const WorkerGradingPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .grading-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}
        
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

        /* SCORE DISPLAY */
        .score-display{display:flex;flex-direction:column;align-items:center;gap:28px;}
        .score-ring-wrap{position:relative;width:280px;height:280px;}
        .score-ring{width:280px;height:280px;border-radius:50%;background:conic-gradient(var(--gold) 0% 92%,#2a2a2a 92% 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 20px 60px rgba(222,183,73,0.25);}
        .score-inner{width:236px;height:236px;border-radius:50%;background:var(--gold-pale);display:flex;flex-direction:column;align-items:center;justify-content:center;}
        .score-num{font-family:'Fraunces',serif;font-size:5rem;font-weight:900;color:var(--ink);line-height:1;}
        .score-grade{font-size:1rem;color:var(--gold-dark);font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-top:4px;}
        .score-reward{background:var(--ink);border-radius:16px;padding:24px;text-align:center;width:280px;}
        .sr-title{color:var(--gold);font-weight:700;font-size:1rem;margin-bottom:8px;}
        .sr-body{color:rgba(255,255,255,0.5);font-size:0.88rem;line-height:1.6;}

        /* METRICS */
        .metrics-list{display:flex;flex-direction:column;gap:18px;}
        .metric-item{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:24px;display:flex;align-items:center;gap:20px;transition:all 0.2s;}
        .metric-item:hover{border-color:var(--gold);box-shadow:0 6px 20px rgba(0,0,0,0.05);}
        .metric-icon{width:52px;height:52px;background:var(--gold-muted);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;flex-shrink:0;}
        .metric-text h4{font-weight:700;color:var(--ink);font-size:1.05rem;margin-bottom:4px;}
        .metric-text p{color:var(--ink-soft);font-size:0.9rem;line-height:1.55;}
        .metric-bar-wrap{margin-top:8px;display:flex;align-items:center;gap:10px;}
        .metric-bar{height:4px;background:#eaeaea;border-radius:100px;flex:1;overflow:hidden;}
        .metric-bar-fill{height:100%;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));border-radius:100px;}
        .metric-pct{font-size:0.78rem;font-weight:700;color:var(--gold-dark);}

        /* TIER REWARDS */
        .tiers-section{background:var(--ink);}
        .tiers-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:56px;}
        @media(max-width:900px){.tiers-grid{grid-template-columns:repeat(2,1fr);}}
        @media(max-width:500px){.tiers-grid{grid-template-columns:1fr;}}
        .tier-card{border-radius:20px;padding:32px 24px;text-align:center;border:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03);transition:all 0.3s;}
        .tier-card:hover{background:rgba(222,183,73,0.08);border-color:rgba(222,183,73,0.3);}
        .tier-score{font-family:'Fraunces',serif;font-size:2.8rem;font-weight:900;line-height:1;margin-bottom:6px;}
        .tier-label{font-size:0.78rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:16px;opacity:0.6;}
        .tier-name{font-family:'Fraunces',serif;font-size:1.25rem;color:var(--white);font-weight:700;margin-bottom:12px;}
        .tier-perks{display:flex;flex-direction:column;gap:8px;text-align:left;}
        .tier-perk{font-size:0.83rem;color:rgba(255,255,255,0.45);display:flex;gap:8px;}
        .tier-perk::before{content:'→';color:var(--gold);flex-shrink:0;}

        /* GAMIFICATION */
        .gamify-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:64px;}
        @media(max-width:900px){.gamify-grid{grid-template-columns:1fr 1fr;}}
        @media(max-width:600px){.gamify-grid{grid-template-columns:1fr;}}
        .gamify-card{background:var(--white);border:1px solid var(--border);border-radius:20px;padding:36px 28px;transition:all 0.3s;position:relative;overflow:hidden;}
        .gamify-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gold-dark),var(--gold-light));transform:scaleX(0);transform-origin:left;transition:transform 0.3s;}
        .gamify-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,0.07);border-color:var(--gold);}
        .gamify-card:hover::before{transform:scaleX(1);}
        .gamify-icon{font-size:2.2rem;margin-bottom:18px;}
        .gamify-card h3{font-family:'Fraunces',serif;font-size:1.3rem;font-weight:700;color:var(--ink);margin-bottom:12px;}
        .gamify-card p{color:var(--ink-soft);font-size:0.93rem;line-height:1.7;}

        /* IMPACT */
        .impact-section{background:var(--gold-pale);}
        .impact-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:56px;}
        @media(max-width:700px){.impact-grid{grid-template-columns:1fr;}}
        .impact-card{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:32px;transition:all 0.2s;}
        .impact-card:hover{border-color:var(--gold);box-shadow:0 8px 24px rgba(0,0,0,0.05);}
        .impact-num{font-family:'Fraunces',serif;font-size:3.5rem;font-weight:900;color:var(--gold-dark);line-height:1;margin-bottom:8px;}
        .impact-label{font-weight:700;color:var(--ink);font-size:1.05rem;margin-bottom:8px;}
        .impact-card p{color:var(--ink-soft);font-size:0.92rem;line-height:1.65;}

        /* CTA */
        .cta-section{background:linear-gradient(135deg,var(--ink) 0%,#2d1f05 100%);text-align:center;position:relative;overflow:hidden;}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 100%,rgba(222,183,73,0.15) 0%,transparent 70%);}
        .cta-section h2{font-family:'Fraunces',serif;font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:var(--white);margin-bottom:20px;position:relative;z-index:1;}
        .cta-section h2 em{color:var(--gold);font-style:italic;}
        .cta-section p{font-size:1.15rem;color:rgba(255,255,255,0.6);max-width:580px;margin:0 auto 44px;position:relative;z-index:1;line-height:1.7;}
      `}</style>

      <div className="grading-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill">Performance Intelligence</div>
            <h1>Turn Attendance into<br /><em>Career Currency.</em></h1>
            <p>
              Haajri's Reliability Engine mathematically grades every worker using real biometric data—rewarding punctuality, consistency, and excellence with tangible benefits. Workers become invested in their own performance. Contractors get a transparent, objective lens on every team.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Explore the Scoring Engine →</Link>
              <Link to="/contact" className="btn-outline">View Worker Benefits</Link>
            </div>
            <div className="hero-stats">
              {[
                { num: '31%', label: 'Reduction in Absenteeism' },
                { num: '4.8M', label: 'Workers Being Scored' },
                { num: '18%', label: 'Productivity Gain (avg)' },
                { num: '2.3x', label: 'More Job Offers for Top Scorers' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELIABILITY SCORE */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="eyebrow">The Reliability Score</span>
                <h2 className="sec-title">A Dynamic Grade <em>Every Worker Earns</em></h2>
                <p className="sec-body">
                  Just like an Uber driver and rider rate each other, Haajri calculates a dynamic Reliability Score from 1.0 to 10.0 for every worker in the network. The score is calculated in real time from verified biometric data—not subjective supervisor opinion alone. It updates after every single shift.
                </p>
                <p className="sec-body" style={{ marginTop: '20px' }}>
                  This creates a powerful incentive flywheel: workers who score high get first preference for available shifts, premium contractor assignments, micro-loan approvals, and early wage disbursement. Good behavior is rewarded tangibly.
                </p>
                <div className="metrics-list" style={{ marginTop: '40px' }}>
                  {[
                    { icon: '⏰', label: 'Punctuality Index', desc: 'Avg deviation from shift start time, weighted by shift importance and overtime contribution.', pct: 88 },
                    { icon: '🗓️', label: 'Shift Completion Rate', desc: 'Percentage of full shifts completed vs. half-days and unauthorized early exits.', pct: 92 },
                    { icon: '⭐', label: 'Supervisor Feedback Score', desc: 'Aggregate of 1–5 star ratings from site engineers logged on the Haajri Field App.', pct: 76 },
                    { icon: '🔁', label: 'Consistency Streak', desc: 'Bonus multiplier for workers maintaining 20+ consecutive attendance days without a miss.', pct: 95 },
                    { icon: '📈', label: 'Overtime Reliability', desc: 'Whether the worker honors overtime commitments once accepted—a critical contractor trust factor.', pct: 83 },
                  ].map((m, i) => (
                    <div key={i} className="metric-item">
                      <div className="metric-icon">{m.icon}</div>
                      <div className="metric-text" style={{ flex: 1 }}>
                        <h4>{m.label}</h4>
                        <p>{m.desc}</p>
                        <div className="metric-bar-wrap">
                          <div className="metric-bar"><div className="metric-bar-fill" style={{ width: `${m.pct}%` }}></div></div>
                          <div className="metric-pct">{m.pct}%</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="score-display">
                <div className="score-ring-wrap">
                  <div className="score-ring">
                    <div className="score-inner">
                      <div className="score-num">9.2</div>
                      <div className="score-grade">Excellent</div>
                    </div>
                  </div>
                </div>
                <div style={{ background: 'var(--gold-pale)', border: '1px solid var(--border)', borderRadius: '16px', padding: '24px', width: '280px', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>Worker: Rajesh Kumar</div>
                  <div style={{ color: 'var(--ink-soft)', fontSize: '0.88rem', marginBottom: '16px' }}>Master Mason · 1,240 Verified Shifts</div>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {['Top 5%', 'Safety Trained', 'Consistent'].map((b, i) => (
                      <span key={i} style={{ background: 'rgba(222,183,73,0.2)', border: '1px solid var(--gold)', color: 'var(--gold-dark)', padding: '3px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700 }}>{b}</span>
                    ))}
                  </div>
                </div>
                <div className="score-reward">
                  <div className="sr-title">🏆 Top 5% Reward Unlocked</div>
                  <div className="sr-body">Workers consistently above 9.0 qualify for priority wage disbursement, micro-loan pre-approval, and premium shift matching.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCORE TIERS */}
        <section className="section tiers-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow-dark">Score Tiers & Rewards</span>
              <h2 className="sec-title-white">Every Score Range <em>Means Something Real</em></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.05rem', lineHeight: 1.8, margin: '0 auto' }}>We designed the reward structure so that incremental improvement at every level is immediately visible and valuable—not just for those at the very top.</p>
            </div>
            <div className="tiers-grid">
              {[
                { score: '9.0+', color: '#22c55e', label: 'Platinum', perks: ['Priority shift assignment', 'Micro-loan pre-approved ₹50K', 'Early wage disbursement T+0', 'Featured in contractor network'] },
                { score: '7.5–8.9', color: '#deb749', label: 'Gold', perks: ['Preferred contractor match', 'Loan eligibility ₹25K', 'WhatsApp badge displayed', 'Bonus for 30-day streaks'] },
                { score: '6.0–7.4', color: '#f97316', label: 'Silver', perks: ['Standard job matching', 'Loan eligibility ₹10K', 'Monthly performance digest', 'Training course access'] },
                { score: 'Below 6.0', color: '#f43f5e', label: 'Improvement Plan', perks: ['Performance coaching session', 'Attendance improvement nudges', 'Supervisor mentoring assigned', '90-day improvement window'] },
              ].map((tier, i) => (
                <div key={i} className="tier-card">
                  <div className="tier-score" style={{ color: tier.color }}>{tier.score}</div>
                  <div className="tier-label" style={{ color: tier.color }}>{tier.label} Tier</div>
                  <div className="tier-name">{tier.label}</div>
                  <div className="tier-perks">
                    {tier.perks.map((p, j) => (
                      <div key={j} className="tier-perk">{p}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GAMIFICATION FEATURES */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Engagement Mechanics</span>
              <h2 className="sec-title">Making Good Work <em>Feel Like a Game</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Haajri's engagement layer uses behavioral psychology principles from gaming to create genuine intrinsic motivation—not just compliance tracking.</p>
            </div>
            <div className="gamify-grid">
              {[
                { icon: '🔥', title: 'Attendance Streaks', desc: 'Workers are notified on WhatsApp when they hit 7, 14, and 30-day attendance streaks. Streak badges appear on their KaramID profile, visible to future contractors.' },
                { icon: '🏆', title: 'Monthly Site Leaderboards', desc: 'The top 10 workers by Reliability Score on each site are recognized in a monthly site announcement. Workers genuinely compete to appear on the leaderboard.' },
                { icon: '⚡', title: 'Instant Score Updates', desc: 'Workers receive a WhatsApp notification within 2 minutes of each shift log confirming their score change. Instant feedback creates immediate behavior connection.' },
                { icon: '🎯', title: 'Score Improvement Goals', desc: 'Workers below 7.5 receive personalized weekly WhatsApp coaching messages: "You\'re 3 on-time shifts away from Silver tier and a ₹10,000 loan eligibility."' },
                { icon: '🌟', title: 'Skill Achievement Badges', desc: 'Completing safety training, earning a trade certification, or logging 500 consecutive shift hours unlocks permanent KaramID achievement badges that boost contractor trust.' },
                { icon: '💬', title: 'Peer Recognition System', desc: 'Supervisors and co-workers can send "Good Work" tokens via the app. 10 peer tokens from verified workers on the same site contributes a measurable positive score bump.' },
              ].map((g, i) => (
                <div key={i} className="gamify-card">
                  <div className="gamify-icon">{g.icon}</div>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REAL-WORLD IMPACT */}
        <section className="section impact-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Proven Results</span>
              <h2 className="sec-title">Numbers from <em>Real Sites</em></h2>
              <p className="sec-body" style={{ margin: '0 auto' }}>Data aggregated from 850+ active Haajri-powered sites across India, measured 12 months pre vs. 12 months post Reliability Score activation.</p>
            </div>
            <div className="impact-grid">
              {[
                { num: '31%', label: 'Drop in Absenteeism', body: 'Average absenteeism fell from 18.4% per site to 12.7% within 6 months of Reliability Score introduction—without any additional HR intervention.' },
                { num: '18%', label: 'Productivity Increase', body: 'Sites using the scoring system log 18% higher daily output per worker vs. non-scored sites, per Haajri\'s internal productivity benchmark model.' },
                { num: '2.3x', label: 'More Job Offers', body: 'Workers with scores above 9.0 receive 2.3x more job offer messages through the Haajri contractor network vs. workers with scores below 7.5.' },
                { num: '₹180Cr', label: 'Micro-Loans Disbursed', body: 'KaramScore-based micro-loans disbursed to blue-collar workers in FY2024—replacing predatory informal lenders and improving worker financial stability.' },
              ].map((imp, i) => (
                <div key={i} className="impact-card">
                  <div className="impact-num">{imp.num}</div>
                  <div className="impact-label">{imp.label}</div>
                  <p>{imp.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-section">
          <div className="container-sm">
            <span className="eyebrow-dark">Deploy the Reliability Engine</span>
            <h2>Good Workers Deserve to <em>Stand Out.</em></h2>
            <p>Activate the Haajri Reliability Engine at your sites and watch punctuality, productivity, and contractor trust transform within 90 days—backed by our performance guarantee.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Start 90-Day Performance Pilot →</Link>
              <Link to="/contact" className="btn-outline">Download Impact Report</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default WorkerGradingPage;