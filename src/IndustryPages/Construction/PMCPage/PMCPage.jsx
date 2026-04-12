import React from 'react';
import '../../SharedIndustry.css';

export default function PMCPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=1200" alt="PMC Operations" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Project Management Consultants (PMC)
                    </div>
                    <h1 className="ind-hero-title">
                        Take Absolute Control <br /> of Mega <span>Projects</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Stop relying on sub-contractor WhatsApp messages and paper diaries. Get real-time, tamper-proof, and geo-fenced headcount data from every tier-1, tier-2, and specialized labor vendor across your massive construction sites.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Book PMC Demo</button>
                        <button className="ind-btn-outline">Watch Architecture</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Auditing Trillions in Construction Value</div>
                <div className="ind-logos">
                    <span className="logo-txt">TATA PROJECTS</span>
                    <span className="logo-txt">SAHARA INFRA</span>
                    <span className="logo-txt">ADANI REALTY</span>
                    <span className="logo-txt">L&T CONSTRUCTION</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    As a Project Management Consultant, you act as the central nervous system governing project timelines and contractor billing. When a specialized HVAC subcontractor claims they deployed 45 men on site for a week, you are forced to blindly accept their Excel invoice. <strong>This creates massive loopholes resulting in millions lost to "Ghost Labor".</strong> Haajri entirely eliminates this by forcing contractor teams to authenticate their physical presence via an immutable Face ID ledger.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Billing Transparency</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">0</div>
                    <div className="ind-stat-lbl">Ghost Workers Billed</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Sub-Contractor Audits</div>
                </div>
            </div>

            {/* ── HIGH LEVEL PROCESS (3 STEPS) ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The PMC Workflow</h4>
                        <h2 className="ind-heading">How Haajri Audits Your <span>Sites</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Master Perimeter Mapping</h3>
                            <p className="ind-step-desc">
                                The PMC team draws the official geospatial boundary around the 50-acre site. Any laborer attempting to mark attendance outside this boundary is automatically rejected by the system.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Multi-Vendor Enrollment</h3>
                            <p className="ind-step-desc">
                                When a new painting or scaffolding contractor joins the project, their supervisor uses the Haajri mobile app to scan Aadhaar cards and onboard their specific crew in 60 seconds.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated DPRs</h3>
                            <p className="ind-step-desc">
                                Every evening, the PMC dashboard auto-compiles the Daily Progress Report (DPR), detailing precisely how many skilled and unskilled men were present per contractor.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Immutable Data Logging</h4>
                        <h2 className="ind-heading">Destroy "Ghost Labor" <span>Billing Frauds</span></h2>
                        <p className="ind-subtext">
                            Legacy access control systems use ID cards that can be passed to friends, or fingerprint scanners that contractors easily bypass using proxy molds or simply pleading "the machine couldn't read rough hands". Haajri is foolproof.
                        </p>
                        <ul className="ind-list">
                            <li>102-point AI facial mapping that completely ignores dust, helmets, and masks.</li>
                            <li>Liveness detection prevents showing a photograph to the camera.</li>
                            <li>Automatically detects duplicate registrations across different sub-contractor lists.</li>
                            <li>Ties directly into contractor invoice clearing cycles seamlessly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?q=80&w=800" className="ind-vis-image" alt="Worker checking in" />
                        <div className="ind-float-card bottom right">
                            <span>Face Validated</span>
                            <span className="ind-badge-small gold">Match: 99.8%</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE - MOBILE SUPERVISION) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Hardware Mentality</h4>
                        <h2 className="ind-heading">Track Anywhere With <span>Mobile Infrastructure</span></h2>
                        <p className="ind-subtext">
                            For highway expansions or dispersed canal networks, installing physical turnstiles is economically impossible because the "site" moves 2 kilometers every week.
                        </p>
                        <ul className="ind-list">
                            <li>Your site engineers act as human kiosks using the "Kiosk Mode" on their tablets to scan 100 workers a minute.</li>
                            <li>Dynamic Geofencing: Supervisors can easily shift the geofence center point daily as the excavation zone advances.</li>
                            <li>Functions entirely offline. Scans are saved securely and bulk-uploaded when the engineer reaches a 4G zone.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=800" className="ind-vis-image" alt="Engineer pointing at site" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Alternative is Bleeding Money</h4>
                        <h2 className="ind-heading">Why <span>Haajri Outperforms</span> Legacy systems</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Feature</th>
                                    <th>Legacy Paper Diaries</th>
                                    <th>Biometric Fingerprint</th>
                                    <th className="highlight-col">Haajri Platform</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Ghost Worker Fraud</td>
                                    <td className="bad">Extremely High</td>
                                    <td className="bad">High (Proxy punches)</td>
                                    <td className="good">Impossible (Liveness check)</td>
                                </tr>
                                <tr>
                                    <td>DPR Generation Time</td>
                                    <td className="bad">2-3 Hours Daily</td>
                                    <td className="neutral">45 Minutes</td>
                                    <td className="good">Instant (Real-time)</td>
                                </tr>
                                <tr>
                                    <td>Hardware Maintenance</td>
                                    <td className="good">None</td>
                                    <td className="bad">Very High (Dust damage)</td>
                                    <td className="good">Zero (Mobile / Face Terminals)</td>
                                </tr>
                                <tr>
                                    <td>Offline Capability</td>
                                    <td className="good">Perfect</td>
                                    <td className="bad">Fails completely</td>
                                    <td className="good">Stores 100k records offline</td>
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
                        <h4 className="ind-eyebrow">PMC Software Arsenal</h4>
                        <h2 className="ind-heading">Unparalleled <span>Visibility</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">🗺️</div>
                            <h3 className="ind-card-title">Mega Geofencing Radars</h3>
                            <p className="ind-card-desc">Unlike generic circular radius fencing, Haajri allows PMCs to draw highly complex polygon vectors matching exact plot architecture.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Site Milestone Proof</h3>
                            <p className="ind-card-desc">Contractors must submit geo-tagged, timestamped imagery of completed rebar or shuttering before being allowed to punch out their crew.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚧</div>
                            <h3 className="ind-card-title">Sub-Contractor Vault</h3>
                            <p className="ind-card-desc">Isolate data perfectly. The electrical vendor cannot see the plumbing vendor's data, but the PMC sits at the apex viewing the entire chain.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Safety Expiration Blocks</h3>
                            <p className="ind-card-desc">If a heavy crane operator's safety qualification expires on Thursday, Haajri prevents them from punching in on Friday automatically.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Multi-Site Command Center</h3>
                            <p className="ind-card-desc">Manage the massive airport project in Mumbai and the residential towers in Bangalore from a single centralized browser tab effortlessly.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💳</div>
                            <h3 className="ind-card-title">Kharchi / Advance Control</h3>
                            <p className="ind-card-desc">Contractors can instantly record piece-rate payouts and daily cash advances directly on the biometric ledger, stopping arguments at payday.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">See The Truth</h4>
                        <h2 className="ind-heading">The PMC <span>Executive Dashboard</span></h2>
                        <p className="ind-subtext">Stop reading WhatsApp updates. View a live heat-map of labor deployment across your site instantly.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            {/* Mockup UI headers and sidebars */}
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search Contractor...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Tracking</div>
                                    <div className="ind-dash-menu-item">Invoicing & Billing</div>
                                    <div className="ind-dash-menu-item">DPR Reports</div>
                                    <div className="ind-dash-menu-item">Sub-Contractors</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Project: Horizon Towers</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Labor</h4><p>1,450</p></div>
                                        <div className="ind-d-stat"><h4>Physically Present</h4><p>1,442</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing Discrepancy</h4><p>8</p></div>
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
                            "Before Haajri, managing 15 massive sub-contractors on a 20-acre project was pure chaos. We were bleeding almost 12% in inflated contractor invoices due to proxy attendance. Deploying Haajri stopped the leakage overnight. It paid for itself in 6 days."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Sandeep Sharma</h4>
                            <p>Chief Project Officer, Apex Infrastructure</p>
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
                            We know PMCs audit government tenders. Data integrity is non-negotiable. Haajri utilizes cryptographic hashing for all biometric data, keeping operations secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Seamless API webhooks to integrate directly with SAP, Oracle, and Procore.</li>
                            <li>Role-Based Access Control (RBAC) ensuring site engineers cannot modify backend payout data.</li>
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
                        <h4 className="ind-eyebrow">PMC Level Queries</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the sub-contractors use the app without us buying expensive hardware?</div>
                            <div className="ind-faq-a">Absolutely. Our core philosophy for massive open sites is "Mobile Kiosk Mode". The contractor's site supervisor just uses an Android phone to scan his 50 workers rapidly. No hardware required.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Is the Face ID capability fast enough for 1000 workers arriving at 8:00 AM?</div>
                            <div className="ind-faq-a">Yes. Our optimized local AI engine verifies a face in under 50 milliseconds. A single supervisor phone can process 60-80 workers per minute easily. Our physical Kiosks operate even faster with active flap barriers.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">How does Haajri handle continuous night shifts without creating date errors?</div>
                            <div className="ind-faq-a">Haajri possesses an intelligent shift-overlap algorithm. If a guy punches in at 10 PM and leaves at 6 AM, Haajri maps those hours entirely to the entry-date's shift, rather than splitting it arbitrarily at midnight like legacy systems do.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we export this to our main ERP system to clear invoices?</div>
                            <div className="ind-faq-a">Yes, the platform offers one-click exports into standardized Excel/CSV templates, and direct JSON REST APIs to push live headcount data straight into your ERP.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Ready to Stop Site Leakage?</h2>
                    <p className="ind-cta-desc">Join the top 1% of PMCs who operate completely digitized, zero-fraud construction sites. Setup takes less than 24 hours.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
