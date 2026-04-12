import React from 'react';
import '../../SharedIndustry.css';

export default function GeneralContractorsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?q=80&w=1200" alt="General Contractors" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> General Contractors
                    </div>
                    <h1 className="ind-hero-title">
                        Protect Your Margins on <br /> Every <span>Tender</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Stop losing profits to proxy attendance, unverified overtime, and chaotic petty cash payouts. Track every laborer across every site and get paid by the client exactly for what you deploy.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Digitize Your Workforce</button>
                        <button className="ind-btn-outline">Calculate Cost Savings</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Empowering Tier-1 General Contractors</div>
                <div className="ind-logos">
                    <span className="logo-txt">SHAPOORJI P.</span>
                    <span className="logo-txt">AFCONS</span>
                    <span className="logo-txt">JMC PROJECTS</span>
                    <span className="logo-txt">NCC LTD</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    As a General Contractor, you hire dozens of petty subcontractors below you. If they inflate their daily labor count even by 5%, your profit margin on the entire project vanishes. <strong>Manual munshis and register books are easily manipulated.</strong> Haajri digitizes the base unit of construction—the worker's face—ensuring your outflow strictly matches actual field output.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">30 Sec</div>
                    <div className="ind-stat-lbl">Worker Onboarding</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Geo-Fence</div>
                    <div className="ind-stat-lbl">Proof of Presence</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Wage Calculation Accuracy</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Digital Operations</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Sites</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Rapid ID Linking</h3>
                            <p className="ind-step-desc">
                                Workers present their Aadhaar/ID, their face is scanned in 10 seconds via mobile app, and their profile is securely locked to their identity to prevent proxies.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Geo-Validated Shift Starts</h3>
                            <p className="ind-step-desc">
                                Foremen mark group attendance for their crew in the morning, but the system only accepts it if the phone's GPS is inside the client's official project radius.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Kharchi & Payouts</h3>
                            <p className="ind-step-desc">
                                Log Rs. 200 daily lunch advances instantly. At the end of the month, payroll auto-deducts these sums, giving you the perfect net payable amount without arguments.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Dispute-Free Invoicing</h4>
                        <h2 className="ind-heading">Defend Your Bills <span>Against Clients</span></h2>
                        <p className="ind-subtext">
                            Clients often dispute hours and refuse to pay for overtime rounds. With Haajri, you don't fight with words—you fight with mathematically unalterable biometric logs.
                        </p>
                        <ul className="ind-list">
                            <li>Export timestamped photo-logs of every worker deployed.</li>
                            <li>Prove clearly that night-shift concrete pouring was fully staffed.</li>
                            <li>Accelerate your payment realization cycle from the client by eliminating billing doubts.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1541888018155-22d735070243?q=80&w=800" className="ind-vis-image" alt="Invoicing arguments avoided" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Proxy Prevention</h4>
                        <h2 className="ind-heading">Stop Floating Labor <span>Scams</span></h2>
                        <p className="ind-subtext">
                            A common scam: 'Worker A' checks into Site 1, walks 500 meters to Site 2, and uses a different name to check in again to claim double daily wages.
                        </p>
                        <ul className="ind-list">
                            <li>Centralized biometric database deduplication immediately flags the anomaly.</li>
                            <li>Face AI blocks the second check-in, identifying the worker instantly.</li>
                            <li>Protects your budget globally across every active site you operate.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1621841029177-d64e9a69ee95?q=80&w=800" className="ind-vis-image" alt="Worker duplicate checks" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>General Contractors</span> Need Haajri</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Operations Area</th>
                                    <th>The Old Reality</th>
                                    <th className="highlight-col">The Haajri Advantage</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Labor Payouts & Kharchi</td>
                                    <td className="bad">Manual ledgers, lost books, heavy disputes</td>
                                    <td className="good">Digitized ledgers, auto-deductions, ZERO disputes</td>
                                </tr>
                                <tr>
                                    <td>Client Invoicing</td>
                                    <td className="bad">Months delayed due to verification friction</td>
                                    <td className="good">Clearance instantly via biometric proof reports</td>
                                </tr>
                                <tr>
                                    <td>Sub-vendor control</td>
                                    <td className="bad">Blind trust in petty contractors' numbers</td>
                                    <td className="good">Absolute visibility. Pay exactly what is deployed.</td>
                                </tr>
                                <tr>
                                    <td>Safety & Skill compliance</td>
                                    <td className="bad">Unskilled workers operating heavy machinery</td>
                                    <td className="good">Skill tags attached to Face ID prevent access</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── FEATURES GRID ── */}
            <section className="ind-section alt">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Contractor Toolkit</h4>
                        <h2 className="ind-heading">Extreme <span>Customization</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Piece-Rate Engines</h3>
                            <p className="ind-card-desc">Don't pay daily wages? Configure payouts based on units built (e.g. per square foot of plastering completed).</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Blacklist Registry</h3>
                            <p className="ind-card-desc">If a worker is fired for theft, blacklist their face. They can never join another site of yours under a different contractor.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Progress Logging</h3>
                            <p className="ind-card-desc">Supervisors use the app to submit photos of the trench dug or steel tying complete, tying work output to attendance directly.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Offline Synchronization</h3>
                            <p className="ind-card-desc">Deep basement foundation pits have zero internet. Our mobile attendance tool stores thousands of logs offline without panic.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🛠️</div>
                            <h3 className="ind-card-title">Asset Tracking</h3>
                            <p className="ind-card-desc">Before checking out, enforce rules where laborers must submit photos of returned expensive machinery (drillers, grinders).</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Multi-Language Voice</h3>
                            <p className="ind-card-desc">App and Kiosks give audio feedback in Hindi, Bengali, Tamil, etc., ensuring uneducated labor understands success/failure.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Macro Visibility</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Finances</span></h2>
                        <p className="ind-subtext">The dashboard provides financial projections based on live attendance, preventing budget overruns mid-project.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Site ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Financial Burn Rate</div>
                                    <div className="ind-dash-menu-item">Labor Demographics</div>
                                    <div className="ind-dash-menu-item">Sub-vendor Payouts</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Monthly Ledger: Project Beta</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Advances Paid</h4><p>₹ 450,000</p></div>
                                        <div className="ind-d-stat"><h4>Net Overtime Liability</h4><p>₹ 1,220,000</p></div>
                                        <div className="ind-d-stat warning"><h4>Margin Deficit Alert</h4><p>Watch overtime</p></div>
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
                            "Managing 4,000 wage laborers across 7 cities meant we couldn't ever close our financial books accurately on the 1st of the month. It took weeks of manual data entry. With Haajri, the month ends at midnight, and the exact payouts—including daily kharchi deductions—are generated automatically by 8 AM."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Rajesh Verma</h4>
                            <p>Director of Operations, BuildTech General Contractors</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="ind-section alt">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">General Contractor FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Many laborers do not have smartphones. Will mobile attendance still work for them?</div>
                            <div className="ind-faq-a">Yes. We use a 'Kiosk Mode' where the foreman or supervisor uses their own smartphone. They select the site, flip the camera around, and the laborers simply line up to show their face. No personal phones needed for laborers.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happens when someone deletes the app and re-installs it to fake GPS location?</div>
                            <div className="ind-faq-a">Haajri incorporates hardcore anti-tampering SDKs. It binds strictly to the device IMEI, detects mock-GPS software instantly, and blocks rooting attempts. The data is immutable.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we manage multi-tier wage policies? (e.g., Painter A gets 800, Painter B gets 650)</div>
                            <div className="ind-faq-a">Yes, the policy engine is immensely granular. You can set individual fixed daily wages, hourly rates, or skill-category based defaults perfectly.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Build Smarter, Bill Faster</h2>
                    <p className="ind-cta-desc">Integrate Haajri today and watch your contractor billing disputes drop to zero.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
