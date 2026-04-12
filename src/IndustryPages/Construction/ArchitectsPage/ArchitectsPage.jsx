import React from 'react';
import '../../SharedIndustry.css';

export default function ArchitectsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200" alt="Architectural Firm" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Architects & Consultants
                    </div>
                    <h1 className="ind-hero-title">
                        Merge Design Truth <br /> With <span>Field Execution</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Bridge the gap between your pristine AC design studios and the chaotic mud of the construction site. Tie visual evidence of design completion directly to contractor attendance.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Connect Studio to Site</button>
                        <button className="ind-btn-outline">View Architect Tools</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Used By Leading Architecture Studios</div>
                <div className="ind-logos">
                    <span className="logo-txt">HAFEEZ CONTRACTOR</span>
                    <span className="logo-txt">GENSLER</span>
                    <span className="logo-txt">HOK</span>
                    <span className="logo-txt">SOM</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Architects design brilliant facades, but when it's time to execute, contractors claim the work is done without actually being present on site for the required hours. <strong>You approve bills based on blurry WhatsApp photos sent by the vendor.</strong> Haajri prevents this by legally binding the physical presence of the workforce with geo-tagged, perfectly clear visual milestone logs.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Geo-Tagged Evidence</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">0</div>
                    <div className="ind-stat-lbl">Proxy Approvals</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Site Sync</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Studio Workflow</h4>
                        <h2 className="ind-heading">How Haajri Bridges <span>The Gap</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">HQ Tracking</h3>
                            <p className="ind-step-desc">
                                Your draftsmen step into the main studio. They use the Haajri mobile app over the office WiFi to check-in, tracking internal design hours securely.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Site Verification</h3>
                            <p className="ind-step-desc">
                                When junior architects visit the site to check the plumbing layout, they punch 'Site Visit' dynamically utilizing their mobile GPS radius.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Visual Sign-Offs</h3>
                            <p className="ind-step-desc">
                                Contractors upload high-resolution photos of the poured slab directly into the system, linked to their attendance, proving the timeline.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Centralized Evidence</h4>
                        <h2 className="ind-heading">No More <span>He-Said, She-Said</span></h2>
                        <p className="ind-subtext">
                            When a client complains that a project is delayed by 3 months, contractors usually blame the architects for "late drawings".
                        </p>
                        <ul className="ind-list">
                            <li>Irrefutable proof of site visits conducted by your team.</li>
                            <li>Proof that contractor workforce was visibly absent during crucial weeks.</li>
                            <li>Time-stamped audit logs that protect your studio from legal claims.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800" className="ind-vis-image" alt="Architects looking at site" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Studio Time Tracking</h4>
                        <h2 className="ind-heading">Protecting Draftsman <span>Burnout</span></h2>
                        <p className="ind-subtext">
                            Architecture firms are notorious for extreme overtime hours resulting in high staff burnout. Haajri helps partners measure exact physical hours spent in the studio.
                        </p>
                        <ul className="ind-list">
                            <li>Auto-calculate overtime for draftsmen pulling all-nighters for pitch meetings.</li>
                            <li>Compensatory Off (Comp-off) logic for weekend client presentations.</li>
                            <li>Granular data to charge clients accurately for 'billable design hours'.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800" className="ind-vis-image" alt="Late night studio" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Studio Management <span>Comparison</span></h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Studio Pain Points</th>
                                    <th>Standard WhatsApp Logs</th>
                                    <th className="highlight-col">Haajri Digital Platform</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Site Visit Tracking</td>
                                    <td className="bad">Cannot verify if they actually went</td>
                                    <td className="good">GPS Geo-Fenced confirmation</td>
                                </tr>
                                <tr>
                                    <td>Contractor Dispute Resolution</td>
                                    <td className="bad">Unstructured emails and arguments</td>
                                    <td className="good">Hard data showing daily labor shortages</td>
                                </tr>
                                <tr>
                                    <td>Draftsman OT Calculation</td>
                                    <td className="bad">Manual trust-based claiming</td>
                                    <td className="good">Automated exact minute calculation</td>
                                </tr>
                                <tr>
                                    <td>Progress Images</td>
                                    <td className="bad">Lost in long chat histories</td>
                                    <td className="good">Structured, sorted, and time-stamped</td>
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
                        <h4 className="ind-eyebrow">Architect Toolkit</h4>
                        <h2 className="ind-heading">Mastering Time & <span>Space</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">📐</div>
                            <h3 className="ind-card-title">Project-Wise Billing</h3>
                            <p className="ind-card-desc">Assign specific draftsmen to 'Project Alpha'. Know exactly how many man-hours were consumed to ensure profitability.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Live Milestone Sync</h3>
                            <p className="ind-card-desc">Force the site contractor to upload a photo of the completed elevation before their attendance register clears for the day.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🛣️</div>
                            <h3 className="ind-card-title">Travel Claims</h3>
                            <p className="ind-card-desc">Junior architects can digitally claim travel reimbursements directly inside the app, attaching metro/cab receipts securely.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Multi-Branch Sync</h3>
                            <p className="ind-card-desc">Manage your Delhi HQ and your Mumbai satellite office from one unified compliance dashboard flawlessly.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔒</div>
                            <h3 className="ind-card-title">Data Silos</h3>
                            <p className="ind-card-desc">Contractors can only see their own labor logs. They cannot access your internal firm's payroll or attendance data.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📅</div>
                            <h3 className="ind-card-title">Leave Management</h3>
                            <p className="ind-card-desc">Approve or reject leave requests from your drafting team with one click. Automatically updates the end-of-month pay cycle.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Studio Director View</h4>
                        <h2 className="ind-heading">Your Firm At A <span>Glance</span></h2>
                        <p className="ind-subtext">See exactly where your expensive architectural talent is deployed today.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search Employee...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Studio Attendance</div>
                                    <div className="ind-dash-menu-item">Site Visits Today</div>
                                    <div className="ind-dash-menu-item">Leave Requests</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Today's Deployment</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Studio Headcount</h4><p>24</p></div>
                                        <div className="ind-d-stat"><h4>On Field/Site Visits</h4><p>8</p></div>
                                        <div className="ind-d-stat warning"><h4>Absent / Unplanned</h4><p>2</p></div>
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
                            "Our studio engineers used to complain about not getting paid for weekend client presentations because emails would get lost. Now, Haajri's comp-off and overtime rules ensure absolute transparency. Plus, holding contractors accountable using the photo-audit logs has been a game-changer for our reputation."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Neha Khanna</h4>
                            <p>Principal Architect, NK Design Studios</p>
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
                            We understand you handle massive, confidential multi-crore project details. Haajri utilizes cryptographic hashing for all data.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data easily to clear internal audits.</li>
                            <li>Role-Based Access Control meaning junior staff cannot access payroll data.</li>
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
                        <h4 className="ind-eyebrow">Architect FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Does this require physical biometric machines inside our premium studio?</div>
                            <div className="ind-faq-a">No. You can completely rely on the mobile-app Geofencing option. Your draftsmen just check in using their own smartphones when they enter the office radius. It keeps your studio aesthetics clean.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we track multiple random site visits in one single day?</div>
                            <div className="ind-faq-a">Yes, an architect can "Punch In" at Site A in the morning, "Punch Out" an hour later, and then "Punch In" at Site B in the afternoon. The system maps all timestamps logically.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Are the timestamped site photos acceptable as proof in contractor disputes?</div>
                            <div className="ind-faq-a">Absolutely. All photos are natively tagged with coordinates and unalterable server timestamps, providing highly reliable evidence of site status.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Design Operations</h2>
                    <p className="ind-cta-desc">Protect your studio's profitability by ensuring time and field work are tracked immutably.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
