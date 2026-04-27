import { useNavigate } from "react-router-dom";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/modest.interior_design/" },
  { label: "Facebook", href: "https://www.facebook.com/p/%E8%AC%99-%E8%A8%AD%E8%A8%88%E5%88%B6%E4%BD%9C-100066986168264/" },
  { label: "Line", href: "https://lin.ee/Z6ZLtwm" },
];

const getIcon = (label) => {
  const iconSize = 18;
  switch (label) {
    case "Instagram":
      return (
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "Line":
      return (
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M21 11.5C21 7.36 16.97 4 12 4S3 7.36 3 11.5c0 3.65 3.24 6.71 7.62 7.29.3.06.7.2.8.44.09.22.06.56.03.78l-.13.76c-.04.22-.18.88.77.48s5.13-3.02 7-5.18A6.52 6.52 0 0 0 21 11.5z" />
        </svg>
      );
    default:
      return null;
  }
};

const labelStyle = {
  fontSize: "8px",
  letterSpacing: "0.45em",
  color: "#8a7f72",
  fontFamily: "sans-serif",
  margin: 0,
  cursor: "pointer",
  transition: "color 0.2s",
};

const mobileNavStyle = {
  fontSize: "12px",
  letterSpacing: "0.2em",
  color: "#8a7f72",
  fontFamily: "sans-serif",
  margin: 0,
  cursor: "pointer",
  transition: "color 0.2s",
};

export default function Footer({ isMobile }) {
  const navigate = useNavigate();

  const handleNav = (href) => {
    navigate(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#f5f3ef", padding: isMobile ? "40px 28px 40px" : "80px 48px 52px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {isMobile ? (
           /* ── Mobile: Minimal Layout ── */
           <div style={{ display: "flex", flexDirection: "column", gap: "28px", alignItems: "center" }}>
             {/* Logo */}
             <img
               src="https://media.base44.com/images/public/69cc26a1e493768e3cb95669/d3ba327b7_LOGO.png"
               alt="謙設計制作"
               style={{ width: "48px", opacity: 0.85, cursor: "pointer" }}
               onClick={() => handleNav("/")}
             />

             {/* Social Icons */}
             <div style={{ display: "flex", gap: "20px" }}>
               {SOCIALS.map(s => (
                 <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                   style={{ color: "#8a7f72", display: "block", transition: "color 0.2s", lineHeight: 1 }}
                   onMouseEnter={e => e.currentTarget.style.color = "#2c2c2c"}
                   onMouseLeave={e => e.currentTarget.style.color = "#8a7f72"}>
                   {getIcon(s.label)}
                 </a>
               ))}
             </div>
           </div>
        ) : (
          /* ── Desktop: Left | Center Logo | Right ── */
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "60px" }}>

            {/* LEFT — PROJECTS + PROCESS */}
            <div style={{ display: "flex", gap: "64px", flex: "0 0 auto" }}>
              <div>
                <p
                  style={labelStyle}
                  onClick={() => handleNav("/projects")}
                  onMouseEnter={e => e.target.style.color = "#2c2c2c"}
                  onMouseLeave={e => e.target.style.color = "#c4b9a8"}
                >PROJECTS</p>
              </div>
              <div>
                <p
                  style={labelStyle}
                  onClick={() => handleNav("/service")}
                  onMouseEnter={e => e.target.style.color = "#2c2c2c"}
                  onMouseLeave={e => e.target.style.color = "#c4b9a8"}
                >PROCESS</p>
              </div>
            </div>

            {/* CENTER — Logo */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "0 0 auto" }}>
              <img
                src="https://media.base44.com/images/public/69cc26a1e493768e3cb95669/d3ba327b7_LOGO.png"
                alt="謙設計制作"
                style={{ width: "80px", opacity: 0.82, cursor: "pointer" }}
                onClick={() => handleNav("/")}
              />
            </div>

            {/* RIGHT — ADDRESS + SOCIAL MEDIA */}
            <div style={{ display: "flex", gap: "64px", flex: "0 0 auto" }}>
              <div>
                <p
                  style={labelStyle}
                  onClick={() => handleNav("/contact")}
                  onMouseEnter={e => e.target.style.color = "#2c2c2c"}
                  onMouseLeave={e => e.target.style.color = "#c4b9a8"}
                >ADDRESS</p>
              </div>
              <div style={{ display: "flex", gap: "18px" }}>
                {SOCIALS.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ color: "#9a8f84", display: "block", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#3a3530"}
                    onMouseLeave={e => e.currentTarget.style.color = "#9a8f84"}>
                    {getIcon(s.label)}
                  </a>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Divider + copyright (desktop only) */}
         {!isMobile && (
          <div style={{ marginTop: "56px", textAlign: "center" }}>
           <div style={{ width: "100%", height: "1px", background: "#e4ddd4", marginBottom: "24px" }} />
           <p style={{ fontSize: "8px", letterSpacing: "0.32em", color: "#c4b9a8", fontFamily: "sans-serif", margin: 0 }}>
             © 2026 謙設計制作 MODEST INTERIOR DESIGN. All rights reserved.
           </p>
          </div>
         )}

      </div>
    </footer>
  );
}