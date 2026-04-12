import React from 'react';
import '../../SharedIndustry.css';

export default function WarehouseTeamsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200" alt="Warehouse Operations" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Warehouse & Logistics Teams
                    </div>
                    <h1 className="ind-hero-title">
                        Stop Bleeding Payroll in <br /><span>Fulfillment Centers</span>
                    </h1>
                    <p className="ind-hero-desc">
                        Warehouses are notorious for 'buddy-punching' and unsanctioned breaks that destroy picking speeds. Automate shift adherence for hundreds of loaders and pickers instantaneously via Face AI.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Optimize Picking Teams</button>
                        <button className="ind-btn-outline">Calculate Lost Labor</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Moving Millions of SKUs Daily</div>
                <div className="ind-logos">
                    <span className="logo-txt">DELHIVERY</span>
                    <span className="logo-txt">BLUEDART</span>
                    <span className="logo-txt">FLIPKART SUPPLY</span>
                    <span className="logo-txt">MAERSK</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    In a 300,000 sq ft logistics hub, managing the continuous ins-and-outs of temp workers, loaders, and forklift drivers is pure chaos. <strong>If 50 workers take an undocumented 25-minute extra break daily, you lose thousands of man-hours per month.</strong> Haajri's centralized AI kiosks enforce strict physical presence, preventing time-theft and ensuring your fulfillment metrics aren't compromised by ghost laborers.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Time-Theft Blocked</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Buddy-Punching Scams</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Real-Time</div>
                    <div className="ind-stat-lbl">Hub Deployment Tracking</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Warehouse Workflow</h4>
                        <h2 className="ind-heading">How Haajri Controls <span>Fulfillment</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Hub Mapping</h3>
                            <p className="ind-step-desc">
                                Warehouse managers map out internal zones (Dock A, Cold Storage B) so that specific temp-laborers can only punch in at their designated sector's tablet.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Rapid Throughput Kiosks</h3>
                            <p className="ind-step-desc">
                                Loaders simply walk past the wall-mounted iPad. The 102-point AI maps their face from 3 meters away, marking them "In-Shift" without breaking their walking stride.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Break Intercepts</h3>
                            <p className="ind-step-desc">
                                When laborers exit to the smoking zone, they scan out. If they stay outside for 45 minutes instead of the allotted 15, the system auto-deducts their wages dynamically.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 (DEEP DIVE TEXT + IMG) ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Stop "Buddy-Punching"</h4>
                        <h2 className="ind-heading">Eradicate Time <span>Theft</span></h2>
                        <p className="ind-subtext">
                            Workers handing smart-cards to their friends to punch them in while they sleep in the truck is the oldest trick in logistics. Haajri destroys this immediately.
                        </p>
                        <ul className="ind-list">
                            <li>100% Liveness Detection ensures they cannot show a photo on a phone to the camera.</li>
                            <li>Instantly flags duplicate identity attempts across different warehouse doors.</li>
                            <li>Guarantees that when your ledger says 400 people are inside, there are exactly 400 heartbeats inside.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?q=80&w=800" className="ind-vis-image" alt="Worker checking boxes" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Delivery Partner Sync</h4>
                        <h2 className="ind-heading">Track Floating <span>Delivery Agents</span></h2>
                        <p className="ind-subtext">
                            Last-mile delivery partners don't stay in the warehouse. They enter, pick up parcels, and spend 10 hours on the road. Standard turnstiles are useless for them.
                        </p>
                        <ul className="ind-list">
                            <li>Agents use the Haajri mobile app. It forces them to punch in *only* when their GPS radius hits the warehouse loading dock perfectly.</li>
                            <li>End-of-day checkout can be geo-fenced to either return to the warehouse, or simply done dynamically at their last parcel drop location.</li>
                            <li>Seamlessly blends fixed Kiosk data (packers) with remote Mobile data (drivers) into one unified HQ dashboard.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&w=800" className="ind-vis-image" alt="Delivery Agent" />
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section className="ind-section">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">The Cost of Ignorance</h4>
                        <h2 className="ind-heading">Why <span>Logistics Hubs</span> Switch to Haajri</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Fulfillment Operations</th>
                                    <th>Standard Punch Clocks / Cards</th>
                                    <th className="highlight-col">Haajri Face AI System</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Time Theft / Proxy</td>
                                    <td className="bad">Extremely High (&gt;15% wage loss)</td>
                                    <td className="good">Zero (Face binds locally)</td>
                                </tr>
                                <tr>
                                    <td>Peak Hour Shift Throughput</td>
                                    <td className="bad">Slow lines, pushing, and frustration</td>
                                    <td className="good">Walk-through scanning (60/minute)</td>
                                </tr>
                                <tr>
                                    <td>Contractor Dispute Resolution</td>
                                    <td className="bad">Paper trails missing</td>
                                    <td className="good">Unalterable digital audit logs</td>
                                </tr>
                                <tr>
                                    <td>Last-Mile Remote Agents</td>
                                    <td className="bad">Cannot track them after they leave dock</td>
                                    <td className="good">Mobile app with active GPS routing</td>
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
                        <h4 className="ind-eyebrow">Warehouse Toolkit</h4>
                        <h2 className="ind-heading">Scale Up Your <span>Network</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">⏱️</div>
                            <h3 className="ind-card-title">Break Time Limits</h3>
                            <p className="ind-card-desc">When workers step out for lunch, a timer begins. If they exceed 60 minutes, the software directly docks their incoming hourly pay.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🚷</div>
                            <h3 className="ind-card-title">Contractor Portals</h3>
                            <p className="ind-card-desc">Most loaders are hired via manpower agencies. Give the agency their own sub-login to see their workers, while you retain master control.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">Lorry Driver Selfie</h3>
                            <p className="ind-card-desc">Force outsourced long-haul truck drivers to take a selfie when their lorry exits the gate to legally map departure times.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Offline Synchronization</h3>
                            <p className="ind-card-desc">Cold storage units often have thick walls blocking WiFi. The tablets store logs entirely offline and push them when signal restores.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Multi-Hub Deployment</h3>
                            <p className="ind-card-desc">From your laptop in Mumbai HQ, verify if your Chennai sorting facility opened exactly at 6:00 AM unprompted.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Complex OT Logic</h3>
                            <p className="ind-card-desc">Diwali season? Configure rules where any overtime hours worked during festival week are automatically calculated at a 2x rate multiplier.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Supply Chain Vision</h4>
                        <h2 className="ind-heading">The Logistics <span>Dashboard</span></h2>
                        <p className="ind-subtext">Manage temp-labor spikes during heavy sale seasons globally without leaving the HQ.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search Facility ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Current Shift Matrix</div>
                                    <div className="ind-dash-menu-item">Temp Labor Payouts</div>
                                    <div className="ind-dash-menu-item">Time Theft Reports</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Facility: Pune Central Hub</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Active Shift Loaders</h4><p>845</p></div>
                                        <div className="ind-d-stat"><h4>On Authorized Break</h4><p>42</p></div>
                                        <div className="ind-d-stat warning"><h4>Missing Discrepancies</h4><p>7</p></div>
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
                            "During the Big Billion Days sale, we ingest almost 2,000 temporary laborers per hub. Manually entering their shifts was causing a payroll nightmare. By switching to Haajri's Kiosk tablets, we onboarded a thousand temp workers in two days and our payroll accuracy went up to exactly 100%."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Kunal Desai</h4>
                            <p>Head of Regional Logistics, SwiftCart India</p>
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
                            Logistics moves fast, but data protection cannot be compromised. Haajri utilizes cryptographic hashing for all biometric data, keeping your network secure.
                        </p>
                        <ul className="ind-list">
                            <li>ISO 27001 & SOC-2 Type II Compliant Architecture.</li>
                            <li>Export data easily to clear internal audits.</li>
                            <li>API hooks let you export labor presence directly into your overarching warehouse management system (WMS).</li>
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
                        <h4 className="ind-eyebrow">Warehouse FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">During shift changes, 500 men rush the gate. Will this system choke?</div>
                            <div className="ind-faq-a">Not at all. We employ a 'Walk-Through' design where tablets are hooked up to flap barriers. Verification takes 50 milliseconds. A single gate can process 60-80 workers per minute effortlessly.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Most of our loaders are from 3rd-party manpower contractors. Can we isolate their billing?</div>
                            <div className="ind-faq-a">Yes. Every worker's Face ID is linked to their respective 'Vendor Name' during onboarding. The dashboard filters payroll calculations strictly by vendor so you know exactly which contractor to pay.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">What happens if a worker leaves their phone at home?</div>
                            <div className="ind-faq-a">The warehouse floor workers do not need their own phones. They use the stationary tablet Kiosks mounted on the walls everywhere to scan their faces.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Optimize Your Fulfillment Center</h2>
                    <p className="ind-cta-desc">Stop paying for ghost labor and phantom overtime hours today.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
