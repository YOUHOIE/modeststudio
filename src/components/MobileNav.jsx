import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "案例分享", href: "/projects" },
  { label: "服務流程", href: "/service" },
  { label: "聯絡我們", href: "/contact" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/modest.interior_design/",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:modest.interior@gmail.com",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const scrollYRef = useRef(0);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setIsClosing(false);
    }
  }, [open]);

  useEffect(() => {
    setIsClosing(true);
    const timer = setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const go = (href) => {
    setIsClosing(true);
    setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
      navigate(href);
    }, 200);
  };

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="開啟選單"
        style={{
          position: "relative", zIndex: 9999,
          background: "none", border: "none", cursor: "pointer",
          width: "36px", height: "36px",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: "5px", padding: "6px",
        }}
      >
        <span style={{ display: "block", width: "20px", height: "1px", background: "#2c2c2c" }} />
        <span style={{ display: "block", width: "14px", height: "1px", background: "#2c2c2c", alignSelf: "flex-start", marginLeft: "3px" }} />
        <span style={{ display: "block", width: "20px", height: "1px", background: "#2c2c2c" }} />
      </button>

      {/* Backdrop */}
      {open && (
        <div
          onClick={() => {
            setIsClosing(true);
            setTimeout(() => {
              setOpen(false);
              setIsClosing(false);
            }, 200);
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 1000,
            background: "rgba(44,40,36,0.35)",
            opacity: isClosing ? 0 : 1,
            pointerEvents: "auto",
            transition: "opacity 0.2s ease-out",
          }}
        />
      )}

      {/* Slide-out panel */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "82%",
            maxWidth: "320px",
            height: "100vh",
            zIndex: 9997,
            background: "#f5f2ee",
            transform: isClosing ? "translateX(-100%)" : "translateX(0)",
            transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
            willChange: "transform",
          }}
          onTouchMove={(e) => e.stopPropagation()}
        >
        {/* Top bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "24px 28px 20px",
          borderBottom: "1px solid rgba(196,185,168,0.3)",
          flexShrink: 0,
        }}>
          <span style={{
            fontFamily: "'Zen Kaku Gothic New', sans-serif",
            fontSize: "15px", fontWeight: 400,
            letterSpacing: "0.14em", color: "#2c2c2c"
          }}>謙設計制作</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="關閉選單"
            style={{
              background: "none", border: "none", cursor: "pointer",
              width: "32px", height: "32px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#8a7f72", padding: 0, zIndex: 9999,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav style={{ padding: "40px 28px", flex: 1 }}>
          <p style={{
            fontSize: "8px", letterSpacing: "0.45em", color: "#b8aea0",
            fontFamily: "sans-serif", marginBottom: "28px"
          }}>MENU</p>
          {NAV_LINKS.map((link, i) => (
            <div key={link.href}>
              <button
                onClick={() => go(link.href)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  width: "100%", textAlign: "left",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px", fontWeight: 300,
                  color: location.pathname === link.href ? "#2c2c2c" : "#7a6f64",
                  letterSpacing: "0.06em",
                  padding: "14px 0",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  borderBottom: "1px solid rgba(196,185,168,0.25)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "#2c2c2c"}
                onMouseLeave={e => e.currentTarget.style.color = location.pathname === link.href ? "#2c2c2c" : "#7a6f64"}
              >
                <span>{link.label}</span>
                {location.pathname === link.href && (
                  <span style={{ width: "20px", height: "1px", background: "#c4b9a8", flexShrink: 0 }} />
                )}
              </button>
            </div>
          ))}
        </nav>

        {/* Bottom: socials + copyright */}
        <div style={{
          padding: "28px",
          borderTop: "1px solid rgba(196,185,168,0.25)",
          flexShrink: 0,
        }}>
          <p style={{
            fontSize: "8px", letterSpacing: "0.45em", color: "#b8aea0",
            fontFamily: "sans-serif", marginBottom: "20px"
          }}>FOLLOW US</p>
          <div style={{ display: "flex", gap: "20px", marginBottom: "28px" }}>
            {SOCIALS.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#8a7f72", display: "block", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#2c2c2c"}
                onMouseLeave={e => e.currentTarget.style.color = "#8a7f72"}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <p style={{
            fontSize: "9px", letterSpacing: "0.15em", color: "#c4b9a8",
            fontFamily: "sans-serif", margin: 0, lineHeight: 1.8
          }}>
            © 2025 謙設計制作<br />MODEST INTERIOR DESIGN
          </p>
        </div>
        </div>
      )}
    </>
  );
}