/**
 * HomeContent.jsx — Interview AI Landing Page
 * ANIMATED: Scroll-driven reveals, workflow cards sync to line fill,
 * hover micro-interactions, hero image with overlay type.
 * FULLY RESPONSIVE: iPhone, Android, Tablet, Desktop
 */

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

/* ─── Google Fonts ───────────────────────────────── */
const FontInjector = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap";
    document.head.appendChild(link);
  }, []);
  return null;
};

/* ─── Design tokens ──────────────────────────────── */
const T = {
  bg: "#FAFAF8",
  bgAlt: "#F3F2EE",
  bgDark: "#16151A",
  accent: "#6265F4",
  accentDk: "#4B4EC8",
  accentLt: "#EEEEFF",
  ink: "#16151A",
  inkMid: "#3D3B45",
  muted: "#7C7A85",
  mutedLt: "#B0AEB8",
  border: "rgba(0,0,0,0.08)",
  borderAcc: "rgba(98,101,244,0.18)",
  mono: "'JetBrains Mono', monospace",
  serif: "'DM Serif Display', serif",
  sans: "'Sora', sans-serif",
};

/* ─── Data ───────────────────────────────────────── */
const FEATURES = [
  { num: "01", title: "AI Video & Audio Interview Transcripts", desc: "AI-generated transcripts with timestamped summaries for video and voice interviews. Every response captured, verified, and surfaced." },
  { num: "02", title: "Real-Time Processing", desc: "Scores, flags, and insights delivered the moment an interview ends. No waiting, no manual review." },
  { num: "03", title: "Smart Interview Links", desc: "Role-specific question banks, custom branding, and candidate links — all in one streamlined hiring workflow." },
  { num: "04", title: "Candidate Pipeline", desc: "Track every applicant from invite to offer. One view. Zero spreadsheets." },
  { num: "05", title: "AI Candidate Assessment & Analytics", desc: "Technical depth, coherence, and relevance evaluated by AI models designed for structured candidate assessment." },
  { num: "06", title: "Enterprise Security", desc: "Secure, browser-based interview sessions with server-side processing. Candidate data is handled with care and used exclusively for evaluation." },
];




const HOW_STEPS = [
  { num: "01", title: "Create a campaign", desc: "Define the role, upload a JD, and let AI generate role-specific interview questions automatically." },
  { num: "02", title: "Share interview link", desc: "Candidates receive a unique link and complete automated video and voice interview sessions with camera and audio verification." },
  { num: "03", title: "AI scores & ranks", desc: "Every response is evaluated on relevance, technical depth, and communication clarity with structured AI scoring." },
  { num: "04", title: "Make your hire", desc: "Review ranked candidates, read AI summaries, and extend offers with full confidence." },
];

/* ─── Section tag ────────────────────────────────── */
const Tag = ({ children }) => (
  <motion.p
    initial={{ opacity: 0, x: -12 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45 }}
    style={{
      fontFamily: T.mono, fontSize: "0.7rem", fontWeight: 600,
      color: T.accent, letterSpacing: "0.08em", textTransform: "uppercase",
      marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px",
    }}
  >
    <span style={{ width: "20px", height: "1.5px", background: T.accent, display: "inline-block" }} />
    {children}
  </motion.p>
);




