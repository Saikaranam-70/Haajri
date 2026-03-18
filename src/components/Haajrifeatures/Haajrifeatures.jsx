import { useState, useEffect, useRef } from "react";

const features = [
  {
    id: "faceid",
    icon: "🪪",
    title: "Face ID Verification",
    sub: "Liveness detection & anti-proxy system",
    color: "#f5c842",
    glow: "rgba(245,200,66,0.45)",
    angle: 270,
  },
  {
    id: "geofence",
    icon: "📍",
    title: "Geo-Fence Engine",
    sub: "Location-locked attendance zones",
    color: "#ffa500",
    glow: "rgba(255,165,0,0.45)",
    angle: 315,
  },
  {
    id: "policy",
    icon: "📋",
    title: "Policy & Rules Engine",
    sub: "Leave, OT, late marks, outdoor duty",
    color: "#e8d44d",
    glow: "rgba(232,212,77,0.45)",
    angle: 0,
  },
  {
    id: "attendance",
    icon: "🧠",
    title: "Attendance Intelligence",
    sub: "Multi-in/out, shift and roster logic",
    color: "#ffcc00",
    glow: "rgba(255,204,0,0.45)",
    angle: 45,
  },
  {
    id: "financial",
    icon: "💳",
    title: "Financial Control Layer",
    sub: "Advances, imprest & expenses",
    color: "#f0a500",
    glow: "rgba(240,165,0,0.45)",
    angle: 90,
  },
  {
    id: "salary",
    icon: "💰",
    title: "Salary & Payroll Engine",
    sub: "Automated salary sheet generation",
    color: "#d4af37",
    glow: "rgba(212,175,55,0.45)",
    angle: 135,
  },
  {
    id: "audit",
    icon: "🛡️",
    title: "Audit & Compliance",
    sub: "PF, PT, MLW, ESIC, Form-11",
    color: "#ffb700",
    glow: "rgba(255,183,0,0.45)",
    angle: 180,
  },
  {
    id: "asset",
    icon: "🖥️",
    title: "Asset & Device Management",
    sub: "Device registry and tool tracking",
    color: "#e6ac00",
    glow: "rgba(230,172,0,0.45)",
    angle: 225,
  },
  {
    id: "empfinance",
    icon: "🏦",
    title: "Employee Finance System",
    sub: "Personal loan & advance management",
    color: "#ffc53d",
    glow: "rgba(255,197,61,0.45)",
    angle: 252,
  },
  {
    id: "reporting",
    icon: "📊",
    title: "Operational Reporting",
    sub: "Auto reports for HOD & management",
    color: "#f5b800",
    glow: "rgba(245,184,0,0.45)",
    angle: 288,
  },
];

// Evenly space 10 nodes in a circle
const getIslandStyle = (index, total, containerSize) => {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const radius = containerSize * 0.38;
  const x = 50 + Math.cos(angle) * (radius / containerSize) * 100;
  const y = 50 + Math.sin(angle) * (radius / containerSize) * 100;
  return { left: `${x}%`, top: `${y}%` };
};

