import React from 'react';
import '../../SharedIndustry.css';

export default function SecurityAgenciesPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200" alt="Security Agencies" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Security Guard Agencies
                    </div>
                    <h1 className="ind-hero-title">
                        Stop Midnight <br /><span>Sleeping Scams</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Clients cancel security contracts when guards are found sleeping at 2 AM or abandon their post entirely. Force randomized nighttime selfie-audits to guarantee absolute vigilance.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Guarantee Vigilance</button>
                        <button className="ind-btn-outline">Watch Patrol Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Running Elite Protection Teams</div>
                <div className="ind-logos">
                    <span className="logo-txt">G4S SECURITY</span>
                    <span className="logo-txt">SIS INDIA</span>
                    <span className="logo-txt">TOPSGRUP</span>
                    <span className="logo-txt">PEREGRINE</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Security guards operate in hyper-isolation during 12-hour night shifts. Traditional patrolling involves tapping an RFID stick against a wall—a system that a sleeping guard can easily fake by handing the stick to a friend. <strong>Client trust is destroyed instantly if a theft occurs during an undocumented absence.</strong> Haajri replaces physical patrolling with random biometric liveness sweeps, proving undeniably that the exact certified guard was awake, alert, and exactly where they were deployed.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Patrol Path Tracking</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Ghost Proxy Guards</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Night Shift Alerts</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Tactical Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Guards</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Dynamic Rostering</h3>
                            <p className="ind-step-desc">
                                Allocate guards rapidly. Shift 'Guard A' from the ATM post to the Mall post via the backend. His mobile app updates his legal scanning zone instantly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Armed Verification</h3>
                            <p className="ind-step-desc">
                                When the guard checks in, the system verifies their face, checks the GPS against the ATM, and explicitly demands a photo showing their uniform is on.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Pulse Checks</h3>
                            <p className="ind-step-desc">
                                At 2:45 AM, the guard's phone buzzes. They have exactly 3 minutes to capture a geolocated selfie. Failure logs a heavy penalty and alerts headquarters immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">The Night Shift Killer</h4>
                        <h2 className="ind-heading">Randomized <span>Patrol Pings</span></h2>
                        <p className="ind-subtext">
                            Guards learn predictable patrol routes and sleep in between. Haajri's algorithm is entirely randomized, destroying predictable comfort zones.
                        </p>
                        <ul className="ind-list">
                            <li>App pushes a notification demanding a selfie at a completely random interval between 1 AM and 4 AM.</li>
                            <li>Face Liveness ensures they cannot just upload a pre-taken photograph from their gallery.</li>
                            <li>If the guard fails to respond, the backend automatically flags "Sleeping / Missing on post".</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1541872705-74f0c4cf1b15?q=80&w=800" className="ind-vis-image" alt="Security Guard Night" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Incident Documentation</h4>
                        <h2 className="ind-heading">Live <span>Event Logging</span></h2>
                        <p className="ind-subtext">
                            If a window is broken or trespassers are spotted at 3 AM, calling the supervisor delays action.
                        </p>
                        <ul className="ind-list">
                            <li>Guards use the app to instantly snap a photo of the incident, logging the exact GPS coordinate and unalterable timestamp into the cloud.</li>
                            <li>HQ receives an emergency push notification to coordinate police dispatch.</li>
                            <li>Provides an organized audit trail to protect your agency against client liability lawsuits.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1555845183-51829e2f9d6c?q=80&w=800" className="ind-vis-image" alt="Guard inspecting equipment" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Danger</h4>
                        <h2 className="ind-heading">Why <span>Agencies</span> Eliminate RFID Patrols</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Vulnerability</th>
                                    <th>Legacy RFID Tokens</th>
                                    <th className="highlight-col">Haajri Digital Biometric Patrol</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Sleeping Violations</td>
                                    <td className="bad">Guard taps marker then goes to sleep</td>
                                    <td className="good">Randomized Face Pings keep them awake</td>
                                </tr>
                                <tr>
                                    <td>Proxy Guard Swapping</td>
                                    <td className="bad">Guards share cards with untrained friends</td>
                                    <td className="good">Face ID locks precisely to trained individuals</td>
                                </tr>
                                <tr>
                                    <td>Uniform Compliance</td>
                                    <td className="bad">Ignored during graveyard shifts</td>
                                    <td className="good">AI or HR visual validation required</td>
                                </tr>
                                <tr>
                                    <td>Payroll Deductions</td>
                                    <td className="bad">Fought bitterly without proof</td>
                                    <td className="good">Empirical data ends all arguments</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── META FEATURE GRID ── */}
            <section className="ind-section alt">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Tactical Toolkit</h4>
                        <h2 className="ind-heading">Total Command over <span>Deployments</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💳</div>
                            <h3 className="ind-card-title">Complex Handover Logic</h3>
                            <p className="ind-card-desc">If Guard A leaves his post 2 hours before Guard B arrives, the dashboard flashes red indicating a critical "Unmanned Post" vulnerability.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Attrition Defense</h3>
                            <p className="ind-card-desc">Guards often vanish. Automatically spot individuals who miss Saturday shifts repetitively so you can line up a floater replacement preemptively.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Equipment Checkout</h3>
                            <p className="ind-card-desc">Hold laborers accountable for expensive walkies or weapons by making them photograph the tool return at end of shift.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Offline Synchronization</h3>
                            <p className="ind-card-desc">Patrolling an underground basement? The mobile device logs GPS and Photo data completely offline, uploading immediately upon regaining signal.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Panic Button</h3>
                            <p className="ind-card-desc">If a guard is overwhelmed, hitting the massive SOS button on the app instantly routes their live GPS to your central response team.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Dynamic Overtime</h3>
                            <p className="ind-card-desc">Double shift calculations? Haajri natively handles the complex math of calculating 1.5x pay if a guard pulls 16 hours straight.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Central Intelligence</h4>
                        <h2 className="ind-heading">The Director's <span>Dashboard</span></h2>
                        <p className="ind-subtext">View your entire deployed tactical force horizontally across hundreds of distinct clients.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Zone ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Multi-Client Deployment</div>
                                    <div className="ind-dash-menu-item">Missed Patrol Pings</div>
                                    <div className="ind-dash-menu-item">SOS Events Reports</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: Night Operations</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Deployments</h4><p>2,420 Men</p></div>
                                        <div className="ind-d-stat warning"><h4>Missed Pulse Checks</h4><p>14 Flags</p></div>
                                        <div className="ind-d-stat warning"><h4>Unmanned Posts</h4><p>2 Critical</p></div>
                                    </div>
                                    <div className="ind-dash-graph placeholder-glow"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIAL ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-testimonial-block">
                        <div className="ind-quote-icon">"</div>
                        <p className="ind-quote-text">
                            "Our biggest issue was guards taking a friend, giving them their uniform, and sleeping through the shift. By forcing 'Live Face Checkouts' explicitly bound to their specific device GPS, we eliminated the proxy problem entirely. Reconciling client hours went from a 12-day nightmare to an automated task. We wouldn't run our agency without Haajri."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Vishwa Patil</h4>
                            <p>Director, Vanguard Security Solutions</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECURITY & INTEGRATION ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Enterprise Tech Stack</h4>
                        <h2 className="ind-heading">Bank-Grade <span>Security</span></h2>
                        <p className="ind-subtext">
                            Protect your business data. Haajri utilizes cryptographic hashing for all biometric data, keeping your security agency secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data easily into formatted sheets ready to push directly into greyHR or Workday.</li>
                            <li>Data isolation guarantees competitors cannot scrape your active guard deployment numbers.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800" className="ind-vis-image" alt="Secure Data" />
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Agency FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we block a guard from punching out if their replacement hasn't arrived?</div>
                            <div className="ind-faq-a">Yes. You can enforce a 'Handover Rule' meaning Guard A's punch-out is physically blocked on the app until Guard B registers an overlap punch-in within the same geofence.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happens when someone deletes the app to fake GPS location?</div>
                            <div className="ind-faq-a">Haajri incorporates hardcore cyber-security SDKs. It binds strictly to the device IMEI, detects mock-GPS software instantly, and blocks rooting attempts. The data is immutable.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the client view our internal markup or profit margins?</div>
                            <div className="ind-faq-a">No! The client is given a 'Read-Only' portal showing ONLY that the guard is physically present. It completely strips out all your internal wage variables.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Tactical Ops</h2>
                    <p className="ind-cta-desc">Protect your SLA margin penalties today. Stop relying on guards covering up sleeping colleagues.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
