import { useState, useEffect } from "react";
import logo from '../../assets/logo-8-light.svg'

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const STATS = [
  { value: "500+", label: "Companies" },
  { value: "98%", label: "Retention" },
  { value: "3 min", label: "Setup" },
  { value: "24/7", label: "Support" },
];

const TEAM_SIZES = ["1–10", "11–50", "51–200", "200+"];
const INDUSTRIES = ["Manufacturing", "IT & Software", "Retail", "Healthcare", "Construction", "Education", "Other"];

export default function BookADemo() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", teamSize: "", industry: "", message: "",
  });
  const [focused, setFocused] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.company) return;
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1800);
  };

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "#FEFBF0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
      padding: "clamp(16px, 4vw, 48px)",
      boxSizing: "border-box",
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        :root {
          --y1: #F5C518;
          --y2: #E8A800;
          --y3: #FFF0A0;
          --y4: #FDEEA0;
          --dark: #1C1200;
          --mid: #6B4F00;
          --muted: #9B7A20;
          --bg: #FEFBF0;
          --card: #FFFDF5;
          --border: #F0DC80;
          --border2: #E8CC60;
          --shadow: rgba(200,160,0,0.18);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.6; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes successIn {
          0% { opacity: 0; transform: scale(0.85) translateY(20px); }
          70% { transform: scale(1.02) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes checkPop {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes floatLogo {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes hatch {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .demo-card {
          width: 100%;
          max-width: 1080px;
          display: grid;
          grid-template-columns: 420px 1fr;
          border-radius: 32px;
          overflow: hidden;
          background: var(--card);
          border: 1.5px solid var(--border);
          box-shadow: 0 4px 6px var(--shadow), 0 20px 60px rgba(180,130,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset;
          animation: fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) forwards;
          position: relative;
          z-index: 10;
        }

        /* LEFT */
        .demo-left {
          background: linear-gradient(160deg, #FFF8D0 0%, #FFF3A8 40%, #FDEEA0 100%);
          border-right: 1.5px solid var(--border2);
          padding: clamp(20px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          gap: 16px;
          position: relative;
          overflow: hidden;
        }
        .demo-left::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 260px; height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,197,24,0.25) 0%, transparent 70%);
          pointer-events: none;
        }
        .demo-left::after {
          content: '';
          position: absolute;
          bottom: -60px; left: -60px;
          width: 200px; height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,168,0,0.15) 0%, transparent 70%);
          pointer-events: none;
        }

        /* RIGHT */
        .demo-right {
          padding: clamp(20px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: var(--card);
        }

        /* Logo */
        .demo-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .demo-logo-icon {
          width: 46px; height: 46px;
          background: linear-gradient(135deg, #F5C518, #E8A800);
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 14px rgba(232,168,0,0.45), 0 1px 0 rgba(255,255,255,0.6) inset;
          animation: floatLogo 4s ease-in-out infinite;
          flex-shrink: 0;
        }
        .demo-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 26px;
          font-weight: 700;
          color: var(--dark);
          line-height: 1;
          letter-spacing: -0.5px;
        }
        .demo-brand-sub {
          font-family: 'Outfit', sans-serif;
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-top: 2px;
        }
        .demo-badge {
          margin-left: auto;
          padding: 5px 12px;
          background: rgba(245,197,24,0.2);
          border: 1px solid rgba(232,168,0,0.4);
          border-radius: 20px;
          font-size: 9px;
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--mid);
        }

        /* Headline */
        .demo-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 700;
          color: var(--dark);
          line-height: 1.15;
          letter-spacing: -0.5px;
        }
        .demo-headline span {
          background: linear-gradient(135deg, #C88000, #E8A800, #F5C518);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .demo-subheadline {
          font-family: 'Outfit', sans-serif;
          font-size: 12px;
          font-weight: 300;
          color: var(--muted);
          line-height: 1.65;
          margin-top: 6px;
        }

        /* Stats */
        .demo-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .demo-stat {
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(232,168,0,0.25);
          border-radius: 10px;
          padding: 9px 6px;
          text-align: center;
          transition: all 0.22s ease;
          cursor: default;
          backdrop-filter: blur(4px);
        }
        .demo-stat:hover {
          background: rgba(255,255,255,0.9);
          border-color: rgba(232,168,0,0.5);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(200,140,0,0.12);
        }
        .demo-stat-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--dark);
        }
        .demo-stat-lbl {
          font-family: 'Outfit', sans-serif;
          font-size: 8.5px;
          color: var(--muted);
          letter-spacing: 0.4px;
          margin-top: 1px;
        }

        /* Divider */
        .demo-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border2), transparent);
          opacity: 0.6;
        }

        /* Socials */
        .demo-socials-label {
          font-family: 'Outfit', sans-serif;
          font-size: 9px;
          font-weight: 700;
          color: var(--muted);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .demo-socials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }
        .demo-social-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 11px;
          background: rgba(255,255,255,0.5);
          border: 1px solid rgba(232,168,0,0.25);
          border-radius: 9px;
          color: var(--mid);
          text-decoration: none;
          font-size: 11.5px;
          font-family: 'Outfit', sans-serif;
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .demo-social-btn:hover {
          background: rgba(245,197,24,0.15);
          border-color: var(--y2);
          color: var(--dark);
          transform: translateX(3px);
          box-shadow: 0 3px 12px rgba(200,140,0,0.12);
        }

        /* Contact bar */
        .demo-contact {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 13px;
          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(232,168,0,0.3);
          border-radius: 12px;
          backdrop-filter: blur(4px);
        }
        .demo-contact-icon {
          width: 34px; height: 34px;
          border-radius: 9px;
          background: linear-gradient(135deg, rgba(245,197,24,0.3), rgba(232,168,0,0.15));
          border: 1px solid rgba(232,168,0,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
        }
        .demo-contact-lbl {
          font-family: 'Outfit', sans-serif;
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .demo-contact-num {
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: var(--dark);
        }
        .demo-online-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #22C55E;
          margin-left: auto;
          flex-shrink: 0;
          animation: pulse-dot 2s ease-in-out infinite;
        }

        /* ---- FORM SIDE ---- */
        .demo-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(20px, 2.5vw, 26px);
          font-weight: 700;
          color: var(--dark);
          letter-spacing: -0.3px;
        }
        .demo-form-sub {
          font-family: 'Outfit', sans-serif;
          font-size: 12px;
          color: var(--muted);
          margin-top: 3px;
        }

        .demo-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .demo-field label {
          display: block;
          font-family: 'Outfit', sans-serif;
          font-size: 9.5px;
          font-weight: 600;
          color: var(--muted);
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        .demo-field label span { color: var(--y2); }

        .demo-input {
          width: 100%;
          background: #FFFEF8;
          border: 1.5px solid var(--border);
          border-radius: 10px;
          padding: 9px 13px;
          color: var(--dark);
          font-size: 12.5px;
          font-family: 'Outfit', sans-serif;
          font-weight: 400;
          outline: none;
          transition: all 0.22s ease;
          box-shadow: 0 1px 3px rgba(200,160,0,0.06);
        }
        .demo-input:focus {
          border-color: var(--y2);
          background: #FFFFF8;
          box-shadow: 0 0 0 3px rgba(245,197,24,0.12), 0 1px 4px rgba(200,160,0,0.1);
        }
        .demo-input::placeholder { color: rgba(107,79,0,0.35); }

        .demo-textarea {
          resize: none;
          line-height: 1.6;
        }

        /* Pills */
        .demo-pills {
          display: flex; flex-wrap: wrap; gap: 5px;
          margin-top: 2px;
        }
        .demo-pill {
          padding: 5px 11px;
          border-radius: 20px;
          font-size: 11px;
          font-family: 'Outfit', sans-serif;
          font-weight: 500;
          cursor: pointer;
          border: 1.5px solid var(--border);
          background: #FFFEF8;
          color: var(--muted);
          transition: all 0.18s ease;
          user-select: none;
          box-shadow: 0 1px 3px rgba(200,160,0,0.06);
        }
        .demo-pill:hover {
          border-color: var(--y2);
          color: var(--dark);
          background: #FFFFF0;
        }
        .demo-pill.active {
          border-color: var(--y2);
          background: linear-gradient(135deg, #FFF8C0, #FFEEA0);
          color: var(--dark);
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(232,168,0,0.2);
        }

        /* Slot hint */
        .demo-slot-hint {
          display: flex; align-items: center; gap: 9px;
          padding: 9px 12px;
          background: linear-gradient(135deg, rgba(255,248,160,0.5), rgba(255,238,128,0.3));
          border: 1px solid rgba(232,168,0,0.3);
          border-radius: 10px;
        }
        .demo-slot-hint-txt {
          font-family: 'Outfit', sans-serif;
        }
        .demo-slot-hint-txt .top { font-size: 10.5px; color: var(--muted); }
        .demo-slot-hint-txt .bot { font-size: 12px; font-weight: 600; color: var(--dark); }

        /* CTA Button */
        .demo-btn {
          background: linear-gradient(135deg, #F5C518 0%, #E8A800 50%, #F5C518 100%);
          background-size: 200% auto;
          border: none;
          border-radius: 12px;
          padding: 13px 24px;
          color: #1C0F00;
          font-size: 13.5px;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          width: 100%;
          letter-spacing: 0.3px;
          transition: all 0.28s ease;
          box-shadow: 0 4px 16px rgba(232,168,0,0.35), 0 1px 0 rgba(255,255,255,0.4) inset;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .demo-btn:hover:not(:disabled) {
          background-position: right center;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(232,168,0,0.45);
        }
        .demo-btn:active:not(:disabled) { transform: translateY(0); }
        .demo-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        /* Privacy */
        .demo-privacy {
          text-align: center;
          font-family: 'Outfit', sans-serif;
          font-size: 11px;
          color: var(--muted);
          line-height: 1.6;
          opacity: 0.75;
        }
        .demo-privacy a { color: var(--mid); cursor: pointer; text-decoration: underline; }

        /* Success */
        .demo-success {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          flex: 1; text-align: center; gap: 22px;
          animation: successIn 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards;
          padding: 20px 0;
        }
        .demo-success-ring {
          width: 88px; height: 88px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FFF8C0, #FFEEA0);
          border: 2px solid var(--y2);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 40px rgba(232,168,0,0.3), 0 4px 16px rgba(200,140,0,0.15);
          animation: checkPop 0.4s 0.1s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        .demo-success-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(24px, 3vw, 30px);
          font-weight: 700;
          color: var(--dark);
        }
        .demo-success-desc {
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          color: var(--muted);
          line-height: 1.7;
          max-width: 300px;
        }
        .demo-success-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 10px; width: 100%;
        }
        .demo-success-item {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 14px;
          background: linear-gradient(135deg, rgba(255,248,160,0.4), rgba(255,238,128,0.2));
          border: 1px solid rgba(232,168,0,0.25);
          border-radius: 10px;
          font-family: 'Outfit', sans-serif;
          font-size: 12px;
          color: var(--mid);
        }

        /* BG decorations */
        .demo-bg-hex {
          position: fixed;
          pointer-events: none;
          z-index: 0;
        }

        /* Spinner */
        .demo-spinner {
          animation: spin 0.8s linear infinite;
        }

        /* RESPONSIVE */
        @media (max-width: 860px) {
          .demo-card {
            grid-template-columns: 1fr !important;
          }
          .demo-left {
            border-right: none !important;
            border-bottom: 1.5px solid var(--border2);
          }
          .demo-right {
            max-height: none;
          }
          .demo-stats {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        @media (max-width: 560px) {
          .demo-card {
            border-radius: 20px;
          }
          .demo-row {
            grid-template-columns: 1fr !important;
          }
          .demo-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .demo-socials-grid {
            grid-template-columns: 1fr 1fr;
          }
          .demo-success-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 380px) {
          .demo-socials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Background decorations */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `
          radial-gradient(circle at 15% 20%, rgba(245,197,24,0.08) 0%, transparent 40%),
          radial-gradient(circle at 85% 80%, rgba(232,168,0,0.06) 0%, transparent 35%),
          radial-gradient(circle at 50% 50%, rgba(255,248,160,0.04) 0%, transparent 60%)
        `,
      }} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(232,168,0,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(232,168,0,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "52px 52px",
        maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
      }} />

      {/* CARD */}
      <div className="demo-card">

        {/* ======= LEFT ======= */}
        <div className="demo-left">

          {/* Logo */}
          <div className="demo-logo">
            {/* <div className="demo-logo-icon">⚡</div> */}
            <div>
              {/* <div className="demo-brand">haajri</div>
              <div className="demo-brand-sub">Workforce OS</div> */}
              <img src={logo} alt="" />
            </div>
            <div className="demo-badge">Free Demo</div>
          </div>

          {/* Headline */}
          <div>
            <div className="demo-headline">
              See haajri<br />
              <span>in full action.</span>
            </div>
            <div className="demo-subheadline">
              Get a personalized 30-minute walkthrough with our product specialist. No hard sells — just real answers for your team.
            </div>
          </div>

          {/* Stats */}
          <div className="demo-stats">
            {STATS.map((s, i) => (
              <div key={i} className="demo-stat">
                <div className="demo-stat-val">{s.value}</div>
                <div className="demo-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="demo-divider" />

          {/* Socials */}
          <div>
            <div className="demo-socials-label">Connect with us</div>
            <div className="demo-socials-grid">
              {SOCIALS.map((s, i) => (
                <a key={i} href={s.href} className="demo-social-btn">
                  {s.icon}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="demo-contact">
            <div className="demo-contact-icon">📞</div>
            <div>
              <div className="demo-contact-lbl">Prefer to call?</div>
              <div className="demo-contact-num">+91 77159 69921</div>
            </div>
            <div className="demo-online-dot" />
          </div>

        </div>

        {/* ======= RIGHT ======= */}
        <div className="demo-right">
          {!submitted ? (
            <>
              <div>
                <div className="demo-form-title">Book your demo</div>
                <div className="demo-form-sub">Fields marked <span style={{ color: "var(--y2)", fontWeight: 600 }}>*</span> are required</div>
              </div>

              {/* Name + Email */}
              <div className="demo-row">
                <div className="demo-field">
                  <label>Full Name <span>*</span></label>
                  <input
                    type="text"
                    className="demo-input"
                    placeholder="Ravi Kumar"
                    value={form.name}
                    onChange={e => handleChange("name", e.target.value)}
                  />
                </div>
                <div className="demo-field">
                  <label>Work Email <span>*</span></label>
                  <input
                    type="email"
                    className="demo-input"
                    placeholder="ravi@company.com"
                    value={form.email}
                    onChange={e => handleChange("email", e.target.value)}
                  />
                </div>
              </div>

              {/* Phone + Company */}
              <div className="demo-row">
                <div className="demo-field">
                  <label>Phone <span>*</span></label>
                  <input
                    type="tel"
                    className="demo-input"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={e => handleChange("phone", e.target.value)}
                  />
                </div>
                <div className="demo-field">
                  <label>Company <span>*</span></label>
                  <input
                    type="text"
                    className="demo-input"
                    placeholder="Acme Industries"
                    value={form.company}
                    onChange={e => handleChange("company", e.target.value)}
                  />
                </div>
              </div>

              {/* Team size */}
              <div className="demo-field">
                <label>Team Size</label>
                <div className="demo-pills">
                  {TEAM_SIZES.map(s => (
                    <div
                      key={s}
                      className={`demo-pill${form.teamSize === s ? " active" : ""}`}
                      onClick={() => handleChange("teamSize", s)}
                    >{s} employees</div>
                  ))}
                </div>
              </div>

              {/* Industry */}
              <div className="demo-field">
                <label>Industry</label>
                <div className="demo-pills">
                  {INDUSTRIES.map(s => (
                    <div
                      key={s}
                      className={`demo-pill${form.industry === s ? " active" : ""}`}
                      onClick={() => handleChange("industry", s)}
                    >{s}</div>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="demo-field">
                <label>Anything specific to cover?</label>
                <textarea
                  rows={2}
                  className="demo-input demo-textarea"
                  placeholder="e.g. We need help with shift management and payroll compliance..."
                  value={form.message}
                  onChange={e => handleChange("message", e.target.value)}
                />
              </div>

              {/* Slot hint */}
              <div className="demo-slot-hint">
                <span style={{ fontSize: "18px" }}>📅</span>
                <div className="demo-slot-hint-txt">
                  <div className="top">Our team will reach out within</div>
                  <div className="bot">2 business hours to confirm your slot</div>
                </div>
              </div>

              {/* Submit */}
              <button
                className="demo-btn"
                onClick={handleSubmit}
                disabled={submitting || !form.name || !form.email || !form.phone || !form.company}
              >
                {submitting ? (
                  <>
                    <svg className="demo-spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    Scheduling your demo...
                  </>
                ) : (
                  <>
                    Book My Free Demo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>

              <div className="demo-privacy">
                🔒 Your data is safe. No spam, ever. By submitting you agree to our{" "}
                <a>Privacy Policy</a>.
              </div>
            </>
          ) : (
            /* Success */
            <div className="demo-success">
              <div className="demo-success-ring">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <div className="demo-success-title">You're all set, {form.name.split(" ")[0]}!</div>
                <div className="demo-success-desc" style={{ marginTop: "10px" }}>
                  Our team will reach out to <strong style={{ color: "var(--dark)" }}>{form.email}</strong> within 2 business hours to confirm your demo slot.
                </div>
              </div>
              <div className="demo-success-grid">
                {[
                  { icon: "📧", label: "Confirmation email sent" },
                  { icon: "📅", label: "Calendar invite coming" },
                  { icon: "👤", label: "Dedicated specialist" },
                  { icon: "⏱️", label: "30 min session" },
                ].map((item, i) => (
                  <div key={i} className="demo-success-item">
                    <span style={{ fontSize: "15px" }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
              <button
                className="demo-btn"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", phone: "", company: "", teamSize: "", industry: "", message: "" });
                }}
              >
                Book Another Demo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}