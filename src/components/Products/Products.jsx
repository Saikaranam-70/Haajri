import { useState } from "react";
import "./ProductAccordion.css";

// product images
import hcmImg  from "../../assets/Dummy/hcm.webp";
import pwmImg  from "../../assets/Dummy/hcm.webp";
import taImg   from "../../assets/Dummy/hcm.webp";

// scale section images — swap at 1500
import scaleImg1 from "../../assets/Dummy/mi.webp";  // ≤ 1500
import scaleImg2 from "../../assets/Dummy/final-ne.webp";  // > 1500

const PRODUCTS = [
  {
    id: "hcm",
    icon: "⊞",
    title: "Human Capital Management",
    desc: "A comprehensive HR tech suite to help you leverage data, processes, and insights to create seamless employee experiences.",
    badge: "Powered by AI ✦",
    image: hcmImg,
    features: [
      ["Recruit", "Performance"],
      ["Onboarding", "Learning"],
      ["Core HR", "Career and Skills"],
      ["Payroll", "Succession Planning"],
      ["Leave and Attendance", ""],
    ],
  },
  {
    id: "pwm",
    icon: "◈",
    title: "Payroll and Workforce Management",
    desc: "End-to-end payroll processing with compliance, automation, and real-time workforce analytics built in.",
    badge: null,
    image: pwmImg,
    features: [
      ["Payroll Processing", "Compliance Engine"],
      ["Shift Management", "Overtime Control"],
      ["Contractor Payroll", "Tax Filing"],
    ],
  },
  {
    id: "ta",
    icon: "✦",
    title: "Talent Acquisition",
    desc: "AI-powered hiring from job creation to offer rollout — faster, smarter, and bias-free.",
    badge: null,
    image: taImg,
    features: [
      ["Job Requisition", "AI Screening"],
      ["Interview Scheduling", "Offer Management"],
      ["Candidate Portal", "Analytics"],
    ],
  },
];

const SIZE_RANGES = [
  { max: 500,  label: "Simplified HR management that supports your expansion — no complexity, just results." },
  { max: 1500, label: "Scalable HR workflows built for growing mid-size teams with compliance built in." },
  { max: 3000, label: "Enterprise-grade tools for large orgs — multi-location, multi-entity, fully automated." },
  { max: 5000, label: "Full-suite HCM for global enterprises with advanced analytics and AI-driven insights." },
];

function getDesc(val) {
  return SIZE_RANGES.find(r => val <= r.max)?.label || SIZE_RANGES[SIZE_RANGES.length - 1].label;
}

export default function ProductAccordion() {
  const [open,      setOpen]      = useState("hcm");
  const [employees, setEmployees] = useState(870);

  const activeProduct = PRODUCTS.find(p => p.id === open);
  const scaleImg      = employees > 1500 ? scaleImg2 : scaleImg1;

  return (
    <section className="pa-section">

        {/* ══ SECTION HEADER ══ */}
<div className="pa-header">
  <span className="pa-header-eyebrow">OUR PRODUCTS</span>
  <h2 className="pa-header-title">
    Experience the Power of <span className="pa-header-accent">One</span>
    {/* <span className="pa-header-dots"> ....</span> */}
  </h2>
</div>

      {/* ══ ACCORDION + IMAGE ══ */}
      <div className="pa-inner">

        {/* LEFT */}
        <div className="pa-left">
          {PRODUCTS.map(product => (
            <div
              key={product.id}
              className={`pa-item${open === product.id ? " pa-item-open" : ""}`}
            >
              <button
                className="pa-item-header"
                onClick={() => setOpen(open === product.id ? null : product.id)}
              >
                <div className="pa-item-title-row">
                  <span className="pa-item-icon">{product.icon}</span>
                  <span className="pa-item-title">{product.title}</span>
                </div>
                <span className={`pa-item-chevron${open === product.id ? " open" : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

              <div className="pa-item-body">
                {product.badge && <span className="pa-badge">{product.badge}</span>}
                <p className="pa-item-desc">{product.desc}</p>
                <ul className="pa-features">
                  {product.features.map(([left, right], i) => (
                    <li key={i} className="pa-features-row">
                      <span className="pa-feature-item"><span className="pa-bullet" />{left}</span>
                      {right && <span className="pa-feature-item"><span className="pa-bullet" />{right}</span>}
                    </li>
                  ))}
                </ul>
                <button className="pa-learn-btn">Learn More</button>
              </div>
            </div>
          ))}

          <div className="pa-cta-strip">
            <span>One Platform. Infinite Possibilities.</span>
            <a href="#" className="pa-cta-link">Click to see our Product Stack ↗</a>
          </div>
        </div>

        {/* RIGHT — product image */}
        <div className="pa-right">
          {activeProduct && (
            <img
              key={activeProduct.id}
              src={activeProduct.image}
              alt={activeProduct.title}
              className="pa-product-img"
            />
          )}
        </div>
      </div>

      {/* ══ SCALE SECTION ══ */}
      <div className="pa-scale-section">

        <div className="pa-scale-head">
          <h2 className="pa-scale-title">HR Tech That Scales With You</h2>
          <p className="pa-scale-sub">
            From emerging businesses to global enterprises, we've got the right fit for your organization.
          </p>
        </div>

        <div className="pa-scale-body">

          {/* LEFT — slider card */}
          <div className="pa-scale-card">
            <p className="pa-scale-card-label">Select your company size</p>

            <div className="pa-slider-wrap">
              <input
                type="range"
                min={0}
                max={5000}
                step={10}
                value={employees}
                onChange={e => setEmployees(Number(e.target.value))}
                className="pa-slider"
                style={{ "--pct": `${(employees / 5000) * 100}%` }}
              />
              <div className="pa-slider-ends">
                <span>0</span>
                <span>5000</span>
              </div>
              <div className="pa-slider-bubble">
                <span className="pa-bubble-num">{employees.toLocaleString()}</span>
                <span className="pa-bubble-label">Employees</span>
              </div>
            </div>

            <div className="pa-scale-bottom">
              <p className="pa-scale-desc">{getDesc(employees)}</p>
              <button className="pa-learn-btn">Learn More</button>
            </div>
          </div>

          {/* RIGHT — image swaps at 1500 */}
          <div className="pa-scale-img-wrap">
            <img
              key={scaleImg}
              src={scaleImg}
              alt="company scale visual"
              className="pa-scale-img"
            />
          </div>

        </div>
      </div>

    </section>
  );
}