/* ═══════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════ */
const Hero = ({ onGetStarted, onExploreDashboard, isMobile, isTablet }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.35], [0, isMobile ? 0 : -90]);
  const imgY = useTransform(scrollYProgress, [0, 0.35], [0, 50]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.4]);

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section style={{
      background: T.bg,
      minHeight: isMobile ? "100svh" : "90vh",
      display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      borderBottom: `1px solid ${T.border}`,
    }}>
      {/* Hero bg image */}
      <motion.div
        style={{
          position: "absolute",
          right: 0, top: 0, bottom: 0,
          width: isMobile || isTablet ? "100%" : "50%",
          y: isMobile ? 0 : imgY,
          opacity: isMobile || isTablet ? 0.07 : imgOpacity,
          zIndex: 1,
        }}
      >
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: "55%",
          background: `linear-gradient(to right, ${T.bg}, transparent)`, zIndex: 2,
        }} />
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: "30%",
          background: `linear-gradient(to top, ${T.bg}, transparent)`, zIndex: 2,
        }} />
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80&fit=crop"
          alt="Professional interview session"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", filter: "saturate(0.7) contrast(1.05)" }}
          onError={e => { e.target.src = "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=900&q=80&fit=crop"; }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(98,101,244,0.06)", zIndex: 1 }} />
      </motion.div>

      {/* BG numeral — hidden on mobile */}
      {!isMobile && (
        <div style={{
          position: "absolute", right: "5%", top: "50%",
          transform: "translateY(-50%)",
          fontFamily: T.serif, fontSize: "clamp(200px, 28vw, 400px)",
          fontWeight: 400, color: "rgba(98,101,244,0.03)",
          lineHeight: 1, userSelect: "none", pointerEvents: "none",
          letterSpacing: "-0.06em", zIndex: 1,
        }}>AI</div>
      )}

      <motion.div
        style={{
          y,
          position: "relative", zIndex: 3,
          width: "100%", maxWidth: "1200px",
          margin: "0 auto",
          padding: isMobile ? "90px 20px 40px" : isTablet ? "80px 32px 40px" : "80px 40px 40px",
        }}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Top badge */}
        <motion.div variants={itemVariants} style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: isMobile ? "28px" : "48px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            border: `1px solid ${T.border}`, borderRadius: "6px",
            padding: "6px 12px", background: "rgba(250,250,248,0.9)",
            backdropFilter: "blur(8px)", maxWidth: isMobile ? "calc(100vw - 56px)" : "none",
          }}>
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%", background: "#22C55E",
              flexShrink: 0, animation: "heroPulse 2s ease-in-out infinite",
            }} />
            <span style={{
              fontFamily: T.mono,
              fontSize: isMobile ? "0.6rem" : "0.7rem",
              color: T.inkMid, letterSpacing: "0.04em",
              whiteSpace: isMobile ? "normal" : "nowrap",
              lineHeight: 1.4,
            }}>
              Introducing Interview AI · Intelligent Automated Hiring
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <h1 style={{ maxWidth: "900px", margin: 0, padding: 0, fontWeight: 400 }}>
          {[
            { text: "The AI hiring platform", indent: false },
            { text: "that thinks before", indent: true },
            { text: "you do.", indent: false, accent: true },
          ].map((line, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              style={{ paddingLeft: line.indent && !isMobile && !isTablet ? "clamp(40px, 8vw, 120px)" : "0" }}
            >
              <span style={{
                display: "block",
                fontFamily: T.serif,
                fontSize: isMobile
                  ? "clamp(2.4rem, 10vw, 3.2rem)"
                  : isTablet
                  ? "clamp(3rem, 6vw, 4.5rem)"
                  : "clamp(3rem, 7vw, 6.5rem)",
                fontWeight: 400,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                color: line.accent ? T.accent : T.ink,
                fontStyle: line.accent ? "italic" : "normal",
              }}>
                {line.text}
              </span>
            </motion.div>
          ))}
        </h1>

        {/* Subtitle + CTAs */}
        <motion.div
          variants={itemVariants}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginTop: isMobile ? "28px" : "48px",
            maxWidth: isMobile ? "100%" : "520px",
          }}
        >
          <p style={{
            fontFamily: T.sans,
            fontSize: isMobile ? "0.95rem" : "1.05rem",
            color: T.muted,
            lineHeight: 1.7, margin: 0,
          }}>
            Automate candidate screening, conduct dynamic role-specific interviews, and make confident hiring decisions backed by objective AI evaluation.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <motion.button
              onClick={onGetStarted}
              whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(98,101,244,0.35)" }}
              whileTap={{ scale: 0.96 }}
              style={{
                fontFamily: T.sans, fontWeight: 700,
                fontSize: isMobile ? "0.85rem" : "0.9rem",
                padding: isMobile ? "13px 22px" : "14px 28px",
                borderRadius: "6px", border: "none",
                background: T.ink, color: "#fff",
                cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px",
                letterSpacing: "-0.01em",
                boxShadow: "0 4px 20px rgba(22,21,26,0.25)",
              }}
            >
              Start for free
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.button>
            <motion.button
              onClick={onExploreDashboard}
              whileHover={{ scale: 1.03, borderColor: T.accent, color: T.accent }}
              whileTap={{ scale: 0.96 }}
              style={{
                fontFamily: T.sans, fontWeight: 600,
                fontSize: isMobile ? "0.85rem" : "0.9rem",
                padding: isMobile ? "13px 22px" : "14px 28px",
                borderRadius: "6px",
                border: `1.5px solid ${T.border}`, background: "transparent",
                color: T.inkMid, cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
            >
              See live demo
            </motion.button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Comprehensive Candidate Analysis", "Real-Time AI Interview", "Seamless Dashboard Integration"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                <span style={{ fontFamily: T.mono, fontSize: "0.72rem", color: T.muted, letterSpacing: "0.02em" }}>{t}</span>
              </div>
            ))}
          </div>
        </motion.div>



      </motion.div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,0.25); }
          50% { box-shadow: 0 0 0 6px rgba(34,197,94,0.08); }
        }
      `}</style>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════════════════ */
const FeatureRow = ({ f, i, isMobile }) => {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "40px 1fr" : "56px 1fr auto",
        gap: isMobile ? "16px" : "24px",
        alignItems: "start",
        padding: isMobile ? "20px 12px" : "28px 16px",
        borderBottom: `1px solid ${T.border}`,
        background: hov ? `${T.accent}04` : "transparent",
        borderRadius: hov ? "8px" : "0",
        transition: "background 0.25s, border-radius 0.25s",
        cursor: "default",
        margin: isMobile ? "0 -12px" : "0 -16px",
      }}
    >
      <motion.span
        animate={{ color: hov ? T.accent : T.mutedLt }}
        transition={{ duration: 0.2 }}
        style={{ fontFamily: T.mono, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.06em", paddingTop: "4px" }}
      >{f.num}</motion.span>

      <div>
        <h3 style={{
          fontFamily: T.sans, fontWeight: 700,
          fontSize: isMobile ? "0.95rem" : "1.05rem",
          color: T.ink, margin: "0 0 6px", letterSpacing: "-0.02em",
        }}>{f.title}</h3>
        <p style={{ fontFamily: T.sans, fontSize: "0.875rem", color: T.muted, lineHeight: 1.65, margin: 0 }}>
          {f.desc}
        </p>
      </div>

      {!isMobile && (
        <motion.div
          animate={{ x: hov ? 0 : 8, opacity: hov ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ paddingTop: "4px" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </motion.div>
      )}
    </motion.div>
  );
};

const Features = ({ isMobile, isTablet }) => (
  <section id="platform" style={{
    background: T.bg,
    padding: isMobile ? "60px 20px" : isTablet ? "80px 32px" : "120px 40px",
    borderBottom: `1px solid ${T.border}`,
  }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile || isTablet ? "1fr" : "280px 1fr",
        gap: isMobile ? "32px" : isTablet ? "48px" : "80px",
        alignItems: "start",
      }}>
        <div style={{ position: isMobile || isTablet ? "static" : "sticky", top: "120px" }}>
          <Tag>Recruitment Automation</Tag>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: T.serif,
              fontSize: isMobile ? "2rem" : isTablet ? "2.4rem" : "2.8rem",
              fontWeight: 400, color: T.ink,
              letterSpacing: "-0.04em", lineHeight: 1.15, margin: "0 0 20px",
            }}
          >
            Built for the whole hiring loop.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: T.sans, fontSize: "0.95rem", color: T.muted, lineHeight: 1.65 }}
          >
            From candidate screening to final decision — our AI recruitment software automates the repetitive hiring workflow while keeping evaluations objective, consistent, and explainable.
          </motion.p>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {FEATURES.map((f, i) => <FeatureRow key={i} f={f} i={i} isMobile={isMobile} />)}
        </div>
      </div>
    </div>
  </section>
);




/* ═══════════════════════════════════════════════════
   HOW IT WORKS
   ═══════════════════════════════════════════════════ */
const STEP_THRESHOLDS = [0.05, 0.35, 0.65, 0.85];

const TimelineCard = ({ s, isVisible, isMobile }) => {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.09)" }}
      style={{
        background: hov ? T.bgAlt : T.bg,
        borderRadius: "14px",
        border: `1px solid ${hov ? T.borderAcc : T.border}`,
        padding: isMobile ? "20px" : "26px 30px",
        maxWidth: isMobile ? "100%" : "380px",
        width: isMobile ? "100%" : "auto",
        cursor: "default",
        transition: "background 0.2s, border-color 0.2s",
      }}
    >
      <div style={{
        display: "inline-flex", alignItems: "center", gap: "6px",
        marginBottom: "10px", background: `${T.accent}10`,
        borderRadius: "6px", padding: "4px 10px",
      }}>
        <span style={{ fontFamily: T.mono, fontSize: "0.6rem", color: T.accent, fontWeight: 700, letterSpacing: "0.06em" }}>
          STEP {s.num}
        </span>
      </div>
      <h3 style={{ fontFamily: T.sans, fontWeight: 700, fontSize: "1rem", color: T.ink, margin: "0 0 8px", letterSpacing: "-0.02em" }}>
        {s.title}
      </h3>
      <p style={{ fontFamily: T.sans, fontSize: "0.875rem", color: T.muted, lineHeight: 1.65, margin: 0 }}>
        {s.desc}
      </p>
    </motion.div>
  );
};

const HowItWorks = ({ isMobile, isTablet }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const [visibleCards, setVisibleCards] = useState([false, false, false, false]);

  useEffect(() => {
    const unsub = lineProgress.on("change", (v) => {
      setVisibleCards(prev => {
        const next = STEP_THRESHOLDS.map(threshold => v >= threshold);
        if (next.some((val, idx) => val !== prev[idx])) return next;
        return prev;
      });
    });
    return unsub;
  }, [lineProgress]);

  const lineHeightPct = useTransform(lineProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      style={{
        background: T.bg,
        padding: isMobile ? "60px 20px" : isTablet ? "80px 32px" : "120px 40px",
        borderBottom: `1px solid ${T.border}`,
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: isMobile ? "48px" : "80px" }}>
          <Tag>Workflow</Tag>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: T.serif, fontWeight: 400,
              fontSize: isMobile ? "1.9rem" : "clamp(2.2rem, 4.5vw, 3.4rem)",
              color: T.ink, letterSpacing: "-0.04em", lineHeight: 1.12, margin: "0 0 16px",
            }}
          >
            From posting to hire —<br />
            <span style={{ fontStyle: "italic", color: T.accent }}>four steps, zero friction.</span>
          </motion.h2>
        </div>

        {/* Mobile: simple stacked cards */}
        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {HOW_STEPS.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <TimelineCard s={s} isVisible={true} isMobile={true} />
              </motion.div>
            ))}
          </div>
        ) : (
          /* Tablet / Desktop: timeline layout */
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: "50%", top: "60px",
              transform: "translateX(-50%)", width: "2px",
              bottom: "60px", background: T.border, zIndex: 0,
            }} />
            <motion.div
              style={{
                position: "absolute", left: "50%", top: "60px",
                transform: "translateX(-50%)", width: "2px",
                height: lineHeightPct, bottom: "auto",
                background: `linear-gradient(to bottom, ${T.accent}, ${T.accentDk})`,
                transformOrigin: "top", zIndex: 1,
                boxShadow: `0 0 12px ${T.accent}60`,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              {HOW_STEPS.map((s, i) => {
                const isLeft = i % 2 === 0;
                const isVisible = visibleCards[i];
                return (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 60px 1fr",
                      gap: "0", alignItems: "center",
                      minHeight: "160px",
                    }}
                  >
                    <div style={{ padding: "24px 40px 24px 0", display: "flex", justifyContent: "flex-end" }}>
                      {isLeft && (
                        <motion.div
                          initial={{ opacity: 0, x: -40, scale: 0.94 }}
                          animate={isVisible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -40, scale: 0.94 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <TimelineCard s={s} isVisible={isVisible} isMobile={false} />
                        </motion.div>
                      )}
                    </div>
                    <div style={{ display: "flex", justifyContent: "center", zIndex: 2 }}>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={isVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                        style={{
                          width: "44px", height: "44px", borderRadius: "50%",
                          background: isVisible ? T.accent : T.bg,
                          border: `2px solid ${isVisible ? T.accent : T.border}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontFamily: T.mono, fontSize: "0.65rem", fontWeight: 700,
                          color: isVisible ? "#fff" : T.muted, letterSpacing: "0.04em",
                          boxShadow: isVisible
                            ? `0 0 0 6px ${T.bg}, 0 0 0 8px ${T.accent}30, 0 0 20px ${T.accent}40`
                            : `0 0 0 6px ${T.bg}, 0 0 0 7px ${T.border}`,
                          transition: "all 0.4s ease",
                        }}
                      >{s.num}</motion.div>
                    </div>
                    <div style={{ padding: "24px 0 24px 40px" }}>
                      {!isLeft && (
                        <motion.div
                          initial={{ opacity: 0, x: 40, scale: 0.94 }}
                          animate={isVisible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 40, scale: 0.94 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <TimelineCard s={s} isVisible={isVisible} isMobile={false} />
                        </motion.div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};




/* ═══════════════════════════════════════════════════
   FAQ SECTION (GEO & Technical Q&A)
   ═══════════════════════════════════════════════════ */
const FAQ_ITEMS = [
  {
    q: "What is Interview AI?",
    a: "Interview AI is an AI hiring platform that streamlines candidate screening, role-specific video and voice interviews, and automated evaluation reports for hiring teams."
  },
  {
    q: "How does Interview AI evaluate candidate responses?",
    a: "Interview AI generates dynamic, role-specific interview questions based on job requirements and resume details. It transcribes spoken candidate answers and evaluates them against structured scoring criteria for technical depth, relevance, and clarity."
  },
  {
    q: "How do candidates complete an interview?",
    a: "Recruiters create a campaign and share a unique link with applicants. Candidates open the interview session in their web browser, complete an initial camera and microphone check, and answer AI-guided questions at their own pace."
  },
  {
    q: "How does Interview AI streamline high-volume screening?",
    a: "By providing automated, self-administered interview sessions, Interview AI allows talent teams to screen entire candidate pools asynchronously without manual scheduling bottlenecks, delivering consistent scorecard summaries for every applicant."
  }
];

const FAQItem = ({ item, isOpen, onToggle, isMobile }) => (
  <div
    style={{
      borderBottom: `1px solid ${T.border}`,
      padding: isMobile ? "18px 0" : "22px 0",
    }}
  >
    <button
      onClick={onToggle}
      type="button"
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        textAlign: "left",
        fontFamily: T.sans,
      }}
      aria-expanded={isOpen}
    >
      <h3
        style={{
          margin: 0,
          fontFamily: T.sans,
          fontSize: isMobile ? "0.98rem" : "1.1rem",
          fontWeight: 600,
          color: T.ink,
          letterSpacing: "-0.02em",
          paddingRight: "16px",
        }}
      >
        {item.q}
      </h3>
      <motion.span
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: T.accent,
          flexShrink: 0,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          style={{ overflow: "hidden" }}
        >
          <p
            style={{
              margin: "12px 0 4px",
              fontFamily: T.sans,
              fontSize: isMobile ? "0.875rem" : "0.95rem",
              color: T.muted,
              lineHeight: 1.65,
            }}
          >
            {item.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = ({ isMobile, isTablet }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      style={{
        background: T.bgAlt,
        padding: isMobile ? "60px 20px" : isTablet ? "80px 32px" : "100px 40px",
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: "840px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: isMobile ? "36px" : "48px" }}>
          <Tag>Frequently Asked Questions</Tag>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: T.serif,
              fontWeight: 400,
              fontSize: isMobile ? "2rem" : "clamp(2.2rem, 4vw, 3rem)",
              color: T.ink,
              letterSpacing: "-0.04em",
              lineHeight: 1.15,
              margin: "0 0 14px",
            }}
          >
            Everything you need to know about{" "}
            <span style={{ fontStyle: "italic", color: T.accent }}>Interview AI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: T.sans,
              fontSize: isMobile ? "0.95rem" : "1.02rem",
              color: T.muted,
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Got questions? Here are clear, factual answers about our automated hiring platform.
          </motion.p>
        </div>

        <div
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            padding: isMobile ? "16px 20px" : "24px 36px",
            border: `1px solid ${T.border}`,
            boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
          }}
        >
          {FAQ_ITEMS.map((item, idx) => (
            <FAQItem
              key={idx}
              item={item}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   CTA
   ═══════════════════════════════════════════════════ */
const CTA = ({ onGetStarted, onExploreDashboard, isMobile, isTablet }) => (
  <section id="pricing" style={{
    background: T.bg,
    padding: isMobile ? "60px 20px" : isTablet ? "80px 32px" : "120px 40px",
  }}>
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          border: `1px solid ${T.border}`, borderRadius: "20px",
          padding: isMobile ? "40px 24px" : isTablet ? "60px 48px" : "80px 64px",
          position: "relative", overflow: "hidden",
          background: T.bgAlt,
        }}
      >
        <div style={{
          position: "absolute", right: "-20px", bottom: "-40px",
          fontFamily: T.serif, fontSize: isMobile ? "160px" : "260px",
          fontWeight: 400, color: `${T.accent}06`,
          lineHeight: 1, userSelect: "none", pointerEvents: "none",
          letterSpacing: "-0.06em",
        }}>→</div>

        <Tag>Get started</Tag>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontFamily: T.serif, fontWeight: 400,
            fontSize: isMobile ? "2rem" : "clamp(2.2rem, 5vw, 4rem)",
            color: T.ink, letterSpacing: "-0.04em", lineHeight: 1.1,
            margin: "0 0 20px", maxWidth: "600px",
          }}
        >
          Ready to hire with<br />
          <span style={{ fontStyle: "italic", color: T.accent }}>actual intelligence?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: T.sans,
            fontSize: isMobile ? "0.95rem" : "1.05rem",
            color: T.muted, marginBottom: "40px", lineHeight: 1.65,
            maxWidth: "480px",
          }}
        >
          Join hiring teams using Interview AI. Setup takes minutes. Results are immediate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
        >
          <motion.button
            onClick={onGetStarted}
            whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(22,21,26,0.25)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: T.sans, fontWeight: 700,
              fontSize: isMobile ? "0.875rem" : "0.95rem",
              padding: isMobile ? "13px 24px" : "15px 32px",
              borderRadius: "8px", border: "none",
              background: T.ink, color: "#fff",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(22,21,26,0.2)",
              letterSpacing: "-0.01em",
            }}
          >
            Start free trial →
          </motion.button>
          <motion.button
            onClick={onExploreDashboard}
            whileHover={{ scale: 1.03, borderColor: T.accent, color: T.accent }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: T.sans, fontWeight: 600,
              fontSize: isMobile ? "0.875rem" : "0.95rem",
              padding: isMobile ? "13px 24px" : "15px 32px",
              borderRadius: "8px",
              border: `1.5px solid ${T.border}`, background: "transparent",
              color: T.inkMid, cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
            }}
          >
            See a demo
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════
   ROOT
   ═══════════════════════════════════════════════════ */
