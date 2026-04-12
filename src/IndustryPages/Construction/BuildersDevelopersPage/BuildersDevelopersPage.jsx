import React from 'react';
import '../../SharedIndustry.css';

export default function BuildersDevelopersPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200" alt="Builders and Developers" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Builders & Real Estate Developers
                    </div>
                    <h1 className="ind-hero-title">
                        Own the Truth of <br /><span>Every Site</span>
                    </h1>
                    <p className="ind-hero-desc">
                        As the apex stakeholder financing a multi-tower real estate project, manual data entry destroys your ROI. Digitally command the flow of contractors, materials, and labor perfectly.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Connect Operations</button>
                        <button className="ind-btn-outline">Watch Project Dashboards</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Running Elite Development Clusters</div>
                <div className="ind-logos">
                    <span className="logo-txt">LODHA GROUP</span>
                    <span className="logo-txt">GODREJ PROP.</span>
                    <span className="logo-txt">PRESTIGE</span>
                    <span className="logo-txt">DLF</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Real estate developers finance the entire operation, yet are the most disconnected from ground truth. Sub-contractors bill you for 300 active men, while physically only 210 are standing on the 10th-floor slab. <strong>This daily 30% financial hemorrhage compounds into massive project cost overruns.</strong> Haajri's AI gives you an impenetrable layer of biometric truth that contractors cannot bypass.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">30%</div>
                    <div className="ind-stat-lbl">Reduction in False Bills</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Project Heatmaps</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Contractor Accountability</div>
                </div>
            </div>

            {/* ── HIGH LEVEL PROCESS (3 STEPS) ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Developer Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures <span>Investments</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Apex Infrastructure Dashboard</h3>
                            <p className="ind-step-desc">
                                The Developer HR maps out Tower A, B, and C as distinct digital zones inside the platform, assigning sub-contractors securely to each.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Biometric Turnstiles</h3>
                            <p className="ind-step-desc">
                                Contractors scan their face through rugged flap barriers directly wired to Haajri relays at the main entrance, ensuring 100% attendance transparency.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Smart Invoice Clearance</h3>
                            <p className="ind-step-desc">
                                Your finance team pushes a button at month-end to see the exact verifiable man-hours generated by Vendor X, and pays ONLY that exact amount.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Turnstile Integration</h4>
                        <h2 className="ind-heading">Zero-Tolerance <span>Access Control</span></h2>
                        <p className="ind-subtext">
                            Manual gate passes are useless. Contractors bribe security guards to let unaccounted proxies into the site. Haajri replaces humans with unbribable AI checkpoints.
                        </p>
                        <ul className="ind-list">
                            <li>Directly wires into Tripods, Flap Barriers, and Boom Barriers.</li>
                            <li>Grants gate-release instantly via relay only if the Face Match is &gt;99%.</li>
                            <li>Immediately prevents fired or blacklisted laborers from re-entering under a new sub-contractor.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=800" className="ind-vis-image" alt="Turnstile Barriers" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Financial Agility</h4>
                        <h2 className="ind-heading">Stop Funding <span>Ghost Payrolls</span></h2>
                        <p className="ind-subtext">
                            Every month, developers unknowingly overpay hundreds of thousands in false "overtime" charges that contractors inflate in their excel sheets.
                        </p>
                        <ul className="ind-list">
                            <li>Strict OT Rules: Overtime is mathematically calculated based on entry-exit timestamps. Not verbal claims.</li>
                            <li>If the worker stays inside for 14 hours but the policy allows max 12, the system automatically flags it for review.</li>
                            <li>Connects beautifully to legacy ERP systems for automated ledger updates.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" className="ind-vis-image" alt="Financial graphs" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">ROI Comparison</h4>
                        <h2 className="ind-heading">Why <span>Top Developers</span> Refuse Legacy Tech</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Financial Leakage Area</th>
                                    <th>Standard Agency Security</th>
                                    <th className="highlight-col">Haajri Guard AI</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Labor Deflation Scams</td>
                                    <td className="bad">Guards bribed to mark present</td>
                                    <td className="good">Impossible due to Face Liveness</td>
                                </tr>
                                <tr>
                                    <td>Overtime Approvals</td>
                                    <td className="bad">Subjective trust in contractor logs</td>
                                    <td className="good">Empirical entrance/exit tracking</td>
                                </tr>
                                <tr>
                                    <td>Multi-Site Consolidation</td>
                                    <td className="bad">Varies by site, takes weeks to merge in Excel</td>
                                    <td className="good">Unified real-time cloud view of all cities</td>
                                </tr>
                                <tr>
                                    <td>Unskilled Operator Danger</td>
                                    <td className="bad">Cannot differentiate painter from crane driver</td>
                                    <td className="good">Skill-tags prevent unauthorized machinery access</td>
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
                        <h4 className="ind-eyebrow">Developer Toolkit</h4>
                        <h2 className="ind-heading">Unparalleled <span>Visibility</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">🏢</div>
                            <h3 className="ind-card-title">Corporate HQ Tracking</h3>
                            <p className="ind-card-desc">Use the same platform to track your white-collar AC office staff via Mobile Geofencing, unifying both worlds.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Midnight Patrol Checks</h3>
                            <p className="ind-card-desc">Ensure your night security guards are awake. Force them to upload mobile app selfies at random intervals successfully.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📲</div>
                            <h3 className="ind-card-title">Offline Mobile Sync</h3>
                            <p className="ind-card-desc">Engineers inspecting deep basement level -3 with no signal can still log data offline. It blasts to the server upon reaching the ground floor.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">DPR Automations</h3>
                            <p className="ind-card-desc">The Daily Progress Report builds itself. Wake up every morning to a perfectly generated PDF showing exact labor counts separated by skill set.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🤝</div>
                            <h3 className="ind-card-title">Sub-Vendor Portals</h3>
                            <p className="ind-card-desc">Contractors get their own secure login. They can only see their own labor data, while you sit at the apex viewing everyone.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Visual Snags</h3>
                            <p className="ind-card-desc">Site engineers can geo-tag images of poor concrete work directly into the platform, tying the mistake to the contractor responsible.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Truth Console</h4>
                        <h2 className="ind-heading">The Developer <span>Dashboard</span></h2>
                        <p className="ind-subtext">View your entire multi-city empire from one completely unalterable source of truth.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Tower Phase...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Heatmap</div>
                                    <div className="ind-dash-menu-item">Contractor Payments</div>
                                    <div className="ind-dash-menu-item">Financial Overruns</div>
                                    <div className="ind-dash-menu-item">Asset Tracking</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Real-Time Overview: Phase 3 Suburbs</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Claimed By Vendors</h4><p>890 Men</p></div>
                                        <div className="ind-d-stat"><h4>Biometrically Present</h4><p>710 Men</p></div>
                                        <div className="ind-d-stat warning"><h4>Discrepancy Caught</h4><p>180 Ghost Scams</p></div>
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
                            "We develop hyper-premium properties globally. Before Haajri, managing the chaotic influx of 10,000 sub-contracted laborers daily was an absolute nightmare of paper registers. Implementing Haajri's physical Kiosks with flap barriers saved us an estimated 14% on false contractor payouts in the first quarter alone."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Vikas Oberoi</h4>
                            <p>Managing Director, Elite Urban Developers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECURITY & INTEGRATION ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Enterprise Tech Stack</h4>
                        <h2 className="ind-heading">Flawless <span>Security</span></h2>
                        <p className="ind-subtext">
                            Real estate giants cannot afford data leaks. Haajri provides hardcore infrastructural defense against tampering.
                        </p>
                        <ul className="ind-list">
                            <li>End-to-End Encryption for all Facial biometric vectors.</li>
                            <li>Continuous Data Backups across multi-region server clusters.</li>
                            <li>We output unified format CSV and JSON hooks to feed your existing ERP (SAP/Oracle) cleanly.</li>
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
                        <h4 className="ind-eyebrow">Developer FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">If we work with 40 different small sub-vendors, do they all need their own software accounts?</div>
                            <div className="ind-faq-a">A Developer account acts as the 'Root'. You simply create 40 sub-logins. The vendors login via mobile or web to see ONLY their own data, while you dictate the overall rules safely.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Is the Face recognition accurate when laborers are wearing dust-masks and hard-hats?</div>
                            <div className="ind-faq-a">Yes. Our proprietary AI maps the upper orbital regions and bridge of the nose meticulously. We achieve an astonishing 99.4% accuracy even past heavy safety gear.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we hook this right into SAP or Procore?</div>
                            <div className="ind-faq-a">Absolutely. Haajri possesses native RESTful API webhooks that seamlessly fire structured headcount data straight into your central legacy ERP.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Construction Sites</h2>
                    <p className="ind-cta-desc">Join the top 1% of Developers who operate completely digitized, zero-fraud mega projects. Setup takes less than 24 hours.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
