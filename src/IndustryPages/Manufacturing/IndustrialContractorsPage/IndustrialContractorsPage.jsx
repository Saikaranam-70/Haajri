import React from 'react';
import '../../SharedIndustry.css';

export default function IndustrialContractorsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200" alt="Industrial Contracting" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Industrial Sub-Contractors
                    </div>
                    <h1 className="ind-hero-title">
                        Prove Your Output. <br /><span>Get Paid Faster.</span>
                    </h1>
                    <p className="ind-hero-desc">
                        As a specialized vendor offering scaffolding, fabrication, or mechanical men to the principal factory, stop fighting with their HR over disputed hours. Generate incontrovertible proof of your deployment.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Secure Your Billings</button>
                        <button className="ind-btn-outline">View Contractor ROI</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Empowering Tier-2 Industrial Contractors</div>
                <div className="ind-logos">
                    <span className="logo-txt">MECHPRO SERVICES</span>
                    <span className="logo-txt">FABTEK ENG.</span>
                    <span className="logo-txt">APEX WELDING</span>
                    <span className="logo-txt">SUNRISE LABOR</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    As a sub-contractor, you provide 150 skilled welders to a large automobile factory. At the end of the month, the factory's principal HR claims only 130 men showed up consistently, and they slash your invoice by 15%. <strong>Because you rely on paper diaries or the factory's own flawed punching machine, you have no data to fight back.</strong> Haajri gives YOU an independent, tamper-proof ledger to force clients to pay every single rupee they owe.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Rejected Client Invoices</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Independent Data Control</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">30 Sec</div>
                    <div className="ind-stat-lbl">Worker Onboarding</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Sub-Contractor Workflow</h4>
                        <h2 className="ind-heading">How Haajri Defends <span>Your Margins</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Independent Scanning</h3>
                            <p className="ind-step-desc">
                                Your site-in-charge stands at the factory gate with his own smartphone in 'Haajri Kiosk Mode'. As your welders enter, he scans their faces independently of the factory's system.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Unalterable Geo-Logs</h3>
                            <p className="ind-step-desc">
                                The scan generates a cryptographic log mapping their GPS coordinate to the factory's exact location, proving they were physically deployed on site.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Invoice Generation</h3>
                            <p className="ind-step-desc">
                                At month-end, export a granular PDF showing the exact Face Match, exact entry timestamp, and total deployed hours, and staple it to your invoice to the client.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Billing Dominance</h4>
                        <h2 className="ind-heading">End <span>Client Disputes</span></h2>
                        <p className="ind-subtext">
                            Clients love to use "machine failure" as an excuse to deflate contractor bills. "Our turnstile was down yesterday, so we can't pay for those 50 men."
                        </p>
                        <ul className="ind-list">
                            <li>Your data overrides theirs. Present incontrovertible facial evidence with GPS timestamps.</li>
                            <li>Prevent the principal employer from arbitrarily cutting your night-shift overtime claims.</li>
                            <li>Ensure your internal payroll outflow perfectly matches your client invoicing inflow.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1541888018155-22d735070243?q=80&w=800" className="ind-vis-image" alt="Arguments over billing" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Internal Worker Management</h4>
                        <h2 className="ind-heading">Stop <span>Kharchi Fraud</span></h2>
                        <p className="ind-subtext">
                            "Kharchi" (daily cash advances) given to laborers is notoriously hard to track. A laborer takes 500 rupees on Wednesday and denies taking it on Payday.
                        </p>
                        <ul className="ind-list">
                            <li>Your supervisor inputs "₹500 advance given" directly into the Haajri app, mapping it instantly to the worker's Face ID profile.</li>
                            <li>At the time of payout, the worker is confronted with immutable digital proof of their advances.</li>
                            <li>Automated month-end net payable reports take all piece-rate and advance deductions into account perfectly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800" className="ind-vis-image" alt="Worker duplicate checks" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Contractors</span> Reject Paper Logs</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Financial Leakage Area</th>
                                    <th>The Old Reality</th>
                                    <th className="highlight-col">The Haajri Advantage</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Disputed Invoices</td>
                                    <td className="bad">Client cuts 10% automatically</td>
                                    <td className="good">Client pays 100% exactly against proof</td>
                                </tr>
                                <tr>
                                    <td>Data Dependency</td>
                                    <td className="bad">You depend on the client's HR reports</td>
                                    <td className="good">Your supervisor tracks data independently</td>
                                </tr>
                                <tr>
                                    <td>Proxy Attendance</td>
                                    <td className="bad">Your own workers fake attendance to rob you</td>
                                    <td className="good">Face Liveness prevents cheating</td>
                                </tr>
                                <tr>
                                    <td>Multiple Site Management</td>
                                    <td className="bad">Cannot verify if Team A is actually at Plant B</td>
                                    <td className="good">HQ sees all deployments live on maps</td>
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
                        <h4 className="ind-eyebrow">Vendor Toolkit</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Finances</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Piece-Rate Models</h3>
                            <p className="ind-card-desc">Instead of paying daily wage, pay based on output. "50 rupees per ton of steel welded" logged securely directly against their biometric profile.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Attrition Defense</h3>
                            <p className="ind-card-desc">Temp labor vanishes randomly. Haajri gives you data on patterns to predict which worker is likely to abscond next week.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Equipment Checkout</h3>
                            <p className="ind-card-desc">Hold laborers accountable for expensive angle grinders or drills by making them photograph the tool return at end of shift.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">No Power, No Problem</h3>
                            <p className="ind-card-desc">Your supervisor is standing in an empty field structure with zero electricity or WiFi. They can still scan 100 men seamlessly offline.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Site Shifting</h3>
                            <p className="ind-card-desc">Need to move 15 painters from Factory A to Factory B for a 2-day emergency request? Map their location change in 2 clicks.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Labor Demographic Stats</h3>
                            <p className="ind-card-desc">Understand skill segregation. Instantly filter to see how many 'Electricians' vs 'Helpers' you deployed across all your regional operations today.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Central Intelligence</h4>
                        <h2 className="ind-heading">The Director's <span>Dashboard</span></h2>
                        <p className="ind-subtext">Sit in your office and verify that your supervisors are actually deploying the men they claim they are.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Supervisor...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Deployments</div>
                                    <div className="ind-dash-menu-item">Internal Kharchi Overruns</div>
                                    <div className="ind-dash-menu-item">Client Invoice Previews</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: Active Sites</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Deployments</h4><p>420 Men</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing at Client Site</h4><p>12 Workers</p></div>
                                        <div className="ind-d-stat"><h4>Projected Daily Revenue</h4><p>₹ 420,000</p></div>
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
                            "The principal employer used to dock our monthly payouts by almost 12%, claiming our workers were absent during night shifts. By giving our supervisors the Haajri app, we presented the Principal with an immutable geo-tagged face report every month. They couldn't refute it. Our margins skyrocketed instantly."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Sunil Bhardwaj</h4>
                            <p>Managing Partner, Vertex Fabrication Vendors</p>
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
                            <li>Export data easily into formatted sheets ready to hand to strict client auditors.</li>
                            <li>Data isolation guarantees competitors cannot see your workforce scale or payout mechanics.</li>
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
                        <h4 className="ind-eyebrow">Contractor FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">If I operate 10 different sites under 10 different clients, can I manage them all?</div>
                            <div className="ind-faq-a">Yes. You map 10 different Geofences inside your Haajri portal. Assign specific workers to specific fences, and monitor everything globally from your single dashboard.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Do my laborers need their own smartphones to track attendance?</div>
                            <div className="ind-faq-a">No! Your site supervisor uses their own Android smartphone in 'Kiosk Mode' to scan the faces of all 50 laborers daily. The laborers don't need any tech whatsoever.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Are these logs accepted by the principal companies as proof?</div>
                            <div className="ind-faq-a">Absolutely. Because the logs contain facial recognition &gt;99% match scores, tied to unalterable GPS pings, they form ironclad evidence that auditors and principal HR teams cannot reject.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Bulletproof Your Invoices</h2>
                    <p className="ind-cta-desc">Never let a principal employer cut your legitimate margins again.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
