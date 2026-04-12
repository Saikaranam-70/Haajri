import React from 'react';
import '../../SharedIndustry.css';

export default function PlantOperationsPage() {
    return (
        <div className="ind-page">
            {/* ── HERO ── */}
            <section className="ind-hero">
                <div className="ind-hero-bg">
                    <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200" alt="Heavy Plant Operations" />
                    <div className="ind-hero-overlay" />
                </div>
                <div className="ind-hero-content">
                    <div className="ind-badge">
                        <span className="dot" /> Heavy Plant Operations
                    </div>
                    <h1 className="ind-hero-title">
                        Enforce Rigorous <br /><span>Safety & Compliance</span>
                    </h1>
                    <p className="ind-hero-desc">
                        In chemical processing and steel plants, an unaccounted worker is a major liability. Secure perimeter access strictly to highly-skilled, inducted professionals utilizing edge-computing face analytics.
                    </p>
                    <div className="ind-hero-actions">
                        <button className="ind-btn-primary">Secure Plant Access</button>
                        <button className="ind-btn-outline">Watch Compliance Flow</button>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <div className="ind-trust-strip">
                <div className="ind-trust-title">Trusted By Heavy Industries</div>
                <div className="ind-logos">
                    <span className="logo-txt">JSW STEEL</span>
                    <span className="logo-txt">UPL CHEMICALS</span>
                    <span className="logo-txt">HINDALCO</span>
                    <span className="logo-txt">ESSAR</span>
                </div>
            </div>

            {/* ── INTRO / PROBLEM STATEMENT ── */}
            <section className="ind-intro-sec">
                <p className="ind-intro-text">
                    In hyper-hazardous plant operations (Oil, Gas, Steel, Chemicals), letting an unskilled, unaccounted proxy laborer onto the floor isn't just a financial loss—it's a massive legal incident waiting to happen. <strong>Legacy ID cards are swapped between workers constantly.</strong> Haajri replaces physical cards with immutable facial checkpoints, ensuring only fully inducted and certified operators access danger zones.
                </p>
            </section>

            {/* ── STATS ── */}
            <div className="ind-stats-bar">
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Zero</div>
                    <div className="ind-stat-lbl">Proxy Entry Permitted</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">Geo-Lock</div>
                    <div className="ind-stat-lbl">Hazard Zone Perimeter</div>
                </div>
                <div className="ind-stat-item">
                    <div className="ind-stat-val">100%</div>
                    <div className="ind-stat-lbl">Skill-Based Verification</div>
                </div>
            </div>

            {/* ── PIPELINE STEPS ── */}
            <section className="ind-steps-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Safety Protocol</h4>
                        <h2 className="ind-heading">How Haajri Secures <span>The Perimeter</span></h2>
                    </div>
                    <div className="ind-steps-grid">
                        <div className="ind-step-card">
                            <div className="ind-step-num">1</div>
                            <h3 className="ind-step-title">Safety Induction Tagging</h3>
                            <p className="ind-step-desc">
                                During HR onboarding, a worker's Face ID is explicitly tagged with their Safety Induction Expiry Date and Skill Category (e.g. Boiler Operator vs Helper).
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">2</div>
                            <h3 className="ind-step-title">Zonal Flap Barriers</h3>
                            <p className="ind-step-desc">
                                When the worker attempts to enter "Boiler Room B", the facial scanner checks their identity against their safety certification dynamically.
                            </p>
                        </div>
                        <div className="ind-step-card">
                            <div className="ind-step-num">3</div>
                            <h3 className="ind-step-title">Automated Blockades</h3>
                            <p className="ind-step-desc">
                                If their safety certification expired yesterday, or they are just a 'Helper', the camera recognizes them but refuses to open the turnstile gate.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SPLIT 1 ── */}
            <section className="ind-section">
                <div className="ind-container ind-split">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Emergency Evacuation</h4>
                        <h2 className="ind-heading">Live <span>Muster Roles</span></h2>
                        <p className="ind-subtext">
                            If a fire alarm trips in Plant Sector 4, commanders must know exactly how many human beings are currently standing inside that sector to initiate rescue ops.
                        </p>
                        <ul className="ind-list">
                            <li>Generates an instant, mathematically perfect list of every soul inside the facility at any given second.</li>
                            <li>Replaces chaotic manual guard registers that are useless during a crisis.</li>
                            <li>Allows zone-wise headcount extraction from the mobile dashboard immediately.</li>
                        </ul>
                    </div>
                    <div className="ind-split-vis">
                        <img src="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?q=80&w=800" className="ind-vis-image" alt="Plant Muster Roll Tracking" />
                    </div>
                </div>
            </section>

            {/* ── SPLIT 2 (REVERSE) ── */}
            <section className="ind-section alt">
                <div className="ind-container ind-split reverse">
                    <div className="ind-split-txt">
                        <h4 className="ind-eyebrow">Contractor Blacklisting</h4>
                        <h2 className="ind-heading">Prevent Toxic <span>Recycling</span></h2>
                        <p className="ind-subtext">
                            If you fire a disruptive union worker under Contractor A today, Contractor B will try to quietly re-hire him to work on the exact same plant floor tomorrow.
                        </p>
                        <ul className="ind-list">
                            <li>Centralized facial registry across all sub-vendors prevents blacklisted labor from re-entering under new aliases.</li>
                            <li>Immediate alerts sent to Plant HR if a barred individual attempts a kiosk scan.</li>
                            <li>Ensures rogue elements are kept permanently off your hazardous floors.</li>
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
                        <h4 className="ind-eyebrow">The Cost of Danger</h4>
                        <h2 className="ind-heading">Why <span>Plant Operators</span> Eliminate RFID</h2>
                    </div>
                    <div className="ind-comparison-table-wrapper">
                        <table className="ind-comparison-table">
                            <thead>
                                <tr>
                                    <th>Security Vulnerability</th>
                                    <th>Legacy RFID / Smart Cards</th>
                                    <th className="highlight-col">Haajri Guard AI</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Proxy Entrances</td>
                                    <td className="bad">Cards easily passed back through fences</td>
                                    <td className="good">Impossible to pass a Face through a fence</td>
                                </tr>
                                <tr>
                                    <td>Lost Card Disruption</td>
                                    <td className="bad">Worker loses shift, HR reprints card</td>
                                    <td className="good">Face is carried everywhere automatically</td>
                                </tr>
                                <tr>
                                    <td>Certification Checking</td>
                                    <td className="bad">Static printed cards out-of-date instantly</td>
                                    <td className="good">Live DB check on every single gate scan</td>
                                </tr>
                                <tr>
                                    <td>Emergency List Fetching</td>
                                    <td className="bad">No live tracking capability</td>
                                    <td className="good">Instant headcount generation via mobile</td>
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
                        <h4 className="ind-eyebrow">Heavy Industry Toolkit</h4>
                        <h2 className="ind-heading">Extreme <span>Customization</span></h2>
                    </div>
                    <div className="ind-grid">
                        <div className="ind-card">
                            <div className="ind-icon">💸</div>
                            <h3 className="ind-card-title">Hazard Pay Tracking</h3>
                            <p className="ind-card-desc">Automatically trigger a 1.2x multiplier to hourly wages for workers who punch in to specific deep-level hazardous zones.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🛠️</div>
                            <h3 className="ind-card-title">Machinery Handover</h3>
                            <p className="ind-card-desc">Enforce a rule where forklift operators must upload a photo of the returned key before their checkout punch is accepted.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📸</div>
                            <h3 className="ind-card-title">PPE Detection</h3>
                            <p className="ind-card-desc">AI scanning logic ensures the worker is physically wearing their safety helmet inside the frame before granting entry.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🔌</div>
                            <h3 className="ind-card-title">Explosion Proof Hardware</h3>
                            <p className="ind-card-desc">Connect our API software to intrinsically safe (ATEX certified) biometric readers required inside volatile chemical zones.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">🌐</div>
                            <h3 className="ind-card-title">Multi-Language Voice</h3>
                            <p className="ind-card-desc">Kiosks state "Access Denied - Expired Safety Card" in local vernacular so laborers understand exactly why they cannot enter.</p>
                        </div>
                        <div className="ind-card">
                            <div className="ind-icon">📊</div>
                            <h3 className="ind-card-title">Compliance Ledgers</h3>
                            <p className="ind-card-desc">Export daily Form-IV registers to satisfy the demands of strict state labor board audits at a moment's notice.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── DASHBOARD MOCKUP ── */}
            <section className="ind-section ind-dash-preview-sec">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Macro Visibility</h4>
                        <h2 className="ind-heading">Command The <span>Entire Facility</span></h2>
                        <p className="ind-subtext">The operations team watches movements globally, predicting overtime overruns before they hit the payroll desk.</p>
                    </div>
                    <div className="ind-dashboard-wrap">
                        <div className="ind-dashboard-ui">
                            <div className="ind-dash-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <div className="ind-dash-search">Search by Zone ID...</div>
                            </div>
                            <div className="ind-dash-body">
                                <div className="ind-dash-sidebar">
                                    <div className="ind-dash-menu-item active">Safety Violations</div>
                                    <div className="ind-dash-menu-item">Live Occupancy Metrics</div>
                                    <div className="ind-dash-menu-item">Contractor Payouts</div>
                                </div>
                                <div className="ind-dash-content">
                                    <h2>Control Room: Block 4</h2>
                                    <div className="ind-dash-stats">
                                        <div className="ind-d-stat"><h4>Total Inside Plant</h4><p>8,202</p></div>
                                        <div className="ind-d-stat warning"><h4>Blocked Entries Today</h4><p>114</p></div>
                                        <div className="ind-d-stat warning"><h4>Expired Certifications</h4><p>23 Flags</p></div>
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
                            "In a chemical processing plant, our biggest fear was untrained proxies operating highly pressurized lines. By integrating Haajri's skill-matrix into the gate turnstiles, we ensured that the person walking into Sector G was mathematically proven to be the certified operator we hired. It practically eliminated our liability risks."
                        </p>
                        <div className="ind-quote-author">
                            <h4>Prakash Iyer</h4>
                            <p>Director of Safety Operations, IndoChem Industries</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="ind-section alt">
                <div className="ind-container">
                    <div className="ind-section-header">
                        <h4 className="ind-eyebrow">Operations FAQs</h4>
                        <h2 className="ind-heading">Commonly Asked <span>Questions</span></h2>
                    </div>
                    <div className="ind-faq-list">
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can we define custom rules where arrival after 8:30 AM deducts 0.25 days of salary?</div>
                            <div className="ind-faq-a">Yes. The Policy Engine is built exactly for this. You can define tiered lateness penalties. E.g., 5-15 mins late = grace. 16-30 mins = quarter deduction.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">How does Haajri handle continuous night shifts without creating date errors?</div>
                            <div className="ind-faq-a">Haajri possesses an intelligent shift-overlap algorithm. If a guy punches in at 10 PM and leaves at 6 AM, Haajri maps those hours entirely to the entry-date's shift, rather than splitting it arbitrarily at midnight like legacy systems do.</div>
                        </div>
                        <div className="ind-faq-item">
                            <div className="ind-faq-q">Can the flap barriers open if the worker is not assigned to the current shift?</div>
                            <div className="ind-faq-a">No. If a Shift B worker tries to enter during Shift A, the Face AI recognizes him but the engine's logical layer rejects his entry, refusing to trigger the relay.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── MEGA CTA ── */}
            <section className="ind-cta mega">
                <div className="ind-cta-box">
                    <h2 className="ind-cta-title">Build Smarter, Secure Tighter</h2>
                    <p className="ind-cta-desc">Integrate Haajri today and watch your uncertified access risks drop to zero.</p>
                    <div className="ind-cta-form">
                        <input type="text" placeholder="Enter Work Email" className="ind-input" />
                        <button className="ind-btn-primary">Book Consultation</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
