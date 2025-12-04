import { motion } from "framer-motion";
import { useState } from "react";

export default function ShihaiHomepage() {
  const [hover, setHover] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at top, #020617 0%, #000000 70%)", color: "white", overflow: "hidden", fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif" }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 120 }}>
          <div style={{ fontSize: 20, letterSpacing: 2, color: "#93c5fd" }}>SHIHAI</div>
          <div style={{ display: "flex", gap: 24, color: "#94a3b8" }}>
            <span>Research</span>
            <span>Projects</span>
            <span>Contact</span>
          </div>
        </div>

        {/* Hero */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, marginBottom: 32 }}
            >
              Shihai Jia
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ fontSize: 20, color: "#cbd5f5", marginBottom: 24 }}
            >
              Experimental Particle Physicist at UCPH
            </motion.p>

            <p style={{ color: "#94a3b8", lineHeight: 1.7, maxWidth: 520 }}>
              Working on advanced detector R&D, high‑granularity calorimetry and
              real‑time data acquisition systems. Passionate about bridging
              fundamental physics with precision electronics and computing.
            </p>

            <div style={{ display: "flex", gap: 20, marginTop: 40 }}>
              <button
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                style={{
                  padding: "12px 36px",
                  borderRadius: 14,
                  border: "none",
                  background: "linear-gradient(90deg, #3b82f6, #6366f1)",
                  color: "white",
                  fontSize: 16,
                  cursor: "pointer"
                }}
              >
                My Research
              </button>
              <button
                style={{
                  padding: "12px 36px",
                  borderRadius: 14,
                  border: "1px solid #475569",
                  background: "transparent",
                  color: "white",
                  fontSize: 16,
                  cursor: "pointer"
                }}
              >
                Contact
              </button>
            </div>
          </div>

          {/* Signature Orb */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <motion.div
              animate={{ rotate: 360, scale: hover ? 1.12 : 1 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{
                width: 340,
                height: 340,
                borderRadius: "50%",
                background: "conic-gradient(from 180deg, #60a5fa, #818cf8, #22d3ee, #60a5fa)",
                filter: "blur(90px)",
                opacity: 0.75
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 180,
                height: 180,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.15)"
              }}
            />
          </div>
        </div>

        {/* Sections */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36, marginTop: 160 }}>
          {["Detector R&D", "DAQ & Firmware", "Scientific Computing"].map((title, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                borderRadius: 24,
                padding: 32,
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
              }}
            >
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: "#93c5fd" }}>
                {title}
              </h3>
              <p style={{ color: "#cbd5f5", lineHeight: 1.7 }}>
                Research‑driven system design with strong emphasis on stability,
                performance and real‑world deployability in large‑scale experiments.
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 180, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#94a3b8", fontSize: 14 }}>
          <div>© 2025 Shihai Jia · University of Copenhagen</div>
          <div style={{ display: "flex", gap: 20 }}>
            <span>GitHub</span>
            <span>Google Scholar</span>
            <span>Email</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}