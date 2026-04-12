import React from 'react';
import '../../SharedIndustry.css';

export default function GovernmentTendersPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200" alt="Government Infrastructure" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Government & Smart City Contractors
                    </div>
                    <h1 className="ind-hero-title">
                        Win & Execute <br /><span>Bidding Tenders</span> safely
                    </h1>
                    <p className="ind-hero-desc">
                        Pass extreme government compliance audits perfectly. Generate immutable, biometric wage logs that prove you executed public infrastructure projects efficiently and legally.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Automate Compliance</button>
                        <button className="ind-btn-outline">View Tender ROI</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Auditing Trillions in Public Works</div>
                <div className="ind-logos">
                    <span className="logo-txt">NHAI</span>
                    <span className="logo-txt">NTPC</span>
                    <span className="logo-txt">SMART CITY MISSION</span>
                    <span className="logo-txt">IRCTC</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Winning massive government tenders means operating under horrific scrutiny. Labor inspectors demand proof of minimum wage compliance, ESI, and PF contributions. <strong>Failing these audits results in blacklisting from future state projects.</strong> Conventional paper diaries and Excel sheets are routinely rejected by government auditors as fraudulent. Haajri gives you the ultimate biometric shield.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Audit Clearance Rate</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Compliance</div>
                    <div className="ind-stat-lbl">Logs Generated Instanty</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Digital</div>
                    <div className="ind-stat-lbl">Aadhaar Verification</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Government Workflow</h4>
                        <h2 className="ind-heading">How Haajri Fortifies <span>Deployments</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Government IDs Linked</h3>
                            <p className="ind-step-desc">
                                During worker onboarding via the Haajri mobile app, mandatory Aadhaar card validation maps their identity strictly to state tax systems instantly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Geo-Blocked Shifts</h3>
                            <p className="ind-step-desc">
                                Whether building a dam or a rural highway, engineers enforce attendance strictly bounded by GPS coordinates dictated in the actual tender document.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Statutory Exports</h3>
                            <p className="ind-step-desc">
                                Generate perfectly formatted tabular reports at month-end containing PF logs, Overtime rates, and Tax deductions ready to be handed dynamically to an auditor.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Defending Public Funds</h4>
                        <h2 className="ind-heading">Absolute <span>Audit Survivability</span></h2>
                        <p className="ind-subtext">
                            Inspectors are actively looking for minimum wage violations and undocumented proxy labor. Prevent your firm from facing crippling fines or project bans by offering total transparent transparency.
                        </p>
                        <ul className="ind-list">
                            <li>Cryptographic timestamping ensures data could not be retroactively "doctored" in an excel grid.</li>
                            <li>Show exactly how much overtime was consumed to justify billings to state departments.</li>
                            <li>Maintains a secure 10-year digital archive in the cloud required by most infrastructure laws.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800" className="ind-vis-image" alt="Data Compliance" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Multi-Location Scaling</h4>
                        <h2 className="ind-heading">Track Linear <span>Highway Projects</span></h2>
                        <p className="ind-subtext">
                            Turnstiles are impossible on a project that involves laying 300km of state highway. The active working zone moves continuously.
                        </p>
                        <ul className="ind-list">
                            <li>Supervisors use mobile biometric "Kiosk Mode" to scan men next to the asphalt laying machine natively.</li>
                            <li>Dynamic Geofencing rules move with the project automatically.</li>
                            <li>Complete rugged offline mode. Data stores securely without 4G available in deep valleys.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1541888018155-22d735070243?q=80&w=800" className="ind-vis-image" alt="Highway construction" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Compliance Failure is Not an Option</h4>
                        <h2 className="ind-heading">Why <span>Government Bidders</span> Rely on Haajri</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Audit Vulnerabilities</th>
                                    <th>Standard Paper/Excel Logs</th>
                                    <th className="highlight-col">Haajri Defense Ledger</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Audit Integrity Check</td>
                                    <td className="bad">Often Rejected by State</td>
                                    <td className="good">100% Accepted (Biometric Proof)</td>
                                </tr>
                                <tr>
                                    <td>Minimum Wage Accuracy</td>
                                    <td className="bad">Manual estimation</td>
                                    <td className="good">Software enforcement block</td>
                                </tr>
                                <tr>
                                    <td>Aadhaar/Legal Verification</td>
                                    <td className="bad">Photocopies getting lost</td>
                                    <td className="good">Cloud-synced digital locker vault</td>
                                </tr>
                                <tr>
                                    <td>Record Retention</td>
                                    <td className="bad">Lost or damaged by water/fire</td>
                                    <td className="good">Secure 10-year cloud storage</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── MEGA FEATURE GRID ── */}
            <section className="ind-section alt">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Tender Toolkit</h4>
                        <h2 className="ind-heading">Total Infrastructural <span>Control</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">⚖️</div>
                            <h3 className="ind-card-title">Policy Formulation</h3>
                            <p className="ind-card-desc">Implement stringent statutory wage deductions, PT, and PF exactly as dictated by regional state labor compliance laws.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Blacklisting Sync</h3>
                            <p className="ind-card-desc">If an individual was flagged for theft on a previous government site, Face ID prevents them from being hired on your new site entirely.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Geo-Tagged Checkouts</h3>
                            <p className="ind-card-desc">Contractors must submit photos of completed excavation work to validate their men's attendance register for the day securely.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Hardware Ruggedness</h3>
                            <p className="ind-card-desc">Our physical kiosks are IP-65 rated, meaning thick mud, monsoon rain, and harsh sunlight will not stop operations.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Central Hierarchy</h3>
                            <p className="ind-card-desc">Give Read-Only dashboard links directly to the state nodal officers so they can verify presence without calling you daily.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Wage Transparent Payouts</h3>
                            <p className="ind-card-desc">Generate bulk bank transfer files guaranteeing every worker is paid digitally, cementing your firm's spotless legal record.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Truth Console</h4>
                        <h2 className="ind-heading">The Director's <span>Dashboard</span></h2>
                        <p className="ind-subtext">Stop reading WhatsApp updates. View a live heat-map of labor deployment across your state-wide projects instantly.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Tender ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Compliance Ledger</div>
                                    <div className="ind-dash-menu-item">Labor Demographics</div>
                                    <div className="ind-dash-menu-item">State Audits</div>
                                    <div className="ind-dash-menu-item">Sub-vendors</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Tender ID: NHAI-3049B</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Men</h4><p>2,300</p></div>
                                        <div className="ind-d-stat"><h4>Aadhar Verified</h4><p>2,298</p></div>
                                        <div className="ind-d-stat warning"><h4>PF Overdue</h4><p>0 Errors</p></div>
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
                            "Execution speed is everything in Smart City contracts. But compliance is the invisible killer. Haajri automated our complete worker payroll logic ensuring that when the labor inspectors came knocking, we handed them flawlessly generated biometric digital registers. Pure peace of mind."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Sanjay Tiwari</h4>
                            <p>VP Operations, NavBharat Infrastructure Bidders</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECURITY & INTEGRATION ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Enterprise Tech Stack</h4>
                        <h2 className="ind-heading">Military-Grade <span>Defenses</span></h2>
                        <p className="ind-subtext">
                            We know state projects involve sensitive infrastructural details. Data sovereignty and encryption are natively built into Haajri's backbone.
                        </p>
                        <ul className="ind-list">
                            <li>100% India-Based Server clusters satisfying government data sovereignty rules perfectly.</li>
                            <li>End-to-End Encryption for all biometric tracking vectors.</li>
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture protecting you relentlessly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800" className="ind-vis-image" alt="Data Compliance Shields" />
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Contractor Level Queries</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we hook this right into SAP or Procore?</div>
                            <div className="ind-faq-a">Absolutely. Haajri possesses native RESTful API webhooks that seamlessly fire structured headcount data straight into your central legacy ERP.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Is the Face ID capability fast enough for 2000 workers arriving at 8:00 AM?</div>
                            <div className="ind-faq-a">Yes. Our optimized local AI engine verifies a face in under 50 milliseconds. A single supervisor phone can process 60-80 workers per minute easily. Our physical Kiosks operate even faster with active flap barriers.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the state auditor remotely login to view the data?</div>
                            <div className="ind-faq-a">Yes, you can generate 'Restricted View' observer accounts specifically tailored for government auditors to examine compliance data without being able to edit internal financial mechanisms.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Bulletproof Your Statutory Bidding</h2>
                    <p className="ind-cta-desc">Protect your firm from compliance blacklisting. Setup takes less than 24 hours.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Technical Review</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
