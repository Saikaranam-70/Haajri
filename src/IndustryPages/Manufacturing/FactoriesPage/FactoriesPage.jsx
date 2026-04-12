import React from 'react';
import '../../SharedIndustry.css';

export default function FactoriesPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1565514020179-026b92b64700?q=80&w=1200" alt="Factory Floor" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Large Scale Factories
                    </div>
                    <h1 className="ind-hero-title">
                        Optimize 24/7 <br /><span>Shift Production</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Stop losing shop floor productivity to shift overlap chaos, proxy punching, and uncontrolled overtime. Digitally enforce the timing of thousands of blue-collar workers effortlessly.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Automate Shifts</button>
                        <button className="ind-btn-outline">View Factory ROI</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Powering Giant Industrial Outputs</div>
                <div className="ind-logos">
                    <span className="logo-txt">TATA MOTORS</span>
                    <span className="logo-txt">RELIANCE IND.</span>
                    <span className="logo-txt">MARUTI SUZUKI</span>
                    <span className="logo-txt">BAJAJ AUTO</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    In a massive 3-shift 24/7 manufacturing operation, the 5-minute shift overlap window is catastrophic. Thousands of workers rush the gates. Old fingerprint machines crash, biometric covers are scratched off by mechanical grade grease, and proxy attendance destroys the line's productivity metrics. <strong>It takes HR five days just to finalize the month-end overtime calculations.</strong> Haajri entirely digitizes this physical bottleneck.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Shift Handover Accuracy</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">0</div>
                    <div className="ind-stat-lbl">Fingerprint Hardware Failures</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero-Touch</div>
                    <div className="ind-stat-lbl">Face Scans in Greasy Environments</div>
                </div>
            </div>

            {/* ── HIGH LEVEL PROCESS (3 STEPS) ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Factory Workflow</h4>
                        <h2 className="ind-heading">How Haajri Audits Your <span>Gates</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Gate Kiosk Flow</h3>
                            <p className="ind-step-desc">
                                Workers walk through turnstiles rapidly. The camera scans their face in 50ms. No touching, no stopping to wipe grease off their hands. The flap opens instantly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Auto Shift-Mapping</h3>
                            <p className="ind-step-desc">
                                The AI inherently knows whether it's 'Shift A' checking out or 'Shift B' checking in, seamlessly mapping the worker's time log to the correct shift block.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Payroll Rules</h3>
                            <p className="ind-step-desc">
                                The engine auto-deducts 30 mins for the canteen break, calculates 2 hours of approved overtime at 1.5x rates, and finalizes the ledger by 12:00 AM automatically.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Night Shift Automation</h4>
                        <h2 className="ind-heading">Perfect <span>Overnight Tracking</span></h2>
                        <p className="ind-subtext">
                            Standard legacy systems break when a worker checks in at 10 PM on Tuesday and checks out at 6 AM on Wednesday. They awkwardly split the shift into two days.
                        </p>
                        <ul className="ind-list">
                            <li>Haajri intelligently attributes the entire 8 hour block to Tuesday's "Night Shift" policy.</li>
                            <li>Auto-assign night shift allowances to the payroll automatically.</li>
                            <li>Detects "Double Shifts" where a worker tries to illegally work 16 hours straight without HR permission.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1580983546524-11885675c91f?q=80&w=800" className="ind-vis-image" alt="Night Factory Work" />
                        <div className="ind-float-card bottom right">
                            <span className="ind-badge-small gold">Shift Overlap Detected</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE - HARDWARE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Contact Mentality</h4>
                        <h2 className="ind-heading">Defeat Dirt, Grease & <span>Dust</span></h2>
                        <p className="ind-subtext">
                            In heavy machinery manufacturing, fingerprints are ruined by friction, machine grease, and industrial solvents. Thumb scanners fail to recognize 15% of the workforce daily, causing manual overrides and HR chaos.
                        </p>
                        <ul className="ind-list">
                            <li>Facial recognition requires exactly zero physical contact.</li>
                            <li>Operates flawlessly wearing safety goggles and hard helmets.</li>
                            <li>Eliminates queues at the gate, doubling throughput speed compared to fingerprint hardware.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800" className="ind-vis-image" alt="Worker wearing helmet" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Outdated Operations</h4>
                        <h2 className="ind-heading">Why <span>Factories</span> Abandon Fingerprints</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Production Chokepoint</th>
                                    <th>Thumb/Fingerprint Scanners</th>
                                    <th className="highlight-col">Haajri Face AI Platform</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Speed per Worker</td>
                                    <td className="bad">10-15 seconds (retries needed)</td>
                                    <td className="good">1-2 seconds (Walk-through speed)</td>
                                </tr>
                                <tr>
                                    <td>Machine Wear & Tear</td>
                                    <td className="bad">Sensor gets scratched and ruined quickly</td>
                                    <td className="good">Camera relies on zero physical contact</td>
                                </tr>
                                <tr>
                                    <td>Proxy Attendance</td>
                                    <td className="neutral">Moderate (Silicon molds used occasionally)</td>
                                    <td className="good">Zero (Liveness detection prevents pictures)</td>
                                </tr>
                                <tr>
                                    <td>Shift Change Computation</td>
                                    <td className="bad">Must be manually sorted in Excel</td>
                                    <td className="good">Engine categorizes Shifts A, B, C instantly</td>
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
                        <h4 className="ind-eyebrow">Factory Floor Arsenal</h4>
                        <h2 className="ind-heading">Unparalleled <span>Line Controls</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">⏱️</div>
                            <h3 className="ind-card-title">Early Out Penalties</h3>
                            <p className="ind-card-desc">Automatically deduct half-day wages if line workers punch out 15 minutes before the shift hooter sounds.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💳</div>
                            <h3 className="ind-card-title">Canteen Deductions</h3>
                            <p className="ind-card-desc">Integrate with cafeteria POS. Every time they scan their face for a thali, the API deducts ₹30 from their month-end wage.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Shop-Floor Geofences</h3>
                            <p className="ind-card-desc">Ensure Assembly Line workers cannot punch in while standing in the parking lot using the mobile app mode.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Compliance Expiration</h3>
                            <p className="ind-card-desc">If a worker's ESI or PF documentation is missing, the Kiosk physically blocks their entrance at the turnstile gate.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Muster Roll Export</h3>
                            <p className="ind-card-desc">Generate legally compliant Form-D Muster Rolls in PDF ready for immediate state labor inspector audits.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🤝</div>
                            <h3 className="ind-card-title">Contractor Portals</h3>
                            <p className="ind-card-desc">Does the factory use 3rd-party labor? The contractors get a sub-portal to manage their own specific headcount within your walls.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Shop Floor Pulse</h4>
                        <h2 className="ind-heading">The Operations <span>Dashboard</span></h2>
                        <p className="ind-subtext">Is the assembly line fully staffed? You don't need to walk the floor to find out.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search Assembly Unit...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Shift Headcount</div>
                                    <div className="ind-dash-menu-item">Overtime Tracking</div>
                                    <div className="ind-dash-menu-item">Contractor Payments</div>
                                    <div className="ind-dash-menu-item">Canteen Ledgers</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Shift B: Current Stats</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Labor</h4><p>3,450</p></div>
                                        <div className="ind-d-stat"><h4>Physically Present</h4><p>3,442</p></div>
                                        <div className="ind-d-stat warning"><h4>Late Arrivals (&gt;15m)</h4><p>28</p></div>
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
                            "During the 8:00 AM shift handover, our old thumbprint machines would cause a backup lasting 45 minutes, costing us thousands in lost assembly line production daily. Installing Haajri's Face AI turnstiles allowed 1,500 workers to walk seamlessly through the gates without stopping. It was a revelation."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Arvind Rangarajan</h4>
                            <p>Plant Head, Steelcast Manufacturing Ltd</p>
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
                            We know union data and payroll ledgers are highly confidential. Haajri utilizes cryptographic hashing for all biometric data, keeping operations secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Seamless API webhooks to integrate directly with SAP HRMS and Oracle.</li>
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
                        <h4 className="ind-eyebrow">Factory Level Queries</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we define custom rules where arrival after 8:30 AM deducts 0.25 days of salary?</div>
                            <div className="ind-faq-a">Yes. The Policy Engine is built exactly for this. You can define tiered lateness penalties. E.g., 5-15 mins late = grace. 16-30 mins = quarter deduction.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the flap barriers open if the worker is not assigned to the current shift?</div>
                            <div className="ind-faq-a">No. If a Shift B worker tries to enter during Shift A, the Face AI recognizes him but the engine's logical layer rejects his entry, refusing to trigger the relay.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happens if the internet goes down at the main gate?</div>
                            <div className="ind-faq-a">The Haajri hardware kiosks possess edge-computing capable of operating entirely offline. They store up to 100,000 logs and auto-sync to the cloud the moment connectivity returns, opening gates perfectly during the outage.</div>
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
                    <h2 className="ind-cta-title">Ready to Stop Shop-Floor Leakage?</h2>
                    <p className="ind-cta-desc">Join the top 1% of factories who operate completely digitized, zero-fraud production lines. Setup takes less than 24 hours.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