export default function HaajriFeatures() {
  const [selected, setSelected] = useState(null);
  const [containerSize, setContainerSize] = useState(600);
  const [particles, setParticles] = useState([]);
  const [tick, setTick] = useState(0);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setContainerSize(Math.min(width, height));
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Init particles
  useEffect(() => {
    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.015,
      vy: (Math.random() - 0.5) * 0.015,
      alpha: Math.random() * 0.5 + 0.15,
      color: ["#f5c842", "#ffa500", "#ffcc00", "#d4af37", "#ffe066"][Math.floor(Math.random() * 5)],
    }));
    setParticles(pts);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((p) => ({
          ...p,
          x: ((p.x + p.vx + 100) % 100),
          y: ((p.y + p.vy + 100) % 100),
        }))
      );
      setTick((t) => t + 1);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const nodeSize = Math.max(60, Math.min(88, containerSize * 0.13));
  const hubSize = Math.max(80, Math.min(120, containerSize * 0.17));

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #0a0800 0%, #1a1200 40%, #0d0900 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Noise texture overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Animated grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,200,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,0,0.04) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating particles */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
        }}
      >
        {particles.map((p, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.r * 2}px`,
              height: `${p.r * 2}px`,
              borderRadius: "50%",
              background: p.color,
              opacity: p.alpha,
              filter: `blur(${p.r}px)`,
              transform: "translate(-50%,-50%)",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "clamp(12px, 2.5vw, 28px)",
          zIndex: 10,
          position: "relative",
        }}
      >
        <div
          style={{
            marginTop: 40,
            display: "inline-block",
            background: "linear-gradient(135deg, rgba(245,200,66,0.15), rgba(255,165,0,0.08))",
            border: "1px solid rgba(245,200,66,0.3)",
            borderRadius: "40px",
            padding: "6px 20px",
            marginBottom: "10px",
            backdropFilter: "blur(10px)",
          }}
        >
          <span
            style={{

              fontSize: "clamp(10px, 1.1vw, 12px)",
              color: "#f5c842",
              letterSpacing: "4px",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Platform Capabilities
          </span>
        </div>
        <div
          style={{
            fontSize: "clamp(28px, 5vw, 56px)",
            fontWeight: 900,
            background: "linear-gradient(135deg, #ffe566 0%, #f5a623 50%, #d4821a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-1px",
            lineHeight: 1.1,
            textShadow: "none",
            filter: "drop-shadow(0 0 30px rgba(245,166,35,0.4))",
          }}
        >
          haajri
        </div>
        <div
          style={{
            fontSize: "clamp(11px, 1.3vw, 14px)",
            color: "rgba(245,200,66,0.55)",
            letterSpacing: "3px",
            textTransform: "uppercase",
            marginTop: "4px",
          }}
        >
          AI-Powered Workforce Management
        </div>
      </div>

      {/* Orbital diagram */}
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "min(90vw, 90vh, 700px)",
          height: "min(90vw, 90vh, 700px)",
          maxWidth: "700px",
          maxHeight: "700px",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        {/* Orbit rings */}
        {[0.38, 0.44, 0.50].map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: `${r * 200}%`,
              height: `${r * 200}%`,
              transform: "translate(-50%,-50%)",
              borderRadius: "50%",
              border: `1px solid rgba(245,200,66,${0.07 - i * 0.015})`,
              animation: `spin ${20 + i * 10}s linear infinite ${i % 2 === 1 ? "reverse" : ""}`,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* SVG connectors */}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
          }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            {features.map((f, i) => {
              const angle = (i / features.length) * 2 * Math.PI - Math.PI / 2;
              const r = 38;
              const ix = 50 + Math.cos(angle) * r;
              const iy = 50 + Math.sin(angle) * r;
              return (
                <linearGradient key={i} id={`lg${i}`} gradientUnits="userSpaceOnUse" x1="50" y1="50" x2={ix} y2={iy}>
                  <stop offset="0" stopColor="#f5c842" stopOpacity="0.7" />
                  <stop offset="1" stopColor={f.color} stopOpacity="0.3" />
                </linearGradient>
              );
            })}
            <filter id="glow">
              <feGaussianBlur stdDeviation="0.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          {features.map((f, i) => {
            const angle = (i / features.length) * 2 * Math.PI - Math.PI / 2;
            const r = 38;
            const ix = 50 + Math.cos(angle) * r;
            const iy = 50 + Math.sin(angle) * r;
            const isActive = selected?.id === f.id;
            return (
              <line
                key={i}
                x1="50" y1="50"
                x2={ix} y2={iy}
                stroke={`url(#lg${i})`}
                strokeWidth={isActive ? "0.8" : "0.4"}
                strokeDasharray="3 2"
                opacity={isActive ? 1 : 0.5}
                style={{ transition: "all 0.3s" }}
              />
            );
          })}
          {/* Animated energy dots */}
          {features.map((f, i) => {
            const angle = (i / features.length) * 2 * Math.PI - Math.PI / 2;
            const r = 38;
            const ix = 50 + Math.cos(angle) * r;
            const iy = 50 + Math.sin(angle) * r;
            const progress = ((tick * 0.02 + i / features.length) % 1);
            const px = 50 + (ix - 50) * progress;
            const py = 50 + (iy - 50) * progress;
            return (
              <circle
                key={i}
                cx={px} cy={py}
                r="0.8"
                fill={f.color}
                opacity="0.9"
                filter="url(#glow)"
              />
            );
          })}
        </svg>

        {/* Hub center */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: `${hubSize}px`,
            height: `${hubSize}px`,
            transform: "translate(-50%,-50%)",
            zIndex: 20,
          }}
        >
          {/* Rotating rings */}
          {[0, 1, 2].map((r) => (
            <div
              key={r}
              style={{
                position: "absolute",
                inset: `${-r * 8}px`,
                borderRadius: "50%",
                border: `${1.5 - r * 0.3}px solid rgba(245,200,66,${0.5 - r * 0.12})`,
                animation: `spin ${6 + r * 4}s linear infinite ${r % 2 === 1 ? "reverse" : ""}`,
              }}
            />
          ))}
          {/* Core */}
          <div
            style={{
              position: "absolute",
              inset: "10px",
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, rgba(255,230,80,0.35), rgba(245,166,35,0.2), rgba(10,6,0,0.9))",
              border: "1.5px solid rgba(245,200,66,0.6)",
              backdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 40px rgba(245,200,66,0.5), 0 0 80px rgba(245,166,35,0.25), inset 0 0 30px rgba(245,200,66,0.1)",
              animation: "hubPulse 3s ease-in-out infinite",
            }}
          >
            <div style={{ fontSize: `${hubSize * 0.28}px`, lineHeight: 1 }}>⚡</div>
            <div
              style={{
                fontSize: `${Math.max(7, hubSize * 0.1)}px`,
                fontWeight: 900,
                color: "#f5c842",
                letterSpacing: "2px",
                textTransform: "uppercase",
                textShadow: "0 0 10px rgba(245,200,66,0.8)",
                marginTop: "3px",
                textAlign: "center",
              }}
            >
              haajri
            </div>
            <div style={{ fontSize: `${Math.max(5, hubSize * 0.07)}px`, color: "rgba(245,200,66,0.5)", letterSpacing: "1px" }}>
              CORE
            </div>
          </div>
        </div>

        {/* Feature nodes */}
        {features.map((f, i) => {
          const pos = getIslandStyle(i, features.length, containerSize);
          const isActive = selected?.id === f.id;
          return (
            <div
              key={f.id}
              onClick={() => setSelected(isActive ? null : f)}
              style={{
                position: "absolute",
                width: `${nodeSize}px`,
                height: `${nodeSize}px`,
                transform: "translate(-50%,-50%)",
                ...pos,
                zIndex: isActive ? 30 : 20,
                cursor: "pointer",
                transition: "transform 0.3s ease",
                animation: `float ${3.5 + (i % 5) * 0.4}s ease-in-out infinite`,
                animationDelay: `${-i * 0.35}s`,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `radial-gradient(circle at 35% 35%, ${f.color}25, ${f.color}0a, rgba(10,6,0,0.85))`,
                  border: `1.5px solid ${isActive ? f.color : f.color + "60"}`,
                  boxShadow: isActive
                    ? `0 0 30px ${f.glow}, 0 0 60px ${f.glow.replace("0.45", "0.2")}, inset 0 0 20px ${f.color}15`
                    : `0 0 15px ${f.glow.replace("0.45", "0.2")}, inset 0 0 10px ${f.color}08`,
                  backdropFilter: "blur(12px)",
                  transition: "all 0.3s ease",
                  transform: isActive ? "scale(1.18)" : "scale(1)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Glass sheen */}
                <div
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: "45%",
                    background: "linear-gradient(to bottom, rgba(255,255,255,0.09), transparent)",
                    borderRadius: "50% 50% 0 0",
                    pointerEvents: "none",
                  }}
                />
                <div style={{ fontSize: `${nodeSize * 0.3}px`, lineHeight: 1, position: "relative", zIndex: 1 }}>
                  {f.icon}
                </div>
                <div
                  style={{
                    fontSize: `${Math.max(6, nodeSize * 0.085)}px`,
                    fontWeight: 700,
                    color: f.color,
                    textAlign: "center",
                    letterSpacing: "0.5px",
                    textShadow: `0 0 8px ${f.color}`,
                    padding: "0 6px",
                    marginTop: "3px",
                    lineHeight: 1.2,
                    position: "relative",
                    zIndex: 1,
                    maxWidth: "90%",
                  }}
                >
                  {f.title.split(" ").slice(0, 2).join(" ")}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature detail card */}
      {selected && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            background: "rgba(5,3,0,0.75)",
            backdropFilter: "blur(8px)",
            padding: "20px",
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: "linear-gradient(135deg, rgba(15,10,0,0.97), rgba(20,14,0,0.95))",
              border: `1.5px solid ${selected.color}80`,
              borderRadius: "24px",
              padding: "clamp(24px, 5vw, 40px)",
              maxWidth: "440px",
              width: "100%",
              boxShadow: `0 0 60px ${selected.glow}, 0 0 120px ${selected.glow.replace("0.45", "0.15")}`,
              animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
              position: "relative",
              overflow: "hidden",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* BG glow */}
            <div
              style={{
                position: "absolute",
                top: "-40%",
                left: "-20%",
                width: "80%",
                height: "80%",
                background: `radial-gradient(circle, ${selected.color}10, transparent 70%)`,
                pointerEvents: "none",
              }}
            />
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "rgba(245,200,66,0.1)",
                border: "1px solid rgba(245,200,66,0.3)",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                color: "#f5c842",
                cursor: "pointer",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
            >
              ×
            </button>
            <div style={{ fontSize: "clamp(40px, 6vw, 52px)", marginBottom: "16px" }}>{selected.icon}</div>
            <div
              style={{
                fontSize: "clamp(20px, 3vw, 26px)",
                fontWeight: 800,
                color: selected.color,
                textShadow: `0 0 20px ${selected.color}`,
                marginBottom: "6px",
              }}
            >
              {selected.title}
            </div>
            <div
              style={{
                fontSize: "clamp(11px, 1.3vw, 13px)",
                color: "rgba(245,200,66,0.5)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "18px",
              }}
            >
              haajri module
            </div>
            <div
              style={{
                width: "40px",
                height: "2px",
                background: `linear-gradient(90deg, ${selected.color}, transparent)`,
                marginBottom: "18px",
                borderRadius: "2px",
              }}
            />
            <div
              style={{
                fontSize: "clamp(13px, 1.6vw, 15px)",
                color: "rgba(255,230,160,0.85)",
                lineHeight: 1.7,
                letterSpacing: "0.3px",
              }}
            >
              {selected.sub}
            </div>
            <div
              style={{
                marginTop: "24px",
                padding: "14px 20px",
                background: `linear-gradient(135deg, ${selected.color}12, transparent)`,
                border: `1px solid ${selected.color}30`,
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: "14px", color: selected.color, fontWeight: 700 }}>Explore Module →</span>
            </div>
          </div>
        </div>
      )}

      {/* Feature list (bottom, responsive) */}
      {/* <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "8px",
          width: "min(95vw, 720px)",
          marginTop: "clamp(12px, 2vw, 24px)",
          zIndex: 10,
          position: "relative",
        }}
      > */}
        {/* {features.map((f, i) => (
          <div
            key={f.id}
            onClick={() => setSelected(f)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 14px",
              background: "rgba(245,200,66,0.04)",
              border: "1px solid rgba(245,200,66,0.1)",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "all 0.25s",
              backdropFilter: "blur(6px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${f.color}12`;
              e.currentTarget.style.borderColor = `${f.color}50`;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(245,200,66,0.04)";
              e.currentTarget.style.borderColor = "rgba(245,200,66,0.1)";
              e.currentTarget.style.transform = "none";
            }}
          >
            <span style={{ fontSize: "18px", flexShrink: 0 }}>{f.icon}</span>
            <div>
              <div
                style={{
                  fontSize: "clamp(10px, 1.1vw, 12px)",
                  fontWeight: 700,
                  color: f.color,
                  lineHeight: 1.3,
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: "clamp(9px, 0.9vw, 10px)",
                  color: "rgba(245,200,66,0.4)",
                  lineHeight: 1.3,
                  marginTop: "1px",
                }}
              >
                {f.sub}
              </div>
            </div>
          </div>
        ))} */}
      {/* </div> */}

      <style>{`
        @keyframes spin {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { margin-top: 0px; }
          50% { margin-top: -8px; }
        }
        @keyframes hubPulse {
          0%, 100% { box-shadow: 0 0 40px rgba(245,200,66,0.5), 0 0 80px rgba(245,166,35,0.25), inset 0 0 30px rgba(245,200,66,0.1); }
          50% { box-shadow: 0 0 60px rgba(245,200,66,0.7), 0 0 120px rgba(245,166,35,0.35), inset 0 0 40px rgba(245,200,66,0.15); }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.88) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}