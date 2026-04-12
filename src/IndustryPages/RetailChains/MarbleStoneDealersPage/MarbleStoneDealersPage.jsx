import React from 'react';
import '../../SharedIndustry.css';

export default function MarbleStoneDealersPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200" alt="Marble Dealership" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Marble & Stone Dealers
                    </div>
                    <h1 className="ind-hero-title">
                        Stop Losing Cash on <br /><span>Idle Warehouse Labor</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Marble yards rely on heavy lifting labor. Every hour a loader isn't moving slabs, you are paying for nothing. Digitize attendance and 'Kharchi' advances flawlessly.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Control Your Yard</button>
                        <button className="ind-btn-outline">Calculate Kharchi Losses</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Empowering Premier Stone Importers</div>
                <div className="ind-logos">
                    <span className="logo-txt">ASIAN MARBLES</span>
                    <span className="logo-txt">NITCO GRANITES</span>
                    <span className="logo-txt">STONEX INDIA</span>
                    <span className="logo-txt">CLASSIC MARBLE</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Handling heavy Italian marble or granite slabs requires a massive pool of daily-wage loaders. These laborers show up late, take extended breaks behind the slab stacks, and demand multiple "Kharchi" (cash advances) throughout the week. <strong>By Saturday payday, your munshi's (accountant's) diary is a mess of scratched-out numbers, and the laborers start fighting over their deductions.</strong> Haajri replaces the munshi's diary with unalterable, biometric financial truth.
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
                    <div className="ind-stat-lbl">Overtime Visibility</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Multiple Godown Management</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Stone Yard Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Godowns</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Gate Verification</h3>
                            <p className="ind-step-desc">
                                Mount an iPad at the godown gate. Loaders scan their face in 1 second. Even if their hands are covered in marble dust, the scanner detects them perfectly.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Real-Time Advances</h3>
                            <p className="ind-step-desc">
                                On Wednesday, a loader asks for ₹200. Your manager inputs it into the Haajri app immediately. It digitally attaches to the loader's biometric profile permanently.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Saturday Payouts</h3>
                            <p className="ind-step-desc">
                                On payday, the AI multiplies the daily wage by exact attendance days, automatically subtracts the ₹200 advance, and prints out the final net-payable invoice.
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
                        <h2 className="ind-heading">Manage Distributed <span>Showrooms</span></h2>
                        <p className="ind-subtext">
                            You have the main showroom in the city, but your cutting-yard and godowns are located 30km away on the highway.
                        </p>
                        <ul className="ind-list">
                            <li>See your entire operation live on one map. Know instantly if the main cutter arrived at the highway godown at 8 AM.</li>
                            <li>Stop relying on phone calls to supervisors who lie to protect their friends.</li>
                            <li>Easily transfer a loader from Godown A to Godown B mid-shift, with the system splitting the attendance automatically.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1596706969502-86ee8153ce27?q=80&w=800" className="ind-vis-image" alt="Marble Showroom" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Contact Hardware</h4>
                        <h2 className="ind-heading">Defeat <span>Marble Dust</span></h2>
                        <p className="ind-subtext">
                            Traditional thumbprint scanners die in a stone yard within a month. Marble dust destroys the optical sensors quickly.
                        </p>
                        <ul className="ind-list">
                            <li>Our Face AI requires zero physical contact, completely neutralizing the dust problem.</li>
                            <li>Loaders frequently scrape their fingers while lifting slabs; facial recognition works flawlessly even with bandages on their hands.</li>
                            <li>Can be installed within a protective glass casing and still scan workers effectively.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1621360155255-a0832047edff?q=80&w=800" className="ind-vis-image" alt="Worker cutting stone" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Dealers</span> Reject Paper Diaries</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Financial Leakage Area</th>
                                    <th>The Old Reality (Munshi Diary)</th>
                                    <th className="highlight-col">The Haajri Digital Ledger</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Kharchi Disputes</td>
                                    <td className="bad">Workers deny taking advances</td>
                                    <td className="good">Digitally stamped logs prevent fights</td>
                                </tr>
                                <tr>
                                    <td>Multi-Yard Visibility</td>
                                    <td className="bad">You only see what's in front of you</td>
                                    <td className="good">Live feeds from all yards globally</td>
                                </tr>
                                <tr>
                                    <td>Overtime Calculation</td>
                                    <td className="bad">Roughly estimated by supervisor</td>
                                    <td className="good">Mathematically tracked by punch-out time</td>
                                </tr>
                                <tr>
                                    <td>Absentee Replacements</td>
                                    <td className="bad">You find out at 10 AM, too late to react</td>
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
                        <h4 className="ind-eyebrow">Godown Toolkit</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Finances</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Half-Day Rules</h3>
                            <p className="ind-card-desc">Set strict enforcement. If a loader arrives 45 minutes past the start time, the app automatically docks 50% of his daily wage.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Truck Driver Verification</h3>
                            <p className="ind-card-desc">Outsourced truck drivers must snap a selfie when unloading inventory. Now you know exactly what time the delivery arrived.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Material Photos</h3>
                            <p className="ind-card-desc">Loaders can log their shift only after taking a picture of the unloaded truck, proving the work was actually completed.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Contractor Tracking</h3>
                            <p className="ind-card-desc">If a third-party contractor supplies 10 polishers, track them on YOUR system but export their billed hours straight to the contractor.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Showroom Staff Management</h3>
                            <p className="ind-card-desc">It's not just for loaders. Track your premium showroom sales staff and accountants using the exact same software ecosystem.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Instant Setup</h3>
                            <p className="ind-card-desc">Ditch hardware installers. Buy any standard Android device, download our Kiosk app, and deploy it at your godown in 10 minutes.</p>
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
                        <p className="ind-subtext">The entire operation lives on your phone. See exactly who's bleeding your payroll.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Employee Name...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Godown Attendance</div>
                                    <div className="ind-dash-menu-item">Showroom Attendance</div>
                                    <div className="ind-dash-menu-item">Net Payables (Kharchi Deducted)</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: All Sites</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Workforce Present</h4><p>145 Men</p></div>
                                        <div className="ind-d-stat warning"><h4>Late Arrivals (&gt;15m)</h4><p>12 Loaders</p></div>
                                        <div className="ind-d-stat"><h4>Total Unpaid Kharchi Advances</h4><p>₹ 14,300</p></div>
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
                            <h4>Rahul Mehta</h4>
                            <p>Owner, Supreme Italian Marbles & Granites</p>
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
                            Protect your business data. Haajri utilizes cryptographic hashing for all biometric data, keeping your network secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data directly into Tally, so your CA doesn't have to re-enter any data from a ledger book.</li>
                            <li>Role-based access ensures your godown supervisor cannot view the salary figures of your showroom accounts manager.</li>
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
                            <div className="ind-faq-q">My marble cutters don't have smartphones. How does this work?</div>
                            <div className="ind-faq-a">They don't need them! You mount a single cheap Android tablet on a wall near your godown entrance. All 40 cutters just stare at that one device to mark their attendance.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can it handle multiple deductions beyond just cash advances?</div>
                            <div className="ind-faq-a">Yes. You can add deductions for 'Damaged Slabs', 'Canteen Meals', or 'Safety Gear'. The system handles unlimited custom deduction structures natively at month-end.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What if the internet cuts out at the highway godown?</div>
                            <div className="ind-faq-a">Our Kiosk app stores facial recognitions internally. If WiFi drops, it still allows workers to punch in, saving the logs locally and syncing to your dashboard when the connection restores.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Godown Ops</h2>
                    <p className="ind-cta-desc">Throw away the munshi's diary. Control your cash advances precisely.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
