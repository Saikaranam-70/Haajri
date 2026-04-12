import React from 'react';
import '../../SharedIndustry.css';

export default function PlywoodVeneerChainsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1200" alt="Plywood Warehouse" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Plywood, Timber & Veneer Chains
                    </div>
                    <h1 className="ind-hero-title">
                        Track Your Floating <br /><span>Carpenter Networks</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Manage your unorganized daily-wage laborers, incentivize freelance carpenters automatically, and run tight, organized godowns without relying on paper ledgers.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Automate Godown Labor</button>
                        <button className="ind-btn-outline">Watch Live Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Trusted By Leading Timber Empires</div>
                <div className="ind-logos">
                    <span className="logo-txt">CENTURYPLY</span>
                    <span className="logo-txt">GREENPLY</span>
                    <span className="logo-txt">AUSTIN PLYWOOD</span>
                    <span className="logo-txt">DURIAN</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Plywood shops deal with extreme chaos daily. You have in-house loaders constantly lifting heavy sheets, and you have external carpenters visiting the shop demanding commissions for purchases. <strong>Tracking who came in exactly when, managing cash advances (Kharchi), and linking visiting carpenters to sales is disorganized and prone to massive cash-leakage.</strong> Haajri structures this entirely through an intuitive AI interface.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Kharchi Calculation Disputes</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Multi-Branch Syncing</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Loading Labor Tracking</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Timber Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Yards</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Godown Verification</h3>
                            <p className="ind-step-desc">
                                Mount an iPad at the warehouse gate. Loaders scan their face in 1 second. Even if the environment is dusty with sawdust, the scanner detects them perfectly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Real-Time Advances (Kharchi)</h3>
                            <p className="ind-step-desc">
                                On Thursday, a loader asks for ₹500. Your manager inputs it into the Haajri app instantly. It digitally attaches to the loader's biometric payroll profile.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Weekend Payouts</h3>
                            <p className="ind-step-desc">
                                On payday, the AI multiplies the daily wage by exact attendance days, automatically subtracts the ₹500 advance, and prints out the final net-payable tally.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">End Multi-Site Turmoil</h4>
                        <h2 className="ind-heading">Manage Distributed <span>Branches</span></h2>
                        <p className="ind-subtext">
                            You own a flagship showroom in the market, but operate two separate godowns in the industrial outskirts. Are the boys actually unloading the truck there right now?
                        </p>
                        <ul className="ind-list">
                            <li>See your entire operation live on one map. Know instantly if the main loader arrived at the outskirts godown at 8 AM.</li>
                            <li>Stop relying on phone calls to supervisors who lie to protect their friends.</li>
                            <li>Easily transfer an employee from Godown A to Godown B mid-week, with the system splitting their attendance cleanly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1542618999-52e185f40177?q=80&w=800" className="ind-vis-image" alt="Timber Storage" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Contact Hardware</h4>
                        <h2 className="ind-heading">Defeat <span>Sawdust</span></h2>
                        <p className="ind-subtext">
                            Traditional thumbprint scanners die in a timber yard within a few weeks. Fine sawdust physically damages optical sensors.
                        </p>
                        <ul className="ind-list">
                            <li>Our Face AI requires zero physical contact, completely neutralizing the sawdust issue.</li>
                            <li>Loaders frequently scrape their fingers while lifting rough plywood; facial recognition works flawlessly even with bandages on hands.</li>
                            <li>Installs safely within a protective plastic casing and scans flawlessly through the barrier.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1598424268603-912dfb428f5b?q=80&w=800" className="ind-vis-image" alt="Sawdust Environment" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Plywood Kings</span> Reject Paper Directories</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Financial Leakage Area</th>
                                    <th>The Old Reality (Ledger Book)</th>
                                    <th className="highlight-col">The Haajri Digital Ledger</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Kharchi Disputes</td>
                                    <td className="bad">Workers deny taking advances vehemently</td>
                                    <td className="good">Digitally stamped logs prevent fights</td>
                                </tr>
                                <tr>
                                    <td>Multi-Yard Visibility</td>
                                    <td className="bad">You only see what's directly in front of you</td>
                                    <td className="good">Live feeds from all yards simultaneously</td>
                                </tr>
                                <tr>
                                    <td>Overtime Calculation</td>
                                    <td className="bad">Roughly estimated by the supervisor</td>
                                    <td className="good">Mathematically tracked by punch-out logs</td>
                                </tr>
                                <tr>
                                    <td>Absentee Replacements</td>
                                    <td className="bad">You find out at 11 AM when the truck arrives</td>
                                    <td className="good">Alerted at 8:30 AM, dispatch backups instantly</td>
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
                        <h4 className="ind-eyebrow">Plywood Toolkit</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Finances</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Half-Day Enforcement</h3>
                            <p className="ind-card-desc">Set strict logic. If a loader arrives 45 minutes past the start time continuously, the app automatically docks 50% of his daily wage.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Contractor Tracking</h3>
                            <p className="ind-card-desc">If a third-party manpower contractor supplies 10 extra loaders, track them on YOUR system but export their billed hours straight to the contractor.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Unloading Evidence</h3>
                            <p className="ind-card-desc">Loaders can log out only after taking a picture of the fully unloaded timber truck, proving the manual work was actually finished.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Delivery Boys Map</h3>
                            <p className="ind-card-desc">Have delivery guys ferrying veneer strips to client sites? Require them to GPS-punch when they deliver the product to the carpenter on-site.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Showroom Staff Management</h3>
                            <p className="ind-card-desc">It's not just for loaders. Track your premium showroom sales staff and accountants using the exact same software ecosystem.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Instant Shop Setup</h3>
                            <p className="ind-card-desc">Ditch hardware installers. Buy any standard Android device, download our Kiosk app, and deploy it at your godown immediately yourself.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Central Intelligence</h4>
                        <h2 className="ind-heading">The Owner's <span>Dashboard</span></h2>
                        <p className="ind-subtext">The entire operation lives on your phone. See exactly who's bleeding your margins.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Employee...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Godown Attendance Feed</div>
                                    <div className="ind-dash-menu-item">Showroom Attendance Stream</div>
                                    <div className="ind-dash-menu-item">Net Payables (Kharchi Deducted)</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: All Branches</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Workforce Present</h4><p>112 Men</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing Discrepancies</h4><p>6 Loaders</p></div>
                                        <div className="ind-d-stat"><h4>Outstanding Kharchi Advances</h4><p>₹ 4,300</p></div>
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
                            "We have three massive plywood godowns scattered across the city perimeter, while my office is in the center. I used to physically drive around just to verify the loaders were actually working. Replacing my manager's register with Haajri tablets literally gave me my time back. Now I watch the entire fleet clock in live from my phone over morning tea."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Kamlesh Agarwal</h4>
                            <p>Director, Apex Timbers & Veneer</p>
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
                            Protect your business data. Haajri utilizes cryptographic hashing for all biometric data, keeping your network totally secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data directly into Tally, so your CA doesn't have to re-enter any data from a ledger book to clear salaries.</li>
                            <li>Role-based access ensures your godown supervisor cannot view the salary figures of your showroom accountants.</li>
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
                        <h4 className="ind-eyebrow">Owner FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">My loaders don't have smartphones. How does this work?</div>
                            <div className="ind-faq-a">They don't need them! You mount a single cheap Android tablet on a wall near your godown entrance. All 40 laborers just stare at that one device to mark their attendance.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can it handle multiple deductions beyond just cash advances?</div>
                            <div className="ind-faq-a">Yes. You can add deductions for 'Damaged Plywood', 'Canteen Meals', or 'Safety Tools'. The system handles unlimited custom deduction structures natively at month-end.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What if the internet drops at the highway timber yard?</div>
                            <div className="ind-faq-a">Our Kiosk app stores facial recognitions internally. If WiFi drops, it still allows workers to punch in, saving the logs locally and syncing to your headquarters dashboard when the connection restores.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Godown Ops</h2>
                    <p className="ind-cta-desc">Throw away the paper directories. Control your cash advances precisely.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
