import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AIChatbotPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeTab, setActiveTab] = useState('payroll');

  const chatExamples = {
    payroll: {
      label: 'Payroll Query',
      messages: [
        { role: 'user', text: 'How many overtime hours did Site C log this week?' },
        { role: 'bot', text: 'Site C logged 347 overtime hours this week across 82 workers. The highest contributors were the Structural Steel team (94 hrs) and Masonry squad (78 hrs). Total OT cost: ₹1,24,200. Shall I generate a breakdown by contractor?' },
        { role: 'user', text: 'Yes, send to my email' },
        { role: 'bot', text: '✅ Report dispatched to rajesh.pm@vitorscape.com. Attachment includes contractor-wise OT split, projected monthly cost, and a comparison against last weeks figures.' },
      ]
    },
    compliance: {
      label: 'Compliance Check',
      messages: [
        { role: 'user', text: 'Are we compliant with PF for the Maharashtra sites?' },
        { role: 'bot', text: '⚠️ Partial non-compliance detected. Site MH-07 (Pune): 14 workers enrolled after the mandatory 30-day deadline. Recommended action: File delayed PF enrollment with EPFO within 5 business days to avoid penalty.' },
        {
          role: 'user', text: 'What`s the penalty exposure?'
        },
        { role: 'bot', text: 'Estimated penalty: ₹42,000–₹85,000 depending on EPFO officer discretion. I`ve drafted a compliance rectification ticket and notified your HR compliance officer, Priya Sharma.' },
      ]
    },
    attendance: {
      label: 'Attendance Alert',
      messages: [
        { role: 'user', text: 'Why was attendance at Site A so low on Monday?' },
        { role: 'bot', text: 'Monday attendance at Site A was 58% vs. the projected 91%. Root causes identified: (1) Regional bandh in Nashik district affecting 47 workers from that area. (2) Post-salary weekend effect — 12 workers took unplanned leave. The Predict Console had flagged both risks on Friday.' },
        { role: 'user', text: 'Can we send alerts to workers for tomorrow?' },
        { role: 'bot', text: '✅ WhatsApp reminder sent to 214 workers in local languages (Hindi, Marathi, Bengali). Message includes shift time, site gate entry instructions, and today\'s safety briefing.' },
      ]
    }
  };

  const activeChat = chatExamples[activeTab];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        :root {
          --gold: #deb749;
          --gold-light: #f5d980;
          --gold-dark: #b8922a;
          --gold-pale: #fdf8ec;
          --gold-muted: rgba(222,183,73,0.12);
          --ink: #1a1208;
          --ink-mid: #3d2e0f;
          --ink-soft: #7a6030;
          --white: #ffffff;
          --surface: #fefcf5;
          --border: rgba(222,183,73,0.25);
        }
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .chatbot-page { font-family: 'Plus Jakarta Sans', sans-serif; color: var(--ink); background: var(--surface); overflow-x: hidden; }
        
        /* ─── HERO ─── */
        .cb-hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 140px 24px 80px; position: relative; background: var(--ink); overflow: hidden; }
        .cb-hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(222,183,73,0.18) 0%, transparent 70%); pointer-events: none; }
        .cb-hero::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
        
        .hero-pill { display: inline-flex; align-items: center; gap: 8px; padding: 8px 20px; background: rgba(222,183,73,0.15); border: 1px solid rgba(222,183,73,0.3); border-radius: 100px; color: var(--gold-light); font-size: 0.8rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 32px; }
        .hero-pill span { width: 6px; height: 6px; background: var(--gold); border-radius: 50%; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        
        .cb-hero h1 { font-family: 'Fraunces', serif; font-size: clamp(3.2rem, 7vw, 6rem); font-weight: 900; line-height: 1.05; color: var(--white); margin-bottom: 28px; letter-spacing: -1px; }
        .cb-hero h1 em { font-style: italic; color: var(--gold); }
        .cb-hero p { font-size: clamp(1rem, 2vw, 1.25rem); color: rgba(255,255,255,0.65); max-width: 680px; margin: 0 auto 48px; line-height: 1.75; }
        
        .hero-ctas { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
        .btn-gold { display: inline-flex; align-items: center; gap: 8px; padding: 16px 36px; background: var(--gold); color: var(--ink); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 1rem; border-radius: 10px; text-decoration: none; transition: all 0.25s; border: none; cursor: pointer; }
        .btn-gold:hover { background: var(--gold-light); transform: translateY(-2px); box-shadow: 0 12px 32px rgba(222,183,73,0.35); }
        .btn-outline { display: inline-flex; align-items: center; gap: 8px; padding: 16px 36px; background: transparent; color: rgba(255,255,255,0.8); font-weight: 700; font-size: 1rem; border-radius: 10px; text-decoration: none; border: 1px solid rgba(255,255,255,0.2); transition: all 0.25s; }
        .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
        
        /* Hero stats row */
        .hero-stats { display: flex; gap: 48px; justify-content: center; flex-wrap: wrap; margin-top: 72px; padding-top: 48px; border-top: 1px solid rgba(255,255,255,0.08); }
        .hstat { text-align: center; }
        .hstat-num { font-family: 'Fraunces', serif; font-size: 2.8rem; font-weight: 900; color: var(--gold); line-height: 1; }
        .hstat-label { font-size: 0.85rem; color: rgba(255,255,255,0.5); margin-top: 6px; text-transform: uppercase; letter-spacing: 0.5px; }

        /* ─── SECTIONS ─── */
        .section { padding: 120px 24px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .container-sm { max-width: 900px; margin: 0 auto; }
        
        .section-eyebrow { display: inline-block; padding: 6px 16px; background: var(--gold-muted); border: 1px solid var(--border); border-radius: 100px; color: var(--gold-dark); font-size: 0.78rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 20px; }
        .section-title { font-family: 'Fraunces', serif; font-size: clamp(2.2rem, 4.5vw, 3.5rem); font-weight: 900; color: var(--ink); line-height: 1.12; margin-bottom: 20px; }
        .section-title em { font-style: italic; color: var(--gold-dark); }
        .section-body { font-size: 1.1rem; color: var(--ink-soft); line-height: 1.8; max-width: 620px; }
        
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        @media(max-width:900px) { .two-col { grid-template-columns: 1fr; gap: 48px; } }

        /* ─── CHAT DEMO ─── */
        .chat-demo-section { background: var(--gold-pale); }
        .chat-tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
        .chat-tab { padding: 10px 22px; border-radius: 8px; border: 1px solid var(--border); background: var(--white); color: var(--ink-soft); font-weight: 600; font-size: 0.88rem; cursor: pointer; transition: all 0.2s; }
        .chat-tab.active { background: var(--gold); border-color: var(--gold); color: var(--ink); }
        
        .chat-window { background: var(--white); border-radius: 20px; border: 1px solid var(--border); box-shadow: 0 24px 64px rgba(0,0,0,0.07); overflow: hidden; }
        .chat-header { background: var(--ink); padding: 20px 28px; display: flex; align-items: center; gap: 14px; }
        .chat-avatar { width: 44px; height: 44px; background: var(--gold); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: 900; color: var(--ink); font-family: 'Fraunces', serif; }
        .chat-header-info h4 { color: var(--white); font-weight: 700; font-size: 1rem; }
        .chat-header-info p { color: rgba(255,255,255,0.5); font-size: 0.8rem; }
        .online-dot { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; margin-left: auto; box-shadow: 0 0 8px rgba(34,197,94,0.6); }
        
        .chat-body { padding: 28px; display: flex; flex-direction: column; gap: 20px; min-height: 320px; }
        .msg { max-width: 75%; }
        .msg-user { align-self: flex-end; }
        .msg-bot { align-self: flex-start; }
        .msg-bubble { padding: 14px 18px; border-radius: 16px; font-size: 0.95rem; line-height: 1.6; }
        .msg-user .msg-bubble { background: var(--ink); color: var(--white); border-bottom-right-radius: 4px; }
        .msg-bot .msg-bubble { background: var(--gold-pale); border: 1px solid var(--border); color: var(--ink); border-bottom-left-radius: 4px; }
        
        /* ─── CAPABILITIES GRID ─── */
        .cap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 64px; }
        @media(max-width:900px) { .cap-grid { grid-template-columns: 1fr 1fr; } }
        @media(max-width:600px) { .cap-grid { grid-template-columns: 1fr; } }
        
        .cap-card { background: var(--white); border: 1px solid var(--border); border-radius: 20px; padding: 36px 28px; transition: all 0.3s; position: relative; overflow: hidden; }
        .cap-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--gold-dark), var(--gold-light)); transform: scaleX(0); transform-origin: left; transition: transform 0.3s; }
        .cap-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.07); border-color: var(--gold); }
        .cap-card:hover::before { transform: scaleX(1); }
        .cap-icon { font-size: 2.4rem; margin-bottom: 20px; }
        .cap-card h3 { font-family: 'Fraunces', serif; font-size: 1.4rem; font-weight: 700; color: var(--ink); margin-bottom: 12px; }
        .cap-card p { color: var(--ink-soft); font-size: 0.95rem; line-height: 1.7; }
        
        /* ─── LANGUAGE SECTION ─── */
        .lang-section { background: var(--ink); }
        .lang-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 56px; }
        @media(max-width:800px) { .lang-grid { grid-template-columns: repeat(2, 1fr); } }
        .lang-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 28px; text-align: center; transition: all 0.3s; }
        .lang-card:hover { background: rgba(222,183,73,0.12); border-color: rgba(222,183,73,0.4); }
        .lang-card h3 { font-family: 'Fraunces', serif; font-size: 1.8rem; color: var(--gold); margin-bottom: 6px; }
        .lang-card p { color: rgba(255,255,255,0.5); font-size: 0.85rem; }
        
        /* ─── INTEGRATION ─── */
        .integration-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 20px; margin-top: 56px; }
        .int-chip { background: var(--white); border: 1px solid var(--border); border-radius: 14px; padding: 24px 20px; text-align: center; font-weight: 700; color: var(--ink-mid); font-size: 0.95rem; transition: all 0.2s; }
        .int-chip:hover { border-color: var(--gold); background: var(--gold-pale); }
        
        /* ─── USE CASES ─── */
        .usecase-list { display: flex; flex-direction: column; gap: 24px; margin-top: 48px; }
        .usecase-item { display: flex; gap: 24px; align-items: flex-start; padding: 28px; background: var(--white); border: 1px solid var(--border); border-radius: 16px; transition: all 0.2s; }
        .usecase-item:hover { border-color: var(--gold); box-shadow: 0 8px 24px rgba(0,0,0,0.05); }
        .usecase-num { flex-shrink: 0; width: 44px; height: 44px; background: var(--gold); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.1rem; color: var(--ink); }
        .usecase-item h4 { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 1.1rem; color: var(--ink); margin-bottom: 6px; }
        .usecase-item p { color: var(--ink-soft); font-size: 0.95rem; line-height: 1.65; }
        
        /* ─── CTA ─── */
        .cta-section { background: linear-gradient(135deg, var(--ink) 0%, #2d1f05 100%); text-align: center; position: relative; overflow: hidden; }
        .cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 70% 60% at 50% 100%, rgba(222,183,73,0.15) 0%, transparent 70%); }
        .cta-section h2 { font-family: 'Fraunces', serif; font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 900; color: var(--white); margin-bottom: 20px; position: relative; z-index: 1; }
        .cta-section h2 em { color: var(--gold); font-style: italic; }
        .cta-section p { font-size: 1.15rem; color: rgba(255,255,255,0.6); max-width: 600px; margin: 0 auto 44px; position: relative; z-index: 1; line-height: 1.7; }

        /* ─── FEATURE HIGHLIGHT ─── */
        .feature-highlight { background: var(--gold-pale); }
        .highlight-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 64px; }
        @media(max-width:800px) { .highlight-grid { grid-template-columns: 1fr; } }
        .hl-box { background: var(--white); border-radius: 24px; padding: 48px; border: 1px solid var(--border); }
        .hl-box.dark { background: var(--ink); border-color: transparent; }
        .hl-box h3 { font-family: 'Fraunces', serif; font-size: 1.8rem; font-weight: 700; color: var(--ink); margin-bottom: 16px; }
        .hl-box.dark h3 { color: var(--gold); }
        .hl-box p { color: var(--ink-soft); line-height: 1.75; font-size: 1rem; }
        .hl-box.dark p { color: rgba(255,255,255,0.6); }
        .hl-metric { margin-top: 28px; padding-top: 28px; border-top: 1px solid var(--border); }
        .hl-metric strong { font-family: 'Fraunces', serif; font-size: 3rem; font-weight: 900; color: var(--gold-dark); display: block; line-height: 1; }
        .hl-metric span { font-size: 0.85rem; color: var(--ink-soft); margin-top: 4px; display: block; }
        .hl-box.dark .hl-metric { border-color: rgba(255,255,255,0.08); }
        .hl-box.dark .hl-metric strong { color: var(--gold); }
        .hl-box.dark .hl-metric span { color: rgba(255,255,255,0.4); }
      `}</style>

      <div className="chatbot-page">

        {/* ─── HERO ─── */}
        <section className="cb-hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <div className="hero-pill"><span></span>AI-Powered Command Center</div>
            <h1>Your Site. Your Data.<br /><em>Your AI Analyst.</em></h1>
            <p>
              Haajri's conversational AI understands construction, manufacturing, and labor management. Ask it anything about your workforce in plain language—Hindi, English, or 9 regional languages—and get instant, actionable intelligence.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn-gold">Start Free Trial →</Link>
              <Link to="/contact" className="btn-outline">Watch Live Demo</Link>
            </div>
            <div className="hero-stats">
              <div className="hstat"><div className="hstat-num">11</div><div className="hstat-label">Languages Supported</div></div>
              <div className="hstat"><div className="hstat-num">2.3s</div><div className="hstat-label">Avg Response Time</div></div>
              <div className="hstat"><div className="hstat-num">98.4%</div><div className="hstat-label">Query Accuracy</div></div>
              <div className="hstat"><div className="hstat-num">24/7</div><div className="hstat-label">Always On</div></div>
            </div>
          </div>
        </section>

        {/* ─── WHAT IT DOES ─── */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="section-eyebrow">The Problem</span>
                <h2 className="section-title">Project Managers Are <em>Drowning</em> in Data</h2>
                <p className="section-body">
                  A typical infrastructure project manager juggles attendance records from 5+ sites, wage disbursement statuses, contractor compliance flags, and real-time safety incidents—all in fragmented spreadsheets, WhatsApp messages, and disconnected ERPs. Critical decisions get delayed by hours because no one can find the right number fast enough.
                </p>
                <p className="section-body" style={{ marginTop: '20px' }}>
                  Haajri's AI Chatbot is the single unified intelligence layer that sits across all your data. It speaks your language—literally—so you spend less time querying databases and more time leading projects.
                </p>
                <div style={{ marginTop: '36px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <Link to="/contact" className="btn-gold">See it in Action</Link>
                </div>
              </div>
              <div>
                <div style={{ background: 'var(--gold-pale)', borderRadius: '24px', padding: '40px', border: '1px solid var(--border)' }}>
                  {[
                    { icon: '⚡', title: 'Instant Payroll Insights', desc: 'Query total wages paid, pending disbursements, contractor-wise breakdowns—in seconds, not hours.' },
                    { icon: '🔔', title: 'Proactive Alerts', desc: 'The bot flags compliance deadlines, low attendance days, and wage anomalies before they become problems.' },
                    { icon: '📊', title: 'Automated Reports', desc: 'Say "Send Monday attendance report to my email" — it generates, formats, and dispatches instantly.' },
                    { icon: '🌐', title: 'Multilingual Fluency', desc: 'Responds in Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, and 5 more regional languages.' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', marginBottom: i < 3 ? '28px' : 0, paddingBottom: i < 3 ? '28px' : 0, borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                      <div style={{ fontSize: '1.6rem', flexShrink: 0 }}>{item.icon}</div>
                      <div>
                        <h4 style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '6px', fontSize: '1.05rem' }}>{item.title}</h4>
                        <p style={{ color: 'var(--ink-soft)', fontSize: '0.93rem', lineHeight: 1.65 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── LIVE CHAT DEMO ─── */}
        <section className="section chat-demo-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <span className="section-eyebrow">Live Demo</span>
              <h2 className="section-title">See Real Conversations in Action</h2>
              <p className="section-body" style={{ margin: '0 auto' }}>Switch between use-cases to see how Haajri AI handles the queries you deal with every day.</p>
            </div>
            <div className="chat-tabs">
              {Object.entries(chatExamples).map(([key, val]) => (
                <button key={key} className={`chat-tab${activeTab === key ? ' active' : ''}`} onClick={() => setActiveTab(key)}>{val.label}</button>
              ))}
            </div>
            <div className="chat-window">
              <div className="chat-header">
                <div className="chat-avatar">H</div>
                <div className="chat-header-info">
                  <h4>Haajri AI Assistant</h4>
                  <p>Powered by your live site data</p>
                </div>
                <div className="online-dot"></div>
              </div>
              <div className="chat-body">
                {activeChat.messages.map((msg, i) => (
                  <div key={i} className={`msg msg-${msg.role}`}>
                    <div className="msg-bubble">{msg.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── CAPABILITIES ─── */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 0' }}>
              <span className="section-eyebrow">Core Capabilities</span>
              <h2 className="section-title">One Assistant. <em>Every Function.</em></h2>
              <p className="section-body" style={{ margin: '0 auto' }}>From HR compliance to on-site safety, Haajri AI knows the full depth of your workforce operations.</p>
            </div>
            <div className="cap-grid">
              {[
                { icon: '💰', title: 'Payroll Intelligence', desc: 'Query exact wage figures, PF deductions, contractor payouts, and pending disbursements with natural language. Integrates with 40+ payroll systems.' },
                { icon: '📋', title: 'Compliance Monitoring', desc: 'Tracks PF, ESI, BOCW, and Labour Welfare Fund deadlines across all registered sites. Sends reminders 7 days and 1 day before cutoffs.' },
                { icon: '🏗️', title: 'Site-Level Analytics', desc: 'Compare productivity, overtime, and absenteeism across multiple sites on a single query. Drill down to individual contractor teams.' },
                { icon: '📱', title: 'Worker Communication', desc: 'Broadcast shift schedules, safety advisories, and wage updates to thousands of workers via WhatsApp in their native language—from a single command.' },
                { icon: '⚠️', title: 'Anomaly Detection', desc: 'AI flags statistical outliers—sudden drops in attendance, duplicate Aadhar entries, wage discrepancies—and routes them to the correct supervisor.' },
                { icon: '📈', title: 'Executive Dashboards', desc: 'Ask for monthly summaries, project cost analyses, or year-over-year workforce trends. Receives a formatted PDF report in your inbox within 30 seconds.' },
                { icon: '🔗', title: 'ERP Data Bridge', desc: 'Pulls live data from SAP, Oracle, Procore, and internal ERPs to answer cross-system questions without switching applications.' },
                { icon: '🛡️', title: 'Safety Incident Log', desc: 'Workers can report near-misses or incidents by voice message in Hindi. AI transcribes, categorizes, and escalates to the safety officer immediately.' },
                { icon: '🔮', title: 'Forecast Queries', desc: 'Ask "Will we hit our Q3 headcount target?" The AI cross-references Predict Console forecasts with current onboarding velocity to answer accurately.' },
              ].map((cap, i) => (
                <div key={i} className="cap-card">
                  <div className="cap-icon">{cap.icon}</div>
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── LANGUAGE SUPPORT ─── */}
        <section className="section lang-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="section-eyebrow" style={{ background: 'rgba(222,183,73,0.15)', borderColor: 'rgba(222,183,73,0.3)', color: 'var(--gold-light)' }}>Multilingual AI</span>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>Talks to Every Worker. <em>In Their Words.</em></h2>
              <p className="section-body" style={{ color: 'rgba(255,255,255,0.55)', margin: '0 auto' }}>India's blue-collar workforce speaks many languages. Your AI workforce manager should too. Haajri understands and responds in 11 languages without any translation delay.</p>
            </div>
            <div className="lang-grid">
              {[
                { lang: 'हिंदी', name: 'Hindi', workers: '520M speakers' },
                { lang: 'मराठी', name: 'Marathi', workers: '83M speakers' },
                { lang: 'বাংলা', name: 'Bengali', workers: '97M speakers' },
                { lang: 'తెలుగు', name: 'Telugu', workers: '82M speakers' },
                { lang: 'தமிழ்', name: 'Tamil', workers: '77M speakers' },
                { lang: 'ಕನ್ನಡ', name: 'Kannada', workers: '44M speakers' },
                { lang: 'ગુજ.', name: 'Gujarati', workers: '56M speakers' },
                { lang: 'EN', name: 'English', workers: 'Management layer' },
              ].map((l, i) => (
                <div key={i} className="lang-card">
                  <h3>{l.lang}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{l.name}</p>
                  <p>{l.workers}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── USE CASES ─── */}
        <section className="section" style={{ background: 'var(--gold-pale)' }}>
          <div className="container">
            <div className="two-col">
              <div>
                <span className="section-eyebrow">Who Uses It</span>
                <h2 className="section-title">Built for Every <em>Role</em> on Your Org Chart</h2>
                <p className="section-body">Different stakeholders need different answers. The Haajri AI adapts its depth and format based on who is asking—C-suite gets summaries, project managers get breakdowns, HR gets compliance details.</p>
              </div>
              <div className="usecase-list">
                {[
                  { role: 'Project Director', use: 'Ask for cross-site labor cost summaries, budget burn rates, and monthly productivity indexes from a single dashboard.' },
                  { role: 'HR Compliance Officer', use: 'Query PF enrollment statuses, BOCW registration deadlines, and ESI anomalies. Get auto-drafted compliance filings.' },
                  { role: 'Site Engineer', use: 'Check today\'s attendance, send worker notifications, and log safety incidents via voice note—all on a cheap Android phone.' },
                  { role: 'Finance Controller', use: 'Reconcile contractor invoices against biometric shift data. Flag discrepancies before payments are processed.' },
                  { role: 'Operations Head', use: 'Compare contractor reliability scores, overtime costs, and absenteeism rates across all active sites in one query.' },
                ].map((item, i) => (
                  <div key={i} className="usecase-item">
                    <div className="usecase-num">{i + 1}</div>
                    <div>
                      <h4>{item.role}</h4>
                      <p>{item.use}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── INTEGRATIONS ─── */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="section-eyebrow">Native Integrations</span>
              <h2 className="section-title">Works With What <em>You Already Have</em></h2>
              <p className="section-body" style={{ margin: '0 auto' }}>Haajri AI doesn't ask you to rip and replace. It plugs directly into your existing stack via REST APIs and bi-directional webhooks, enriching every system with live field intelligence.</p>
            </div>
            <div className="integration-grid">
              {['SAP S/4HANA', 'Oracle HCM', 'Procore', 'Tally Prime', 'Zoho People', 'GreyTip', 'WhatsApp Business', 'Microsoft Teams', 'Google Workspace', 'Slack', 'Razorpay Payroll', 'Keka HR'].map((int, i) => (
                <div key={i} className="int-chip">{int}</div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── HIGHLIGHT BOXES ─── */}
        <section className="section feature-highlight">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <span className="section-eyebrow">Why It's Different</span>
              <h2 className="section-title">Not a Chatbot. An <em>Operational Intelligence Layer.</em></h2>
            </div>
            <div className="highlight-grid">
              {[
                { dark: false, title: 'Context-Aware Memory', body: 'Unlike generic AI assistants, Haajri AI is trained exclusively on construction, manufacturing, and labor management workflows. It understands terms like "WC Register," "Form II BOCW," "running bills," and "naka workers" without explanation.', metric: '340+', metricLabel: 'industry-specific data schemas' },
                { dark: true, title: 'Zero Hallucination Mode', body: 'Haajri AI only answers from your live, verified data. If it doesn\'t know, it says so. Unlike general-purpose LLMs, it never fabricates headcounts, wage figures, or compliance statuses.', metric: '0%', metricLabel: 'data fabrication rate (verified)' },
                { dark: false, title: 'Offline-First Architecture', body: 'Site engineers in cellular dead zones can still query attendance and send broadcast messages via SMS fallback. The AI syncs everything once connectivity is restored, with full audit trail preservation.', metric: '99.7%', metricLabel: 'uptime even in low-connectivity zones' },
                { dark: true, title: 'Role-Based Access Intelligence', body: 'A contractor cannot query another contractor\'s data. A site engineer cannot view payroll. Access is governed by your existing role hierarchy, so the AI always stays within its lane—automatically.', metric: '3-tier', metricLabel: 'enterprise role access model' },
              ].map((box, i) => (
                <div key={i} className={`hl-box${box.dark ? ' dark' : ''}`}>
                  <h3>{box.title}</h3>
                  <p>{box.body}</p>
                  <div className="hl-metric">
                    <strong>{box.metric}</strong>
                    <span>{box.metricLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="section cta-section">
          <div className="container-sm" style={{ textAlign: 'center' }}>
            <span className="section-eyebrow" style={{ background: 'rgba(222,183,73,0.15)', borderColor: 'rgba(222,183,73,0.3)', color: 'var(--gold-light)' }}>Get Started Today</span>
            <h2>Stop Managing Data. <em>Start Commanding It.</em></h2>
            <p>Join 320+ enterprise clients who use Haajri AI to run sharper, faster, and leaner workforce operations across India's most complex infrastructure projects.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/contact" className="btn-gold">Book a Demo →</Link>
              <Link to="/partner-program" className="btn-outline">View API Docs</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AIChatbotPage;