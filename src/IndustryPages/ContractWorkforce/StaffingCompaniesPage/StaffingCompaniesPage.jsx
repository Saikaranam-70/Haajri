import React from 'react';
import '../../SharedIndustry.css';

export default function StaffingCompaniesPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200" alt="Staffing Placements" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Staffing & Placement Agencies
                    </div>
                    <h1 className="ind-hero-title">
                        Track Placements <br /><span>Everywhere</span>
                    </h1>
                    <p className="ind-hero-desc">
                        You deploy 10,000 temp-staff members across 200 different client corporate offices. How do you know who actually showed up? Automate your billing cycle with biometric truth.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Automate Temp Payroll</button>
                        <button className="ind-btn-outline">Watch Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Powering Giant Staffing Firms</div>
                <div className="ind-logos">
                    <span className="logo-txt">QUESS CORP</span>
                    <span className="logo-txt">TEAMLEASE</span>
                    <span className="logo-txt">RANDSTAD</span>
                    <span className="logo-txt">MANPOWER GROUP</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    As a staffing agency, you only make money when your deployed candidates physically show up to the client's office. But client HR departments are painfully slow at sharing monthly attendance logs. <strong>This delay forces you to delay salary payouts, destroying candidate trust and escalating your attrition rate.</strong> Haajri gives YOU an independent tracking mechanism, completely bypassing the client's HR bottleneck.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Client Dependency for Logs</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Attrition Prediction</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">1 Day</div>
                    <div className="ind-stat-lbl">Month-End Payroll Closure</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Agency Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures <span>Deployments</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Client Geo-Mapping</h3>
                            <p className="ind-step-desc">
                                When you win a contract to supply 50 staff to 'HDFC Bank', map a digital geofence around that specific HDFC branch from your HQ.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Independent Scanning</h3>
                            <p className="ind-step-desc">
                                Your placed candidates use their own smartphone to take a selfie when they reach the client's gate. It securely records their presence directly into YOUR database.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Instant Invoicing</h3>
                            <p className="ind-step-desc">
                                On the 1st of the month, generate an irrefutable PDF proving exact hours worked. Send it to the client for immediate payment processing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Attrition Defense</h4>
                        <h2 className="ind-heading">Predict <span>Absconders</span></h2>
                        <p className="ind-subtext">
                            In staffing, a worker disappearing without notice damages your SLA reputation with the client. Haajri's AI tracks behavioral attendance patterns rapidly.
                        </p>
                        <ul className="ind-list">
                            <li>Dashboards instantly flag "Candidate X missed 3 shifts consecutively."</li>
                            <li>Early warnings trigger your recruiters to immediately deploy a replacement before the client complains.</li>
                            <li>Maintains your 99% fulfillment rate SLA perfectly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800" className="ind-vis-image" alt="HR Dashboards" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Sub-Contracting</h4>
                        <h2 className="ind-heading">Multi-Vendor <span>Syndicates</span></h2>
                        <p className="ind-subtext">
                            Mega agencies often farm out 20% of their quotas to smaller local agencies. Tracking who belongs to who becomes a reconciliation nightmare.
                        </p>
                        <ul className="ind-list">
                            <li>Create deep hierarchical 'Sub-Vendor' logins on your platform.</li>
                            <li>Local vendors scan their men, but the data flows directly upward into your master billing ledger.</li>
                            <li>Zero confusion on which vendor deserves exactly what payout on the 30th.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800" className="ind-vis-image" alt="Worker duplicate checks" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Agencies</span> Abandon Client Data</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Operations Area</th>
                                    <th>Waiting For Client Logs</th>
                                    <th className="highlight-col">Haajri Independent Face AI</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Payroll Processing Time</td>
                                    <td className="bad">Takes 10-14 days to reconcile</td>
                                    <td className="good">Completed on Day 1 effortlessly</td>
                                </tr>
                                <tr>
                                    <td>Attrition Visibility</td>
                                    <td className="bad">You only find out when the client yells</td>
                                    <td className="good">Instant automated alerts on day 2 of absence</td>
                                </tr>
                                <tr>
                                    <td>Client Margin Disputes</td>
                                    <td className="bad">Client cuts 5% citing "late arrivals"</td>
                                    <td className="good">You combat them with hard GPS log proof</td>
                                </tr>
                                <tr>
                                    <td>Candidate Experience</td>
                                    <td className="bad">Salaries delayed due to client HR</td>
                                    <td className="good">Salaries paid precisely on time, boosting trust</td>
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
                        <h4 className="ind-eyebrow">Agency Toolkit</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Candidates</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Staggered Wage Policies</h3>
                            <p className="ind-card-desc">Assign different internal logic. You bill the client ₹800/shift, but configure Haajri to internally calculate the ₹600/shift payout for the candidate automatically.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Proxy Prevention</h3>
                            <p className="ind-card-desc">Candidates often send their brothers to work on their behalf when sick. Face-Liveness entirely stops this impersonation fraud.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Uniform Checks</h3>
                            <p className="ind-card-desc">Is the provided delivery boy wearing his assigned uniform jacket? Enforce a full-body mandatory morning photo upload.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Geo-Fencing Shifts</h3>
                            <p className="ind-card-desc">If a candidate is mapped to the 'South Mumbai' branch, the app will refuse their punch-in if they accidentally go to the 'North Mumbai' branch.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Zero Client Hardware</h3>
                            <p className="ind-card-desc">You don't need to beg the client for permission to bolt fingerprint machines to their expensive glass doors. It all happens via candidate phones.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Leave Approvals</h3>
                            <p className="ind-card-desc">The candidate applies for sick leave directly in Haajri. Your internal operations team approves it, keeping your own ledgers totally clean.</p>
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
                        <p className="ind-subtext">View your entire candidate deployed force horizontally across hundreds of distinct companies.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Client SLA...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Live Multi-Client Deployment</div>
                                    <div className="ind-dash-menu-item">Attrition Heatmap</div>
                                    <div className="ind-dash-menu-item">Pending Reimbursements</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Client Aggregate Matrix</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Billed Deployments</h4><p>12,420</p></div>
                                        <div className="ind-d-stat warning"><h4>SLA Dropout Warning</h4><p>114 Missed</p></div>
                                        <div className="ind-d-stat"><h4>Total Gross Margins</h4><p>₹ 42.4M</p></div>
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
                            "We deploy over 8,000 temp staff to retail stores globally. Reconciling their hours at month-end used to take a dedicated team of 20 HR personnel almost 14 days. By equipping our candidates with the Haajri mobile app, the entire payroll cycle collapsed to a single button click. Our candidates love getting paid perfectly on the 1st of every month."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Sandeep R.</h4>
                            <p>VP Operations, Peak Staffing Solutions</p>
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
                            Protect your business data. Haajri utilizes cryptographic hashing for all biometric data, keeping your candidate network secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data easily into formatted sheets ready to push directly into greyHR or Workday.</li>
                            <li>Data isolation guarantees competitors cannot scrape your active candidate deployment numbers.</li>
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
                        <h4 className="ind-eyebrow">Agency FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we block a candidate from punching out if they leave early?</div>
                            <div className="ind-faq-a">Yes. You can enforce rules whereby early punch-outs either are completely blocked (require manager override), or automatically flag a 'Half Day' salary deduction.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happens when someone deletes the app to fake GPS location?</div>
                            <div className="ind-faq-a">Haajri incorporates hardcore cyber-security SDKs. It binds strictly to the device IMEI, detects mock-GPS software instantly, and blocks rooting attempts. The data is immutable.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the client view our internal markup or profit margins?</div>
                            <div className="ind-faq-a">No! The client is only sent the external 'Invoice Hours'. Your internal portal dictates the actual backend pay structures completely invisibly.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Bulletproof Your Invoices</h2>
                    <p className="ind-cta-desc">Never let a client employer cut your legitimate margins again. Process payroll perfectly on day one.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
