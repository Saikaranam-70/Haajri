import React from 'react';
import '../../SharedIndustry.css';

export default function FacilityManagementPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200" alt="Facility Management" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Facility Management Services
                    </div>
                    <h1 className="ind-hero-title">
                        Digitize Operations for <br /><span>Housekeeping & Maintenance</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Stop losing client contracts over absentee housekeeping staff and missing technicians. Manage the exact movement of 20,000 facility workers across 1,000 distinct properties flawlessly.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Optimize Manpower</button>
                        <button className="ind-btn-outline">View Facility Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Running Elite Facility Corridors</div>
                <div className="ind-logos">
                    <span className="logo-txt">ISS FACILITY</span>
                    <span className="logo-txt">JLL</span>
                    <span className="logo-txt">CBRE</span>
                    <span className="logo-txt">SODEXO</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Facility Management relies heavily on Service Level Agreements (SLAs). If your contract specifies 15 janitors on site, but only 12 show up, the client immediately imposes a massive penalty against your monthly invoice. <strong>Supervisors covering up absentees by marking paper registers is rampant.</strong> Haajri entirely digitizes attendance logic, alerting YOU to the deficit before the client even notices, allowing you to deploy replacements dynamically.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">SLA Compliance Tracking</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Proxy Absentee Coverups</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Mobile Roster Shifts</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The FMS Workflow</h4>
                        <h2 className="ind-heading">How Haajri Defends Your <span>SLAs</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Master Roster Generation</h3>
                            <p className="ind-step-desc">
                                HQ dynamically generates weekly rosters. Janitor A is assigned to 'Corporate Tower Y' for Monday, but 'Mall Z' for Tuesday.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Kiosk Validation</h3>
                            <p className="ind-step-desc">
                                The Janitor scans their face on the supervisor's tablet. The engine checks if the Face matches, if the GPS matches 'Mall Z', AND if they are rostered for today.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Escalations</h3>
                            <p className="ind-step-desc">
                                If by 8:30 AM, 'Mall Z' is short 3 janitors against the SLA, an automated SMS alerts your regional area manager to dispatch floaters immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Aesthetic Operations</h4>
                        <h2 className="ind-heading">Uniform & Grooming <span>Audits</span></h2>
                        <p className="ind-subtext">
                            In premium hospitals or 5-star malls, a janitor wearing an unironed or stained uniform violates the contract immediately.
                        </p>
                        <ul className="ind-list">
                            <li>Force a mandatory full-body photo upload randomly during shift hours.</li>
                            <li>Central HR visually audits the grooming standards of 1,000 workers visually across 50 properties from a single dashboard.</li>
                            <li>Maintains your premium brand reputation.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1584820927498-cafe2c161a05?q=80&w=800" className="ind-vis-image" alt="Grooming Audit" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE - HARDWARE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Floating Technicians</h4>
                        <h2 className="ind-heading">Plumbers, Electricians, <span>HVAC</span></h2>
                        <p className="ind-subtext">
                            Specialist technicians don't sit in one building. They tackle 5 different maintenance tickets across 5 different properties daily.
                        </p>
                        <ul className="ind-list">
                            <li>Mappers can punch "In" at Building A, and "Out" at Building B correctly formatting their transit time.</li>
                            <li>Attach geo-tagged photos of the "Repaired AC Unit" directly to their checkout punch for task verification.</li>
                            <li>Automatically calculates travel mileage reimbursements between active properties accurately.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1613824424368-8098ffb4eef1?q=80&w=800" className="ind-vis-image" alt="Technician" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Outdated Operations</h4>
                        <h2 className="ind-heading">Why <span>Client Logins</span> Create Trust</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Compliance Area</th>
                                    <th>Standard Paper/Excel Logs</th>
                                    <th className="highlight-col">Haajri Master System</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>SLA Shortage Awareness</td>
                                    <td className="bad">Client complains when dirty spots appear</td>
                                    <td className="good">System alerts area manager instantly at 8 AM</td>
                                </tr>
                                <tr>
                                    <td>Floating Technician Proof</td>
                                    <td className="bad">Blind trust in claimed visits</td>
                                    <td className="good">Geotagged photos of repaired assets</td>
                                </tr>
                                <tr>
                                    <td>Client Transparency</td>
                                    <td className="bad">Arguing over billing hours monthly</td>
                                    <td className="good">Client has a live 'Read-Only' dashboard view</td>
                                </tr>
                                <tr>
                                    <td>Hardware Maintenance</td>
                                    <td className="bad">Installing fingerprint devices everywhere</td>
                                    <td className="good">Zero install. App/Supervisor Mobile only.</td>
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
                        <h4 className="ind-eyebrow">FMS Command Center</h4>
                        <h2 className="ind-heading">Scale Up Your <span>Network</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Early Out Blocks</h3>
                            <p className="ind-card-desc">If the night-shift security guard attempts to punch out at 5:00 AM instead of 6:00 AM, the app intercepts and refuses to let them log out.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💳</div>
                            <h3 className="ind-card-title">Attrition Defense</h3>
                            <p className="ind-card-desc">Housekeeping sees massive 20% monthly attrition. Use automated reports to spot workers taking unapproved breaks right before they abscond.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Client Logins</h3>
                            <p className="ind-card-desc">Grant the Mall Director a specific web portal where they can ONLY see the live attendance of your janitors deployed at their mall.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📅</div>
                            <h3 className="ind-card-title">Leave Integration</h3>
                            <p className="ind-card-desc">Leave apps are directly injected into roster logic. Automatically remove an approved sick worker from tomorrow's deployment grid.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Statutory Checks</h3>
                            <p className="ind-card-desc">Export legally compliant Form-D muster rolls. Keep client auditors perfectly happy proving PF/ESI deductions.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🤝</div>
                            <h3 className="ind-card-title">Rapid Rollouts</h3>
                            <p className="ind-card-desc">Win a new contract today? Don't wait 14 days to buy and install machines. Simply map a geofence and begin tracking tomorrow.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Pulse of Operations</h4>
                        <h2 className="ind-heading">The FMS <span>Dashboard</span></h2>
                        <p className="ind-subtext">Manage 5,000 blue-collar cleaners globally from a single clean interface.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Property ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live SLA Metrics</div>
                                    <div className="ind-dash-menu-item">Technician Map</div>
                                    <div className="ind-dash-menu-item">Pending Uniform Audits</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: Active Sites</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Staff Required (SLA)</h4><p>8,500</p></div>
                                        <div className="ind-d-stat"><h4>Biometrically Deployed</h4><p>8,420</p></div>
                                        <div className="ind-d-stat warning"><h4>SLA Deficit (Risk)</h4><p>80 Mismatches</p></div>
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
                            "Managing hundreds of distributed hospital sites meant we were constantly fighting with hospital procurement over disputed manpower counts. Giving the hospital administration direct 'Read-Only' access right into our Haajri deployment portal built extreme trust. We haven't had a single billing dispute in 18 months."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Priya N.</h4>
                            <p>Director of Strategy, CleanCore FMS</p>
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
                            We know personnel records are highly confidential. Haajri utilizes cryptographic hashing for all biometric data, keeping operations secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Seamless API webhooks to integrate directly with internal SAP HRMS and Oracle networks.</li>
                            <li>Role-Based Access Control (RBAC) ensuring Line Managers cannot modify output payout structures.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800" className="ind-vis-image" alt="Servers and Data" />
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">FMS Policy Queries</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we define custom rules where arrival after 8:30 AM deducts 0.25 days of salary?</div>
                            <div className="ind-faq-a">Yes. The Policy Engine is built exactly for this. You can define tiered lateness penalties. E.g., 5-15 mins late = grace. 16-30 mins = quarter deduction.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">If I operate 10 different sites under 10 different clients, can I manage them all?</div>
                            <div className="ind-faq-a">Yes. You map 10 different Geofences inside your Haajri portal. Assign specific workers to specific fences, and monitor everything globally from your single dashboard.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the client view our internal markup or profit margins?</div>
                            <div className="ind-faq-a">No! The client portal only displays the biometric presence of the staff (e.g. 50 workers present). It completely strips out all internal pay logic, wage variables, and kharchi data.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Facility Ops</h2>
                    <p className="ind-cta-desc">Protect your SLA margin penalties today. Stop relying on supervisors covering up missing staff.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
