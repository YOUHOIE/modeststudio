import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";
import ContactFormComponent from "@/components/ContactFormComponent";

const NAV_LINKS = [
  { label: "案例分享", href: "/projects" },
  { label: "服務流程", href: "/service" },
  { label: "聯絡我們", href: "/contact" },
];

const OFFICES = [
  {
    city: "台北",
    label: "台北辦公室",
    address: "103 台北市大同區承德路三段157號2樓",
    mapQuery: "台北市大同區承德路三段157號",
  },
  {
    city: "桃園",
    label: "桃園辦公室",
    address: "桃園市桃園區中正路1415號2樓",
    mapQuery: "桃園市桃園區中正路1415號",
  },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/modest.interior_design/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:modest.interior@gmail.com",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New', sans-serif", background: "#f9f7f4", minHeight: "100vh", color: "#2c2c2c" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Noto+Serif+TC:wght@300;400&family=Zen+Kaku+Gothic+New:wght@300;400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(249,247,244,0.96)", backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e0d8cc", padding: isMobile ? "0 20px" : "0 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px"
      }}>
        <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "2px", flexShrink: 0 }}>
          <span style={{ fontFamily: "'Zen Kaku Gothic New', sans-serif", fontSize: isMobile ? "18px" : "20px", fontWeight: 400, letterSpacing: "0.12em" }}>謙設計制作</span>
          {!isMobile && <span style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#8a7f72", fontFamily: "sans-serif", fontWeight: 300 }}>MODEST INTERIOR DESIGN</span>}
        </div>
        {isMobile ? (
          <MobileNav />
        ) : (
          <div style={{ display: "flex", gap: "48px" }}>
            {NAV_LINKS.map(link => (
              <button key={link.href} onClick={() => navigate(link.href)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Noto Serif TC', serif", fontSize: "14px", fontWeight: 300,
                  color: link.href === "/contact" ? "#2c2c2c" : "#5a5147",
                  letterSpacing: "0.15em", padding: "4px 0",
                  borderBottom: link.href === "/contact" ? "1px solid #2c2c2c" : "1px solid transparent",
                  transition: "border-color 0.2s"
                }}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* PAGE HEADER */}
      <div style={{ paddingTop: isMobile ? "100px" : "140px", paddingBottom: isMobile ? "48px" : "72px", textAlign: "center" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.4em", color: "#8a7f72", marginBottom: isMobile ? "14px" : "18px", fontFamily: "sans-serif", fontWeight: 300 }}>GET IN TOUCH</p>
        <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "22px" : "clamp(32px, 6vw, 48px)", fontWeight: 300, margin: 0, letterSpacing: isMobile ? "0.02em" : "0.08em" }}>聯絡我們</h1>
        <div style={{ width: "30px", height: "1px", background: "#c4b9a8", margin: isMobile ? "24px auto" : "36px auto" }} />
        <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "13px", color: "#8a7f72", fontWeight: 300, lineHeight: 1.8 }}>歡迎預約諮詢<br/>與我們分享您的空間想像</p>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: isMobile ? "0 24px 80px" : "0 48px 120px" }}>

        {/* contact-main：左右並排（desktop）/ 上下排列（mobile） */}
        <div style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "stretch" : "flex-start",
          gap: isMobile ? "0" : "80px",
        }}>

          {/* contact-info（左側 / mobile order:2）：電話 → 社群 */}
          <div style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            order: isMobile ? 2 : 1,
            marginBottom: isMobile ? "0" : "0",
            marginTop: isMobile ? "40px" : "0",
          }}>

            {/* 電話 */}
            <div style={{ marginBottom: "48px" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "14px" }}>PHONE</p>
              <a href="tel:033026131" style={{
                fontFamily: "'Noto Serif TC', serif",
                fontSize: isMobile ? "24px" : "28px",
                fontWeight: 300, letterSpacing: "0.1em",
                color: "#2c2c2c", textDecoration: "none",
                display: "block", marginBottom: "6px",
              }}>
                03-302-6131
              </a>
              <p style={{ fontSize: "11px", color: "#b8aea0", fontFamily: "sans-serif", letterSpacing: "0.1em", margin: 0 }}>週一至週五 10:00–18:00</p>
            </div>

            {/* 社群媒體 */}
            <div style={{ marginBottom: isMobile ? "0" : "48px" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "20px" }}>FOLLOW US</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {SOCIALS.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "flex", alignItems: "center", gap: "14px",
                      color: "#7a6f64", textDecoration: "none",
                      fontSize: "13px", letterSpacing: "0.15em",
                      fontFamily: "'Noto Serif TC', serif", fontWeight: 300,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#2c2c2c"}
                    onMouseLeave={e => e.currentTarget.style.color = "#7a6f64"}
                  >
                    {s.icon}
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* 辦公室：台北 + 桃園（desktop only，在左欄最下方） */}
            {!isMobile && (
              <div style={{ marginTop: "48px" }}>
                <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "24px" }}>OUR OFFICES</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
                  {OFFICES.map(office => (
                    <div key={office.city} style={{ display: "flex", flexDirection: "column" }}>
                      <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "8px" }}>
                        {office.city === "台北" ? "TAIPEI" : "TAOYUAN"} OFFICE
                      </p>
                      <h3 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "15px", fontWeight: 400, margin: "0 0 4px", letterSpacing: "0.05em" }}>
                        {office.label}
                      </h3>
                      <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "12px", color: "#7a6f64", fontWeight: 300, margin: "0 0 12px", lineHeight: 1.7 }}>
                        {office.address}
                      </p>
                      <div style={{ marginTop: "auto", width: "100%", aspectRatio: "4/3", overflow: "hidden", border: "1px solid #e0d8cc", marginBottom: "8px" }}>
                        <iframe
                          title={office.label}
                          width="100%" height="100%" frameBorder="0"
                          style={{ border: 0, display: "block" }}
                          loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                        />
                      </div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                        target="_blank" rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "10px", letterSpacing: "0.2em", color: "#b8aea0", textDecoration: "none", fontFamily: "sans-serif", transition: "color 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.color = "#5a5147"}
                        onMouseLeave={e => e.currentTarget.style.color = "#b8aea0"}
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15,3 21,3 21,9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        在 Google Maps 中開啟
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* contact-form（右側 / mobile order:1） */}
          <div style={{
            flex: 1,
            order: isMobile ? 1 : 2,
            background: "#ffffff",
            padding: isMobile ? "36px 24px" : "52px 48px",
            border: "1px solid #e8e0d6",
            boxSizing: "border-box",
          }}>
            <div style={{ marginBottom: "36px", textAlign: isMobile ? "center" : "left" }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "12px" }}>CONTACT FORM</p>
              <h2 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "20px" : "24px", fontWeight: 300, margin: "0 0 8px", letterSpacing: "0.08em" }}>線上預約諮詢</h2>
              <p style={{ fontSize: "12px", color: "#8a7f72", fontFamily: "'Noto Serif TC', serif", fontWeight: 300, margin: 0, lineHeight: 1.8 }}>填寫以下表單，我們將盡速與您聯繫</p>
            </div>
            <ContactFormComponent isMobile={isMobile} />
          </div>

        </div>

        {/* 辦公室：手機版，獨立顯示於表單下方 */}
        {isMobile && (
          <div style={{ marginTop: "48px" }}>
            <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "24px" }}>OUR OFFICES</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {OFFICES.map(office => (
                <div key={office.city}>
                  <p style={{ fontSize: "9px", letterSpacing: "0.5em", color: "#b8aea0", fontFamily: "sans-serif", marginBottom: "8px" }}>
                    {office.city === "台北" ? "TAIPEI" : "TAOYUAN"} OFFICE
                  </p>
                  <h3 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "15px", fontWeight: 400, margin: "0 0 4px", letterSpacing: "0.05em" }}>
                    {office.label}
                  </h3>
                  <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "12px", color: "#7a6f64", fontWeight: 300, margin: "0 0 12px", lineHeight: 1.7 }}>
                    {office.address}
                  </p>
                  <div style={{ width: "100%", aspectRatio: "4/3", overflow: "hidden", border: "1px solid #e0d8cc", marginBottom: "8px" }}>
                    <iframe
                      title={office.label}
                      width="100%" height="100%" frameBorder="0"
                      style={{ border: 0, display: "block" }}
                      loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                    />
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "10px", letterSpacing: "0.2em", color: "#b8aea0", textDecoration: "none", fontFamily: "sans-serif", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#5a5147"}
                    onMouseLeave={e => e.currentTarget.style.color = "#b8aea0"}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15,3 21,3 21,9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    在 Google Maps 中開啟
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <Footer isMobile={isMobile} />
    </div>
  );
}