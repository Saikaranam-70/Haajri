import React from 'react';
import '../../SharedIndustry.css';

export default function BuildingMaterialStoresPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1541888087799-a9c0892b49c7?q=80&w=1200" alt="Building Material Store" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Building Material Stores
                    </div>
                    <h1 className="ind-hero-title">
                        Stop Losing Inventory to <br /><span>Unverified Labor</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Manage your cement loaders, hardware delivery boys, and store clerks from a single unalterable biometric dashboard. Automate Kharchi tracking flawlessly.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Secure Your Godown</button>
                        <button className="ind-btn-outline">Watch Live Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Trusted By Premier Hardware Empires</div>
                <div className="ind-logos">
                    <span className="logo-txt">APARNA ENTERPRISES</span>
                    <span className="logo-txt">BUILDNEXT</span>
                    <span className="logo-txt">SHANKARA BUILDPRO</span>
                    <span className="logo-txt">AQUATIC PLUMBING</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Building material stores face unique challenges. You have heavy loaders lifting cement bags in a dusty godown, delivery drivers ferrying pipes across the city, and clean-uniformed sales staff inside the AC showroom. <strong>Managing this fragmented workforce with a single paper diary leads to massive attendance fraud, untracked cash advances (Kharchi), and unpunished late arrivals.</strong> Haajri unifies this chaos with zero-contact AI.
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
                        <h4 className="ind-eyebrow">The Material Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Yards</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Store Verification</h3>
                            <p className="ind-step-desc">
                                Mount an iPad at the godown gate. Loaders scan their face in 1 second. Even if the environment is dusty with cement, the scanner detects them perfectly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Real-Time Advances (Kharchi)</h3>
                            <p className="ind-step-desc">
                                When a loader asks for a ₹200 advance, the manager inputs it into the Haajri app instantly. It digitally attaches to the loader's biometric payroll profile.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Weekend Payouts</h3>
                            <p className="ind-step-desc">
                                On payday, the AI multiplies the daily wage by exact attendance days, automatically subtracts the ₹200 advance, and prints out the final net-payable tally.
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
                        <h2 className="ind-heading">Manage Distributed <span>Godowns</span></h2>
                        <p className="ind-subtext">
                            You own a flagship plumbing showroom in the market, but operate massive cement godowns on the highway. Are the boys actually unloading the incoming truck there right now?
                        </p>
                        <ul className="ind-list">
                            <li>See your entire operation live on one map. Know instantly if the main loader arrived at the highway godown at 8 AM.</li>
                            <li>Stop relying on phone calls to supervisors who lie to protect their friends.</li>
                            <li>Easily transfer an employee from Godown A to Godown B mid-week, with the system splitting their attendance cleanly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800" className="ind-vis-image" alt="Hardware Store Inventory" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Contact Hardware</h4>
                        <h2 className="ind-heading">Defeat <span>Cement Dust</span></h2>
                        <p className="ind-subtext">
                            Traditional thumbprint scanners die in a hardware store within a few weeks. Fine cement dust physically clogs optical sensors permanently.
                        </p>
                        <ul className="ind-list">
                            <li>Our Face AI requires zero physical contact, completely neutralizing the cement and dust issue.</li>
                            <li>Loaders frequently wear bandages or have calloused hands; facial recognition works flawlessly without relying on fingers.</li>
                            <li>Installs safely within a protective plastic casing and scans flawlessly through the barrier.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800" className="ind-vis-image" alt="Cement Environment" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Owners</span> Reject Paper Diaries</h2>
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
                                    <td>Delivery Verification</td>
                                    <td className="bad">Calling the driver 10 times to ask if he reached</td>
                                    <td className="good">Driver GPS-punches exactly when reaching the site</td>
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
                        <h4 className="ind-eyebrow">Hardware Toolkit</h4>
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
                            <p className="ind-card-desc">If a third-party manpower contractor supplies 10 extra cement loaders, track them on YOUR system but export their billed hours straight to the contractor.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Unloading Evidence</h3>
                            <p className="ind-card-desc">Loaders can log out only after taking a picture of the fully unloaded cement truck, proving the manual work was actually finished.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Delivery Boys Map</h3>
                            <p className="ind-card-desc">Have drivers in Chota Haathis delivering pipes to client sites? Require them to GPS-punch when they drop the product on-site.</p>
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
                                    <div className="ind-dash-menu-item active">Godown Feed</div>
                                    <div className="ind-dash-menu-item">Showroom Feed</div>
                                    <div className="ind-dash-menu-item">Driver GPS Map</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: All Branches</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Workforce Present</h4><p>84 Personnel</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing Discrepancies</h4><p>2 Loaders</p></div>
                                        <div className="ind-d-stat"><h4>Outstanding Kharchi</h4><p>₹ 2,300</p></div>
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
                            "Saturdays used to be a nightmare of arguing with illiterate laborers about how much cash advance they had taken on Wednesday. Since implementing Haajri's advance tracker, we literally show them the digital log on the tablet. The arguments stopped entirely, and our payroll leakage dropped by thousands of rupees a month."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Vikas Sharma</h4>
                            <p>Director, Sharma Hardware & Sanitary</p>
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
                            <div className="ind-faq-a">Yes. You can add deductions for 'Damaged Cement', 'Canteen Meals', or 'Lost Gear'. The system handles unlimited custom deduction structures natively at month-end.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What if the internet drops at the remote godown?</div>
                            <div className="ind-faq-a">Our Kiosk app stores facial recognitions internally. If WiFi drops, it still allows workers to punch in, saving the logs locally and syncing to your headquarters dashboard when the connection restores.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Store Ops</h2>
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
