import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const C = {
  indigo: "#6265F4",
  indigoDark: "#4B4EC8",
  ink: "#0D0D1A",
  muted: "#6B7280",
  mutedLight: "#9CA3AF",
  borderLight: "rgba(0,0,0,0.07)",
  surface: "#F7F7FC",
};

export default function Footer({ onProductNavigate }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  // ✅ Removed unused windowWidth, width, and isMobile declarations

  const cols = [
    {
      heading: "Product",
      links: [
        { label: "Features", target: "platform" },
        { label: "Pricing", target: "pricing" },
        { label: "How It Works", target: "how-it-works" },
        { label: "FAQ", target: "faq" },
      ],
    },
    {
      heading: "Legal & Support",
      links: [
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Refund Policy", href: "/refund-policy" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ];

  const handleProductClick = (target) => {
    if (onProductNavigate) { onProductNavigate(target); return; }
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer style={{ background: "#fff", borderTop: `1px solid ${C.borderLight}`, fontFamily: "'Sora', sans-serif" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 20px 28px" }}>

        {/* Main grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px",
            marginBottom: "40px",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <Link to="/" aria-label="Interview AI Home" style={{ display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "14px" }}>
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoDark})`,
                  boxShadow: `0 4px 12px ${C.indigo}45`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M9.18083 2.345C9.21654 2.15384 9.31798 1.98118 9.46758 1.85693C9.61718 1.73268 9.80553 1.66467 10 1.66467C10.1945 1.66467 10.3828 1.73268 10.5324 1.85693C10.682 1.98118 10.7835 2.15384 10.8192 2.345L11.695 6.97667C11.7572 7.30596 11.9172 7.60885 12.1542 7.84581C12.3912 8.08277 12.694 8.2428 13.0233 8.305L17.655 9.18083C17.8462 9.21654 18.0188 9.31798 18.1431 9.46758C18.2673 9.61718 18.3353 9.80553 18.3353 10C18.3353 10.1945 18.2673 10.3828 18.1431 10.5324C18.0188 10.682 17.8462 10.7835 17.655 10.8192L13.0233 11.695C12.694 11.7572 12.3912 11.9172 12.1542 12.1542C11.9172 12.3912 11.7572 12.694 11.695 13.0233L10.8192 17.655C10.7835 17.8462 10.682 18.0188 10.5324 18.1431C10.3828 18.2673 10.1945 18.3353 10 18.3353C9.80553 18.3353 9.61718 18.2673 9.46758 18.1431C9.31798 18.0188 9.21654 17.8462 9.18083 17.655L8.305 13.0233C8.2428 12.694 8.08277 12.3912 7.84581 12.1542C7.60885 11.9172 7.30596 11.7572 6.97667 11.695L2.345 10.8192C2.15384 10.7835 1.98118 10.682 1.85693 10.5324C1.73268 10.3828 1.66467 10.1945 1.66467 10C1.66467 9.80553 1.73268 9.61718 1.85693 9.46758C1.98118 9.31798 2.15384 9.21654 2.345 9.18083L6.97667 8.305C7.30596 8.2428 7.60885 8.08277 7.84581 7.84581C8.08277 7.60885 8.2428 7.30596 8.305 6.97667L9.18083 2.345Z"
                    stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                  <path d="M16.6667 1.66667V5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                  <path d="M18.3333 3.33333H15" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                  <path d="M3.33333 18.3333C4.25381 18.3333 5 17.5871 5 16.6667C5 15.7462 4.25381 15 3.33333 15C2.41286 15 1.66667 15.7462 1.66667 16.6667C1.66667 17.5871 2.41286 18.3333 3.33333 18.3333Z"
                    stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                </svg>
              </motion.div>
              <span style={{ fontWeight: 700, fontSize: "1.05rem", color: C.ink, letterSpacing: "-0.03em" }}>
                Interview<span style={{ color: C.indigo }}> AI</span>
              </span>
            </Link>

            <p style={{ fontSize: "0.875rem", color: C.muted, lineHeight: 1.7, maxWidth: "320px", margin: "0 0 20px" }}>
              Interview AI. AI-powered platform automating HR workflows, candidate screening, and structured interview evaluations at scale.
            </p>
          </div>

          {/* Link columns — side by side on mobile */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            {cols.map((col, ci) => (
              <motion.div
                key={col.heading}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + ci * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <p style={{
                  fontWeight: 700, fontSize: "0.8rem", color: C.ink,
                  letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "14px",
                }}>
                  {col.heading}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.target ? (
                        <motion.a
                          href={`#${item.target}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleProductClick(item.target);
                          }}
                          whileHover={{ color: C.indigo }}
                          style={{
                            fontSize: "0.875rem", color: C.muted, textDecoration: "none",
                            display: "inline-block", transition: "color 0.15s", cursor: "pointer",
                            touchAction: "manipulation",
                          }}
                        >
                          {item.label}
                        </motion.a>
                      ) : (
                        <motion.a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          whileHover={{ color: C.indigo }}
                          style={{
                            fontSize: "0.875rem", color: C.muted, textDecoration: "none",
                            display: "inline-block", transition: "color 0.15s",
                          }}
                        >
                          {item.label}
                        </motion.a>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{
            borderTop: `1px solid ${C.borderLight}`,
            paddingTop: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ fontSize: "0.78rem", color: C.mutedLight, margin: 0, textAlign: "center" }}>
            © {new Date().getFullYear()} Interview AI. All rights reserved.
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr !important;
            gap: 48px !important;
          }
          .footer-grid > div:last-child {
            display: contents;
          }
        }
        @media (max-width: 374px) {
          .footer-grid > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}