import { useState } from "react";
import './FaceVerificationPage.css'

const IMGS = {
  heroBg:      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&q=80", // Tech network
  faceId:      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=900&q=80", // Biometric AI scan
  liveness:    "https://images.unsplash.com/photo-1633261775730-a931fae8cba5?w=900&q=80", // 3D/Tech scan
  workers:     "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80", // Team
  factory:     "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=80", // Factory worker
  fieldWorker: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=80", // Field engineer
  security:    "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&q=80", // Security/Tech
  mobile:      "https://images.unsplash.com/photo-1526685732159-b1419fef6379?w=800&q=80", // Smartphone check
  biometric:   "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80", // Cyber / Lock
  team:        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80", // Professionals
  datacenter:  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80", // Server room
  gps:         "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=70", // Map / GPS
  network:     "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=70", // Servers
  clock:       "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&q=70", // Shift clock
  construct:   "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=80", // Construction scene
};

const useCases = [
  {
    id: "attendance", label: "Employee Attendance",
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=80",
    title: "Foolproof Daily Attendance",
    desc: "Employees scan their face once — Haajri's AI confirms liveness, validates identity, and logs attendance in real time. No buddy punching, no proxy logins, no shared credentials.",
    points: ["Real-time face match against stored profile","GPS + face combined verification","Works on any Android or iOS device","Instant WhatsApp notification to manager"],
    workers: [
      { name:"Ramesh K.", dept:"Production Line A", status:"verified" },
      { name:"Priya M.", dept:"Quality Control", status:"verified" },
      { name:"Deepak S.", dept:"Warehouse", status:"pending" },
      { name:"Anita R.", dept:"HR Office", status:"verified" },
    ]
  },
  {
    id: "contractor", label: "Contract Workers",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=80",
    title: "On-Site Contractor Verification",
    desc: "Verify every contractor, daily-wage worker, and vendor before they enter your site. One-time enrollment, lifetime biometric record, fully auditable logs.",
    points: ["Aadhaar-linked enrollment support","Multi-site worker tracking","Entry/exit timestamping","Contractor agency dashboard"],
    workers: [
      { name:"Suresh B.", dept:"Electrical Contractor", status:"verified" },
      { name:"Kavita D.", dept:"Civil Works", status:"failed" },
      { name:"Mohan L.", dept:"Security", status:"verified" },
      { name:"Ritu P.", dept:"Cleaning Crew", status:"verified" },
    ]
  },
  {
    id: "remote", label: "Remote Workers",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&q=80",
    title: "Remote Check-in Verification",
    desc: "For field agents, delivery executives, and WFH employees — confirm presence without physical infrastructure. Anti-spoofing ensures no photos or videos can be used.",
    points: ["Works offline with sync on reconnect","Detects screen-replay attacks","Challenge-response liveness prompts","Tamper-evident audit trail"],
    workers: [
      { name:"Vikram N.", dept:"Field Sales - Mumbai", status:"verified" },
      { name:"Neha T.", dept:"WFH - Hyderabad", status:"verified" },
      { name:"Arun G.", dept:"Delivery - Chennai", status:"pending" },
      { name:"Sonia K.", dept:"Remote Support", status:"verified" },
    ]
  }
];