const HomeContent = ({ onGetStarted, onExploreDashboard }) => {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth > 768 && windowWidth <= 1024;

  return (
    <div id="top-anchor" style={{ fontFamily: T.sans, background: T.bg, overflowX: "hidden" }}>
      <FontInjector />
      <Hero
        onGetStarted={onGetStarted}
        onExploreDashboard={onExploreDashboard}
        isMobile={isMobile}
        isTablet={isTablet}
      />
      <Features isMobile={isMobile} isTablet={isTablet} />
      <HowItWorks isMobile={isMobile} isTablet={isTablet} />
      <FAQ isMobile={isMobile} isTablet={isTablet} />
      <CTA
        onGetStarted={onGetStarted}
        onExploreDashboard={onExploreDashboard}
        isMobile={isMobile}
        isTablet={isTablet}
      />

      <style>{`
        * { box-sizing: border-box; }
        
        /* Prevent horizontal overflow on all screens */
        body { overflow-x: hidden; }

        /* Smooth scrolling */
        html { scroll-behavior: smooth; }

        /* Touch-friendly tap targets */
        button { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }

        /* Prevent text size adjustment on iOS */
        body { -webkit-text-size-adjust: 100%; }

        /* iPhone SE and very small screens */
        @media (max-width: 380px) {
          /* Stack CTA buttons vertically */
          #pricing button {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        /* All mobile phones */
        @media (max-width: 768px) {
          /* Hero BG image — very faint on mobile */
          .hero-bg-image {
            opacity: 0.06 !important;
          }
        }

        /* Tablets portrait */
        @media (min-width: 769px) and (max-width: 1024px) {
          /* Timeline uses stacked layout on tablets too for readability */
          .timeline-row {
            grid-template-columns: 1fr 52px 1fr !important;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default HomeContent;