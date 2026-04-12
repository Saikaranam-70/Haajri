import React from 'react';
import '../../SharedIndustry.css';

export default function CorporateHRPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200" alt="Corporate HR" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Corporate HQ & Remote Teams
                    </div>
                    <h1 className="ind-hero-title">
                        Enforce Policy <br /><span>Across Dimensions</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Standardize payroll compliance across white-collar HQ staff, hybrid work-from-home employees, and remote field sales teams with a single intelligent biometric ledger.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Centralize Compliance</button>
                        <button className="ind-btn-outline">Calculate WFH Savings</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Auditing Trillions in Corporate Value</div>
                <div className="ind-logos">
                    <span className="logo-txt">HDFC BANK</span>
                    <span className="logo-txt">INFOSYS</span>
                    <span className="logo-txt">WIPRO</span>
                    <span className="logo-txt">TCS</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    In a modern corporate structure, the workforce is splintered. Some sit in physical AC offices avoiding swipe-card scanners, some claim they are "Working From Home" but are actually unavailable for 5 hours, and the field-sales teams claim daily TA/DA without actually visiting clients. <strong>HR spends weeks manually merging Excel sheets from three different incompatible tracking methodologies.</strong> Haajri unites all three verticals under one invincible AI umbrella.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Centralized Policy</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Field Tracking</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Buddy-Punching</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Tri-Layer Workflow</h4>
                        <h2 className="ind-heading">How HQ Manages <span>Everyone</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">HQ Fixed Kiosks</h3>
                            <p className="ind-step-desc">
                                Executive staff walk past sleek wall-mounted iPads at the glass doors of the main corporate office, checking them in frictionlessly via ambient Face AI.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">WFH Mobile Scans</h3>
                            <p className="ind-step-desc">
                                Remote engineers open the Haajri app at 9:00 AM on their laptop/phone, take a quick selfie to prove they are at their home-desk, initiating their shift.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Field Sales Geofences</h3>
                            <p className="ind-step-desc">
                                Medical reps map their exact client locations. They can only 'Punch In' to a meeting if the GPS proves they are standing outside the specific hospital.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Destroy Fake TA/DA Claims</h4>
                        <h2 className="ind-heading">Track Floating <span>Sales Teams</span></h2>
                        <p className="ind-subtext">
                            Field executives routinely inflate their travel allowances, claiming they visited a client 30km away when they actually made a phone call from their bedroom.
                        </p>
                        <ul className="ind-list">
                            <li>Force employees to take a facial selfie strictly locked to the client's mapped GPS coordinates.</li>
                            <li>Auto-calculate exact legitimate travel distance between points A and B within the software.</li>
                            <li>Saves massive corporate budgets lost to fraudulent expense reimbursements daily.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800" className="ind-vis-image" alt="Corporate Field Meeting" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE - HARDWARE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Contact Mentality</h4>
                        <h2 className="ind-heading">Premium Office <span>Aesthetics</span></h2>
                        <p className="ind-subtext">
                            In highly sanitized, post-covid corporate towers, asking executives to press their thumb on a greasy sensor used by 500 other people is a massive health violation.
                        </p>
                        <ul className="ind-list">
                            <li>Facial recognition requires exactly zero physical contact.</li>
                            <li>Looks incredibly premium and high-tech in massive glass lobbies.</li>
                            <li>Eliminates swipe-card abuse where employees swipe absent colleagues' cards at the turnstile.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800" className="ind-vis-image" alt="Premium Office Space" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Outdated Operations</h4>
                        <h2 className="ind-heading">Why <span>Corporate HR</span> Despises RFID Cards</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Compliance Area</th>
                                    <th>Swipe Cards & Passwords</th>
                                    <th className="highlight-col">Haajri Identity Fabric</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Buddy Punching</td>
                                    <td className="bad">Extremely High (Swapping cards)</td>
                                    <td className="good">Impossible (100% Face Match)</td>
                                </tr>
                                <tr>
                                    <td>Field Team Visibility</td>
                                    <td className="bad">Completely Blind</td>
                                    <td className="good">Live GPS Breadcrumbs</td>
                                </tr>
                                <tr>
                                    <td>WFH Authentication</td>
                                    <td className="bad">Requires complex IP VPN logs</td>
                                    <td className="good">Simple web-dashboard selfie</td>
                                </tr>
                                <tr>
                                    <td>Payroll Processing Time</td>
                                    <td className="bad">Weeks of merging systems</td>
                                    <td className="good">Instant. All data flows to one core.</td>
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
                        <h4 className="ind-eyebrow">HR Command Center</h4>
                        <h2 className="ind-heading">Complete <span>Autonomy</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">📅</div>
                            <h3 className="ind-card-title">Leave Approvals</h3>
                            <p className="ind-card-desc">Hierarchical flows allow line managers to approve a sick leave in the app, instantly adjusting the worker's end-of-month pay balance.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💳</div>
                            <h3 className="ind-card-title">Expense Management</h3>
                            <p className="ind-card-desc">Employees capture photos of lunch receipts natively through the app, tying expense claims directly to verified client geofences.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Missing Time Filters</h3>
                            <p className="ind-card-desc">Did someone enter at 9 AM and leave at 1 PM without permission? The system automatically triggers a 'Half Day' deduction flag.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚨</div>
                            <h3 className="ind-card-title">Holiday Calendars</h3>
                            <p className="ind-card-desc">Configure logic so that if an employee takes an unauthorized leave on the day between a Sunday and a National Holiday, it deducts 3 days pay (Sandwich rule).</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Custom Reporting</h3>
                            <p className="ind-card-desc">Generate reports showing extreme chronic lateness metrics across specific departments to build PIP (Performance Improvement) data.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🤝</div>
                            <h3 className="ind-card-title">Third-Party ERP Links</h3>
                            <p className="ind-card-desc">Haajri doesn't trap your data. Seamlessly export final validated hours directly into Workday, SAP, or localized payroll processors.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP SECTION ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Pulse of Operations</h4>
                        <h2 className="ind-heading">The HR <span>Dashboard</span></h2>
                        <p className="ind-subtext">Is the engineering team actually working from home today? Verify immediately.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search Department...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Headcount Matrix</div>
                                    <div className="ind-dash-menu-item">Leave Bank & Overruns</div>
                                    <div className="ind-dash-menu-item">TA/DA Reimbursements</div>
                                    <div className="ind-dash-menu-item">Defaulter List</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Department: Global Field Sales</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Field Force</h4><p>450</p></div>
                                        <div className="ind-d-stat"><h4>Physically at Client Geofences</h4><p>440</p></div>
                                        <div className="ind-d-stat warning"><h4>Fake GPS Attempts Blocked</h4><p>8</p></div>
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
                            "Before Haajri, managing payroll for 5,000 employees globally—where half sit in offices and half are remote—was literally impossible on a single platform. We had three different systems that broke during integration. Haajri united our entire compliance layer. Ghost employees were fired instantly, and our TA/DA fraud dropped to zero."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Ananya Sharma</h4>
                            <p>Chief Human Resources Officer, OmniTech Global</p>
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
                            We know corporate personnel records are highly confidential. Haajri utilizes cryptographic hashing for all biometric data, keeping operations secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Seamless API webhooks to integrate directly with internal SAP HRMS and Oracle networks.</li>
                            <li>Role-Based Access Control (RBAC) ensuring Line Managers cannot see salary output payout structures.</li>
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
                        <h4 className="ind-eyebrow">HR Policy Queries</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we define custom rules where arrival after 8:30 AM deducts 0.25 days of salary?</div>
                            <div className="ind-faq-a">Yes. The Policy Engine is built exactly for this. You can define tiered lateness penalties. E.g., 5-15 mins late = grace. 16-30 mins = quarter deduction.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can an employee use a mock-GPS app to pretend they are at a client's office?</div>
                            <div className="ind-faq-a">No! Haajri incorporates hardcore cyber-security SDKs. If it detects a 'Fake GPS' app installed or jailbroken devices, it strictly rejects the punch-in instantly.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we export this to our main ERP system to clear salary slips?</div>
                            <div className="ind-faq-a">Yes, the platform offers one-click exports into standardized Excel/CSV templates natively understood by banks, and direct JSON REST APIs to push live headcount data straight into your ERP.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Corporate Compliance</h2>
                    <p className="ind-cta-desc">Join the top 1% of HR teams who operate completely digitized, zero-fraud payrolls. Setup takes less than 24 hours.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Get Your Free Trial</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