export default function FaceVerificationPage() {
  const [activeTab, setActiveTab] = useState("attendance");
  const ac = useCases.find(u => u.id === activeTab);

  return (
    <>
      <div className="fv">

        {/* ── HERO ── */}
        <section className="hero">
          <img className="h-bg-img" src={IMGS.heroBg} alt="" aria-hidden />
          <div className="h-grid" />
          <div className="h-glow" />
          <div className="h-content">
            <div>
              <div className="h-badge"><span className="bdot" /> AI-Powered Biometric Security</div>
              <h1 className="h-title">Verify Every Face.<em>Trust Every Punch.</em></h1>
              <p className="h-desc">Haajri's Face ID Verification uses military-grade liveness detection and a multi-layer anti-proxy system — so every attendance record is 100% authentic, 100% of the time.</p>
              <div className="h-ctas">
                <button className="btn-p">Start Free Trial</button>
                <button className="btn-o">Watch Demo →</button>
              </div>
            </div>
            <div className="h-visual">
              <div className="h-card">
                <img src={IMGS.faceId} alt="Face ID scanning interface" />
                <div className="h-card-ov" />
                <div className="h-scanline" />
                <div className="cr cr-tl" /><div className="cr cr-tr" />
                <div className="cr cr-bl" /><div className="cr cr-br" />
                <div className="hchip hc1"><span className="cd cd-g" /> Face Matched · 99.8% confidence</div>
                <div className="hchip hc2"><span className="cd cd-y" /> Liveness · Confirmed ✓</div>
                <div className="hchip hc3"><span className="cd cd-b" /> Location · On-site ✓</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <div className="stats">
          {[{n:"99.97%",l:"Face Match Accuracy"},{n:"<0.8s",l:"Verification Speed"},{n:"0%",l:"Proxy Attendance Rate"},{n:"3M+",l:"Punches Verified Daily"}].map(s=>(
            <div className="si" key={s.l}><div className="sn">{s.n}</div><div className="sl">{s.l}</div></div>
          ))}
        </div>

        {/* ── HOW IT WORKS ── */}
        <div className="sec-full">
          <div className="inn">
            <div className="ey">The Process</div>
            <h2 className="tt">From Selfie to <span>Signed-In</span> in Under a Second</h2>
            <p className="sub">Four intelligent layers work in sequence — invisible to the employee, impenetrable to fraudsters.</p>
            <div className="hiw-grid">
              {[
                {ico:"📸",t:"Capture Frame",d:"The Haajri app opens the front camera and captures a live video frame in real time — not a static photo upload.",n:"01"},
                {ico:"🧬",t:"Liveness Check",d:"AI models analyze micro-movements, depth maps, and texture patterns to confirm a real human is present — not a photo, video, or mask.",n:"02"},
                {ico:"🔍",t:"Biometric Match",d:"The live face is compared against the registered facial embedding with 128-point vector analysis. Match confidence must exceed the threshold.",n:"03"},
                {ico:"🛡️",t:"Proxy Validation",d:"GPS coordinates, device fingerprint, and network metadata are cross-checked simultaneously to rule out remote logins or location spoofing.",n:"04"},
              ].map(s=>(
                <div className="hiw-step" key={s.n}>
                  <div className="snum">{s.n}</div>
                  <div className="sico">{s.ico}</div>
                  <div className="stit">{s.t}</div>
                  <div className="sdesc">{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FULL IMAGE BANNER 1 ── */}
        <div className="ibwrap">
          <img className="ibimg" src={IMGS.factory} alt="Factory workers checking in with Haajri" />
          <div className="ibov">
            <div className="ibtxt">
              <h2>Built for <span style={{color:"var(--gold)"}}>Indian Worksites</span></h2>
              <p>From factories in Surat to construction sites in Kochi — Haajri works where your people work.</p>
            </div>
          </div>
        </div>

        {/* ── FEATURES ── */}
        <section className="sec">
          <div className="ey">Core Technology</div>
          <h2 className="tt">What Makes Haajri's Face ID <span>Different</span></h2>
          <p className="sub">Not just a camera check — a full biometric intelligence stack built for Indian labour environments.</p>
          <div className="fg">
            <div className="fc wide">
              <img className="fc-img" src={IMGS.biometric} alt="Neural biometric processing" style={{height:"190px"}} />
              <div className="fc-ico">🧠</div>
              <div className="fc-tt">On-Device Neural Processing</div>
              <div className="fc-ds">All face analysis runs directly on the employee's smartphone using an embedded TFLite model — meaning verification works even without internet, and raw biometric data never leaves the device. Only an encrypted match result is sent to Haajri servers. Full privacy compliance and sub-second performance even on budget Android phones (2GB RAM minimum).</div>
              <div className="fc-tags">
                <span className="fc-tag">On-Device AI</span><span className="fc-tag">TFLite Optimized</span>
                <span className="fc-tag">Offline Mode</span><span className="fc-tag">Privacy First</span><span className="fc-tag">No Data Upload</span>
              </div>
            </div>
            <div className="fc">
              <img className="fc-img" src={IMGS.liveness} alt="3D depth liveness" />
              <div className="fc-ico">🎭</div>
              <div className="fc-tt">3D Depth Liveness</div>
              <div className="fc-ds">Passive depth estimation reconstructs a 3D facial map from a single 2D frame. Flat photos and printed masks are instantly rejected — even high-res ones.</div>
              <div className="fc-tags"><span className="fc-tag">Depth Sensing</span><span className="fc-tag">3D Mapping</span></div>
            </div>
            <div className="fc">
              <img className="fc-img" src={IMGS.mobile} alt="Mobile face scan" />
              <div className="fc-ico">📱</div>
              <div className="fc-tt">Any Smartphone, Any Shift</div>
              <div className="fc-ds">Optimised for budget Android devices (2GB RAM+). Works at dawn, under harsh tube-lights, in monsoon haze, and on dusty shop floors. No special hardware ever.</div>
              <div className="fc-tags"><span className="fc-tag">Budget Devices</span><span className="fc-tag">Low Light</span></div>
            </div>
            <div className="fc">
              <div className="fc-ico">🔢</div>
              <div className="fc-tt">128-Point Facial Embedding</div>
              <div className="fc-ds">Faces are encoded as high-dimensional vectors across 128 unique facial landmarks. Even identical twins register as distinct biometric identities with a confidence delta above 12%.</div>
              <div className="fc-tags"><span className="fc-tag">Deep Vectors</span><span className="fc-tag">Twin-Safe</span></div>
            </div>
            <div className="fc">
              <div className="fc-ico">💓</div>
              <div className="fc-tt">Passive rPPG Pulse Check</div>
              <div className="fc-ds">Remote photoplethysmography detects subtle colour changes in facial skin caused by blood flow — frame by frame. An absent or irregular pulse score triggers instant rejection.</div>
              <div className="fc-tags"><span className="fc-tag">Passive Liveness</span><span className="fc-tag">rPPG Pulse</span></div>
            </div>
            <div className="fc">
              <div className="fc-ico">⚡</div>
              <div className="fc-tt">Sub-800ms Full Pipeline</div>
              <div className="fc-ds">Capture → Liveness → Match → Proxy → Log — all under 800ms. Built for high-throughput shift starts with hundreds of workers checking in simultaneously.</div>
              <div className="fc-tags"><span className="fc-tag">&lt;800ms</span><span className="fc-tag">High Throughput</span></div>
            </div>
          </div>
        </section>

        {/* ── LIVENESS SECTION ── */}
        <div className="sec-dark">
          <div className="inn">
            <div className="ey ey-l">Anti-Spoofing Engine</div>
            <h2 className="tt tt-l">Liveness Detection That <span>Can't Be Fooled</span></h2>
            <p className="sub sub-l">We've seen every trick — printed photos, phone screen replays, silicone masks, deepfake videos. Haajri's 7-layer liveness stack blocks them all.</p>
            <div className="lv-layout">
              <div className="lv-imgwrap">
                <img src={IMGS.liveness} alt="AI liveness detection in action" />
                <div className="lv-imgov" />
                <div className="lv-sl" />
                <div className="lvc lvc-tl" /><div className="lvc lvc-tr" />
                <div className="lvc lvc-bl" /><div className="lvc lvc-br" />
                <div className="lv-badge"><span className="lv-bdot" /> Live Human Detected</div>
              </div>
              <div className="lv-checks">
                {[
                  {ico:"📷",t:"Photo Attack Detection",d:"Printed photos and phone screen displays rejected via moiré pattern analysis and flat-surface depth detection."},
                  {ico:"🎥",t:"Video Replay Blocking",d:"Pre-recorded face videos caught by screen flicker detection (60Hz patterns) and temporal inconsistency analysis."},
                  {ico:"🎭",t:"Mask & 3D Model Rejection",d:"Silicone masks and 3D-printed faces fail texture sub-spectrum analysis — biological skin patterns cannot be replicated."},
                  {ico:"🤖",t:"Deepfake & AI Face Defense",d:"GAN-generated faces detected via frequency artifacts in the DCT domain that all synthetic media leaves behind."},
                  {ico:"💓",t:"Remote Photoplethysmography",d:"Subtle colour changes caused by blood flow analysed frame-by-frame. No pulse signal = rejected instantly."},
                  {ico:"👁️",t:"Involuntary Micro-Movement",d:"Spontaneous saccades, micro-blinks, and breathing-induced head motion validated passively — zero user prompts."},
                  {ico:"🌡️",t:"Challenge-Response (Optional)",d:"For high-security sites, randomised challenges (look left, blink, smile) can be enabled as an extra gate."},
                ].map(c=>(
                  <div className="lv-check" key={c.t}>
                    <div className="lv-cico">{c.ico}</div>
                    <div className="lv-ct"><h4>{c.t}</h4><p>{c.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── SPLIT: Infrastructure ── */}
        <div className="split">
          <div className="split-img">
            <img src={IMGS.datacenter} alt="Secure Indian data center" />
            <div className="split-imgov" />
          </div>
          <div className="split-con">
            <div className="ey">Infrastructure</div>
            <h2 className="tt" style={{fontSize:"34px"}}>Your Data Never Leaves <span>Indian Servers</span></h2>
            <p className="sub" style={{fontSize:"15px"}}>All biometric templates stored in AES-256 encrypted vaults on AWS Mumbai and Azure India Central. No data ever transmitted outside India.</p>
            <ul className="chk-list">
              {["AWS Mumbai + Azure India Central","AES-256 at rest, TLS 1.3 in transit","Hardware Security Module (HSM) key management","99.99% uptime SLA with auto-failover"].map(p=>(
                <li className="chk-item" key={p} style={{color:"var(--ink-soft)"}}>
                  <span className="chk-dot chk-dot-dk">✓</span>{p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── ANTI-PROXY ── */}
        <section className="sec">
          <div className="ey">Anti-Proxy System</div>
          <h2 className="tt">Six Layers to Stop <span>Proxy Attendance</span></h2>
          <p className="sub">Face match alone isn't enough. Haajri cross-validates six independent data points before logging any attendance event.</p>
          <div className="pg">
            {[
              {img:IMGS.gps, ico:"📍", t:"GPS Geofencing", d:"Every punch validated against a configurable site boundary. Check-ins outside the geofence rejected — even if the face matches perfectly.", pts:["Configurable radius per location","Multi-site worker support","Real-time map dashboard"]},
              {img:IMGS.mobile, ico:"📱", t:"Device Fingerprinting", d:"Each employee bound to their enrolled device via unique hardware fingerprint. Logins from unrecognised devices automatically blocked.", pts:["IMEI + hardware hash binding","Max 2 enrolled devices per user","Remote device revocation"]},
              {img:IMGS.network, ico:"🌐", t:"Network Metadata Analysis", d:"VPN usage, Tor exit nodes, and unusual IP geolocation flagged in real time. Haajri detects location-spoof attempts via network-level tricks.", pts:["VPN and proxy detection","IP geolocation cross-check","Carrier network validation"]},
              {img:IMGS.clock, ico:"⏰", t:"Temporal Consistency", d:"Haajri tracks physical plausibility of check-in patterns. If an employee punches in Mumbai then Chennai 20 minutes later — flagged automatically.", pts:["Travel-time impossibility detection","Shift scheduling cross-reference","Historical pattern baseline"]},
            ].map(c=>(
              <div className="pc" key={c.t}>
                <img className="pc-img" src={c.img} alt={c.t} />
                <div className="pc-body">
                  <div className="pc-ico">{c.ico}</div>
                  <div className="pc-tt">{c.t}</div>
                  <div className="pc-ds">{c.d}</div>
                  <ul className="pc-list">{c.pts.map(p=><li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            ))}
            <div className="pc pw">
              <div className="pw-img"><img src={IMGS.security} alt="Security scoring" /></div>
              <div className="pw-con">
                <div className="pc-ico">🧩</div>
                <div className="pc-tt">Composite Risk Scoring</div>
                <div className="pc-ds">All six signals fuse into a real-time risk score (0–100) per attendance event. Scores above threshold trigger automatic hold and manager alert with full evidence trail.</div>
                <ul className="pc-list" style={{marginBottom:0}}>
                  <li>Configurable risk thresholds per site</li>
                  <li>WhatsApp + email manager alerts</li>
                  <li>Full evidence log per flagged event</li>
                  <li>HR audit export (PDF / Excel)</li>
                </ul>
              </div>
              <div className="tm">
                <div className="tm-label-head">Live Threat Dashboard</div>
                {[{l:"Photo Attacks",p:3},{l:"Video Replay",p:2},{l:"GPS Spoofing",p:5},{l:"Device Swaps",p:4},{l:"Network Proxy",p:3},{l:"Overall Risk",p:1}].map(t=>(
                  <div className="tmr" key={t.l}>
                    <div className="tml"><span>{t.l}</span><span style={{color:"var(--gold)"}}>{t.p}%</span></div>
                    <div className="tmb"><div className="tmf" style={{width:`${t.p*9+4}%`}} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── USE CASES ── */}
        <div className="sec-full">
          <div className="inn">
            <div className="ey">Who Uses This</div>
            <h2 className="tt">Built for Every <span>Workforce Type</span></h2>
            <p className="sub">From manufacturing floors to remote field agents — Haajri's Face ID adapts to your workforce, not the other way around.</p>
            <div className="uc-tabs">
              {useCases.map(u=>(
                <button key={u.id} className={`uc-tab ${activeTab===u.id?"act":""}`} onClick={()=>setActiveTab(u.id)}>{u.label}</button>
              ))}
            </div>
            {ac && (
              <div className="uc-content">
                <div className="uc-info">
                  <img className="uc-img" src={ac.img} alt={ac.title} />
                  <h3>{ac.title}</h3>
                  <p>{ac.desc}</p>
                  <div className="uc-pts">
                    {ac.points.map(p=>(
                      <div className="uc-pt" key={p}><div className="uc-ptb">✓</div>{p}</div>
                    ))}
                  </div>
                </div>
                <div className="uc-vis">
                  <div className="uc-vis-hd">
                    <span style={{width:"8px",height:"8px",borderRadius:"50%",background:"#4ade80",display:"inline-block"}} />
                    Live Attendance Feed
                  </div>
                  <div className="uc-rows">
                    {ac.workers.map(w=>(
                      <div className="uc-row" key={w.name}>
                        <div className="uc-av">{w.name[0]}</div>
                        <div style={{flex:1}}>
                          <div className="uc-nm">{w.name}</div>
                          <div className="uc-dp">{w.dept}</div>
                        </div>
                        <span className={`uc-st ${w.status==="verified"?"sv":w.status==="pending"?"sp":"sf"}`}>
                          {w.status==="verified"?"✓ Verified":w.status==="pending"?"⏳ Pending":"✗ Flagged"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── SPLIT: Field workers ── */}
        <div className="split">
          <div className="split-con split-con-dk">
            <div className="ey ey-l">Field Deployment</div>
            <h2 className="tt tt-l" style={{fontSize:"34px"}}>Works Where <span>There's No Wi-Fi</span></h2>
            <p className="sub sub-l" style={{fontSize:"15px"}}>Our offline-first architecture caches verifications locally when connectivity is lost and syncs the moment the device reconnects. No punch is ever lost.</p>
            <ul className="chk-list">
              {["Offline queue with tamper-evident storage","Auto-sync on reconnect (Wi-Fi or mobile data)","Works on 2G — compressed payload under 8KB","Field agent GPS breadcrumb trail"].map(p=>(
                <li className="chk-item" key={p} style={{color:"rgba(255,255,255,0.7)"}}>
                  <span className="chk-dot chk-dot-lt">✓</span>{p}
                </li>
              ))}
            </ul>
          </div>
          <div className="split-img">
            <img src={IMGS.fieldWorker} alt="Field worker using mobile app" />
            <div className="split-imgov" />
          </div>
        </div>

        {/* ── COMPLIANCE ── */}
        <section className="sec">
          <div className="ey">Compliance & Certifications</div>
          <h2 className="tt">Meets Every <span>Indian Regulatory Standard</span></h2>
          <p className="sub">Built to comply with all applicable Indian and international data protection frameworks from day one.</p>
          <div className="cg">
            {[
              {ico:"🇮🇳", img:"https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=500&q=60", name:"DPDP Act 2023", desc:"Fully compliant with India's Digital Personal Data Protection Act. Biometric processing follows explicit consent and purpose limitation."},
              {ico:"🔏", img:IMGS.security, name:"Aadhaar Act Compliance", desc:"Does not store raw Aadhaar numbers. Optional enrollment uses only tokenized references through UIDAI-approved flows."},
              {ico:"🏭", img:IMGS.factory, name:"Factories Act Records", desc:"Attendance records meet format requirements under the Factories Act 1948 and state-specific labour law mandates."},
              {ico:"🔐", img:IMGS.datacenter, name:"ISO 27001 Aligned", desc:"Infrastructure and data handling policies aligned with ISO 27001 information security management standards."},
              {ico:"🌍", img:IMGS.network, name:"GDPR Compatible", desc:"For multinationals with Indian operations — data minimization, right to erasure, and DPA notification all supported."},
              {ico:"🔒", img:IMGS.biometric, name:"AES-256 Encryption", desc:"All biometric templates encrypted at rest with AES-256 and in transit with TLS 1.3. Keys managed via hardware security modules."},
            ].map(c=>(
              <div className="cc" key={c.name}>
                <img className="cc-img" src={c.img} alt={c.name} />
                <div className="cc-body">
                  <div className="cc-badge">{c.ico}</div>
                  <div className="cc-name">{c.name}</div>
                  <div className="cc-desc">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TRUST ── */}
        <div className="sec-dark">
          <div className="inn" style={{textAlign:"center"}}>
            <div className="ey ey-l">By the Numbers</div>
            <h2 className="tt tt-l">Trusted Across <span>Indian Industry</span></h2>
            <div className="tg">
              {[
                {img:IMGS.factory, ico:"🏭", v:"2,400+", l:"Enterprise Clients"},
                {img:IMGS.workers, ico:"👷", v:"18L+", l:"Workers Enrolled"},
                {img:IMGS.mobile, ico:"✅", v:"3Cr+", l:"Verified Punches"},
                {img:IMGS.security, ico:"🛡️", v:"0", l:"Successful Proxy Frauds"},
              ].map(t=>(
                <div className="tc" key={t.l}>
                  <img className="tc-img" src={t.img} alt={t.l} />
                  <div className="tc-body">
                    <div className="tc-ico">{t.ico}</div>
                    <div className="tc-val">{t.v}</div>
                    <div className="tc-lab">{t.l}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FULL IMAGE BANNER 2 ── */}
        <div className="ibwrap">
          <img className="ibimg" src={IMGS.team} alt="Team at work using Haajri" />
          <div className="ibov">
            <div className="ibtxt">
              <h2>Trusted by <span style={{color:"var(--gold)"}}>2,400+ Companies</span></h2>
              <p>Manufacturing · Construction · Logistics · Healthcare · Retail · Field Sales</p>
            </div>
          </div>
        </div>

        {/* ── TESTIMONIALS ── */}
        <section className="sec">
          <div className="ey">What Clients Say</div>
          <h2 className="tt">Real Results from <span>Real Companies</span></h2>
          <div className="testg">
            {[
              {img:IMGS.factory, q:"Before Haajri, we had 12–15% ghost attendance in our factory. After deployment, it dropped to zero in the first month. The ROI was immediate and measurable.", name:"Rajan Mehta", role:"Plant Head, Mehta Steel Works, Surat", init:"R"},
              {img:IMGS.fieldWorker, q:"Our field sales team used to share login credentials. Face ID with device fingerprinting completely eliminated that. Managers now have 100% reliable location data.", name:"Pooja Iyer", role:"HR Director, Swiftlink Logistics, Chennai", init:"P"},
              {img:IMGS.construct, q:"The liveness detection works even in bright sunlight on our construction site. We've tried other apps — none came close to Haajri's accuracy in real-world conditions.", name:"Suresh Nair", role:"Project Manager, Nair Infra, Kochi", init:"S"},
            ].map(t=>(
              <div className="testc" key={t.name}>
                <img className="testc-img" src={t.img} alt={t.role} />
                <div className="testc-body">
                  <div className="stars">{[...Array(5)].map((_,i)=><span key={i} className="star">★</span>)}</div>
                  <p className="tq">"{t.q}"</p>
                  <div className="ta">
                    <div className="tav">{t.init}</div>
                    <div><div className="tnm">{t.name}</div><div className="trl">{t.role}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="cta">
          <img className="cta-bgimg" src={IMGS.biometric} alt="" aria-hidden />
          <div className="cta-wrap">
            <div className="cta-in">
              <h2 className="cta-tt">Stop Proxy Attendance. Start Today.</h2>
              <p className="cta-sub">Set up Face ID Verification for your workforce in under 48 hours. No hardware required. Works on any smartphone. Proven across 2,400+ Indian businesses.</p>
              <div className="cta-btns">
                <button className="btn-dk">Book a Free Demo</button>
                <button className="btn-gdk">Talk to Sales →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
