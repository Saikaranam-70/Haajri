import React from 'react';
import '../../SharedIndustry.css';

export default function ShowroomNetworksPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200" alt="Retail Showroom" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Showroom Networks
                    </div>
                    <h1 className="ind-hero-title">
                        Stop Losing Sales Due to <br /><span>Absent Floor Staff</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Manage your retail store network centrally. Track roaming sales executives, enforce showroom opening times, and link shift attendance directly to commission payouts.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Centralize Attendance</button>
                        <button className="ind-btn-outline">Watch Live Demo</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Trusted By Leading Retail Chains</div>
                <div className="ind-logos">
                    <span className="logo-txt">RELIANCE DIGITAL</span>
                    <span className="logo-txt">CROMA</span>
                    <span className="logo-txt">PANTALOONS</span>
                    <span className="logo-txt">KALYAN JEWELLERS</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    Running a network of retail showrooms is a logistical nightmare. <strong>Store managers frequently collude with floor staff, manipulating manual attendances to hide late arrivals. You have roaming brand promoters visiting different malls daily, making verification impossible.</strong> By the end of the month, you are paying full salaries to phantom employees, and missing out on crucial weekend sales because the flagship store opened 45 minutes late.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Store Opening Audit</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Buddy Punching</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Roaming Sales Tracking</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Retail Workflow</h4>
                        <h2 className="ind-heading">How Haajri Secures Your <span>Stores</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Geo-Fenced Clock Ins</h3>
                            <p className="ind-step-desc">
                                Sales executives arrive at the mall. They open the Haajri app on their phones. It verifies they are physically inside the store's GPS perimeter and snaps a verification selfie in uniform.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Roaming Verifications</h3>
                            <p className="ind-step-desc">
                                Brand promoters visiting 3 different multi-brand outlets in a day log GPS-verified stops. You know exactly what time they entered and left each client location.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Payroll Rules</h3>
                            <p className="ind-step-desc">
                                The AI docks half-days automatically for late arrivals, processes weekend overtime rates, and calculates the final month-end salary seamlessly connected to store KPIs.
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
                        <h2 className="ind-heading">Manage Distributed <span>Outlets</span></h2>
                        <p className="ind-subtext">
                            You sit at the head office, but you have 40 showrooms spread across 5 cities. By the time HR receives manual registers, the data is useless.
                        </p>
                        <ul className="ind-list">
                            <li>View a live dashboard every morning at 10 AM showing exactly which stores are understaffed for the day.</li>
                            <li>Instantly transfer a premium salesperson from a slow branch to a busy mall location, tracking the switch natively.</li>
                            <li>Stop relying on WhatsApp groups where managers post fake photos of "on-time" arrivals.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800" className="ind-vis-image" alt="Distributed Showrooms" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Zero Buddy Punching</h4>
                        <h2 className="ind-heading">Defeat <span>Proxy Attendance</span></h2>
                        <p className="ind-subtext">
                            Card-based swipe systems are terrible for retail. Employees simply swipe the ID cards of their friends who are running 30 minutes late.
                        </p>
                        <ul className="ind-list">
                            <li>Our live-liveness facial recognition ensures only the actual human can punch in.</li>
                            <li>GPS validation ensures they are standing inside the actual showroom, not swiping from the mall parking lot.</li>
                            <li>The system is entirely software-based, requiring zero hardware installation—utilizing the staff's own smartphones seamlessly.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800" className="ind-vis-image" alt="Customer Service" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Retail Giants</span> Reject Biometric Machines</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Retail Leakage Area</th>
                                    <th>The Old Reality (Thumb Scanners)</th>
                                    <th className="highlight-col">The Haajri AI Matrix</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Store Opening Verifications</td>
                                    <td className="bad">Manager says they opened at 10 AM via text</td>
                                    <td className="good">Visual proof & timestamp linked to the first login</td>
                                </tr>
                                <tr>
                                    <td>Proxy Attendance</td>
                                    <td className="bad">Staff swipe cards for late friends</td>
                                    <td className="good">Facial recognition permanently prevents proxying</td>
                                </tr>
                                <tr>
                                    <td>Roster Shifts</td>
                                    <td className="bad">Excel spreadsheets copied manually</td>
                                    <td className="good">Complex rotating shifts managed via dashboard</td>
                                </tr>
                                <tr>
                                    <td>Roaming Sales Execs</td>
                                    <td className="bad">Zero visibility on their mall visits</td>
                                    <td className="good">GPS stamped drop-ins at client locations</td>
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
                        <h4 className="ind-eyebrow">Retail Toolkit</h4>
                        <h2 className="ind-heading">Take Control of <span>Your Chain</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Half-Day Enforcement</h3>
                            <p className="ind-card-desc">Set strict logic. If a cashier arrives 45 minutes past the start shift continuously, dock 50% automatically.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">👕</div>
                            <h3 className="ind-card-title">Uniform Verification</h3>
                            <p className="ind-card-desc">Employees take a selfie to punch in. Visually confirm they are wearing the branded polo shirt, not casual clothes.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Store Opening Photo</h3>
                            <p className="ind-card-desc">Mandate the manager to snap a picture of the fully unlocked, clean store before the system allows anyone else to log in.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Multiple Shift Profiles</h3>
                            <p className="ind-card-desc">Handle complex retail rosters: Morning Shifts, Break Shifts, Night Shifts, and Weekday-Off substitutions natively.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Zero Hardware Kiosk</h3>
                            <p className="ind-card-desc">Don't want them using personal phones? Mount a single basic tablet at the staff breakroom entrance that functions as a master scanner.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Overtime Integrations</h3>
                            <p className="ind-card-desc">During festive season rushes, seamlessly calculate heavy overtime multipliers without manual calculator errors by HR.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Central Intelligence</h4>
                        <h2 className="ind-heading">HQ <span>Dashboard</span></h2>
                        <p className="ind-subtext">The entire operation lives on your monitor. See exactly which stores are late.</p>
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
                                    <div className="ind-dash-menu-item active">Store Attendance Feed</div>
                                    <div className="ind-dash-menu-item">Roaming Staff GPS</div>
                                    <div className="ind-dash-menu-item">Overtime Computations</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Regional Map: All Outlets</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Staff Present</h4><p>420 Personnel</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing Discrepancies</h4><p>12 Associates</p></div>
                                        <div className="ind-d-stat"><h4>Stores Opened Late</h4><p>3 Branches</p></div>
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
                            "Managing 15 jewelry showrooms meant we always had phantom employees who never actually stood on the floor. Within one week of deploying Haajri's geo-fenced facial recognition, our HR discovered an 18% discrepancy in the hours that managers claimed were worked. It pays for itself instantly."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Neha Kapoor</h4>
                            <p>VP Operations, Elite Jewelers Network</p>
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
                            <li>Export data directly into HRMS systems (GreytHR, Keka, etc) via our open API webhook ecosystem.</li>
                            <li>Role-based access ensures branch managers only see data for their specific store, not the entire chain.</li>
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
                            <div className="ind-faq-q">Can employees fake their GPS location to punch in from home?</div>
                            <div className="ind-faq-a">No. Our mobile apps utilize anti-spoofing algorithms that detect mock location apps and block attendance marking immediately.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can it handle multiple deductions and bonuses based on sales?</div>
                            <div className="ind-faq-a">Yes. You can add infinite custom variables to the payroll output before exporting the salary file for the month.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happened to the traditional fingerprint machines in retail?</div>
                            <div className="ind-faq-a">They belong in the past. They cannot verify that the store actually opened, they cannot track roaming executives, and they break down constantly. Haajri solves all of this natively.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Upgrade Your Chain Ops</h2>
                    <p className="ind-cta-desc">Throw away the manual registers. Centralize your retail workforce globally.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
