import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

const NAV_LINKS = [
  { label: "案例分享", href: "/projects" },
  { label: "服務流程", href: "/service" },
  { label: "聯絡我們", href: "/contact" },
];

const STEPS = [
  {
    num: "01",
    title: "初步諮詢",
    en: "CONSULTATION",

    desc: "透過一對一的深度對談，我們傾聽您對空間的想像、生活習慣與預算規劃。這是設計的起點，也是彼此建立信任的開始。",
    icon: "◯",
  },
  {
    num: "02",
    title: "現場丈量",
    en: "SITE SURVEY",
    desc: "設計師親赴現場精確丈量，記錄空間尺寸、採光方向、現有管線位置，為後續設計提供精準的基礎資料。",
    icon: "□",
  },
  {
    num: "03",
    title: "概念提案",
    en: "CONCEPT DESIGN",

    desc: "根據溝通結果，提出初步平面配置與風格意象板（Mood Board），呈現空間的整體調性與視覺方向，確認設計概念。",
    icon: "△",
  },
  {
    num: "04",
    title: "委託簽約",
    en: "CONTRACTING",
    desc: "確立合作意向後進行簽約，明確後續設計時程與工程預算，確保專案依序精準執行。",
    icon: "◻",
  },
  {
    num: "05",
    title: "細部設計",
    en: "DETAIL DESIGN",

    desc: "完成詳細施工圖、材料規格書、燈光計畫及3D視覺呈現，讓您在動工前清楚看到完工後的樣貌，充分掌握每個設計決策。",
    icon: "◇",
  },
  {
    num: "06",
    title: "施工監管",
    en: "CONSTRUCTION",

    desc: "專業工程監理，設計師親自到場查核關鍵節點，確保施工細節符合設計意圖，品質不妥協，時程不脫班。",
    icon: "▷",
  },
  {
    num: "07",
    title: "完工驗收",
    en: "HANDOVER",
    desc: "完工後與屋主進行全面驗收，確認所有細節達到標準，並提供空間維護建議與保固服務，讓您安心入住。",
    icon: "★",
  },
];

export default function Service() {
  const navigate = useNavigate();
  const [active, setActive] = useState(null);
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
        <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "2px" }}>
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
                  color: link.href === "/service" ? "#2c2c2c" : "#5a5147",
                  letterSpacing: "0.15em", padding: "4px 0",
                  borderBottom: link.href === "/service" ? "1px solid #2c2c2c" : "1px solid transparent",
                  transition: "border-color 0.2s"
                }}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* PAGE HEADER */}
      <div style={{ paddingTop: isMobile ? "100px" : "140px", paddingBottom: isMobile ? "80px" : "80px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", letterSpacing: "0.05em", color: "#8a7f72", marginBottom: isMobile ? "16px" : "20px", fontFamily: "sans-serif", fontWeight: 300 }}>HOW WE WORK</p>
        <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "22px" : "clamp(28px, 5vw, 48px)", fontWeight: 300, margin: 0, letterSpacing: isMobile ? "0.02em" : "0.08em" }}>服務流程</h1>
        <div style={{ width: isMobile ? "32px" : "40px", height: "1px", background: "#c4b9a8", margin: isMobile ? "24px auto" : "32px auto" }} />
        <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "14px", color: "#8a7f72", fontWeight: 300, letterSpacing: "0em", maxWidth: "520px", margin: "0 auto", lineHeight: isMobile ? 2.2 : 2.2 }}>
          我們相信，好的空間需要充分的溝通與用心的陪伴
          <br style={{ display: isMobile ? "block" : "none" }} />
          從構想到入住，與您同行每一步
        </p>
      </div>

      {/* TIMELINE */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: isMobile ? "0 20px 100px" : "0 40px 80px" }}>
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            onClick={() => setActive(active === i ? null : i)}
            style={{ cursor: "pointer", marginBottom: "0" }}
          >
            <div style={{
              display: isMobile ? "flex" : "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? "16px" : "40px",
              padding: isMobile ? "40px 0" : "36px 0", borderBottom: "1px solid #e0d8cc",
              transition: "all 0.2s"
            }}
              onMouseEnter={e => { if (!isMobile) e.currentTarget.style.paddingLeft = "8px"; }}
              onMouseLeave={e => { if (!isMobile) e.currentTarget.style.paddingLeft = "0"; }}>
              {/* Number */}
              <span style={{
                fontFamily: "'Zen Kaku Gothic New', sans-serif",
                fontSize: isMobile ? "20px" : "28px", fontWeight: 300, color: active === i ? "#2c2c2c" : isMobile ? "#8a7f72" : "#e0d8cc",
                transition: "color 0.3s", lineHeight: 1, width: isMobile ? "32px" : "48px", flexShrink: 0, letterSpacing: isMobile ? "0.08em" : "0.05em"
              }}>
                {step.num}
              </span>
              {/* Title block */}
              <div style={{ flex: 1 }}>
                <div style={{ display: isMobile ? "flex" : "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "baseline", gap: isMobile ? "8px" : "16px", marginBottom: isMobile ? "0" : "4px" }}>
                  <h3 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "16px" : "17px", fontWeight: 300, margin: 0, letterSpacing: "0.08em" }}>{step.title}</h3>
                  <span style={{ fontSize: isMobile ? "10px" : "8px", letterSpacing: isMobile ? "0.35em" : "0.4em", color: "#8a7f72", fontFamily: "sans-serif", fontWeight: 300 }}>{step.en}</span>
                </div>

              </div>
              {/* Arrow */}
              <span style={{
                fontSize: "18px", color: "#c4b9a8", transition: "transform 0.3s",
                transform: active === i ? "rotate(90deg)" : "rotate(0deg)", flexShrink: 0, display: isMobile ? "none" : "block"
              }}>›</span>
            </div>
            {/* Expanded */}
            {active === i && (
              <div style={{
                padding: isMobile ? "24px 0" : "28px 0 28px 104px",
                borderBottom: isMobile ? "none" : "1px solid #e0d8cc",
                background: "transparent",
                width: "100%"
              }}>
                <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "14px" : "12px", lineHeight: isMobile ? 2 : 2, color: "#5a5147", fontWeight: 300, letterSpacing: isMobile ? "0.1em" : "0.14em", margin: 0, maxWidth: "560px" }}>
                  {step.desc}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* WHY US */}
      <div style={{ background: "#2b2b2b", padding: isMobile ? "100px 20px" : "110px 48px" }}>
        <div style={{ maxWidth: isMobile ? "560px" : "1200px", margin: "0 auto" }}>
          <p style={{ fontSize: isMobile ? "8px" : "9px", letterSpacing: isMobile ? "0.45em" : "0.55em", color: "#5a5147", fontFamily: "sans-serif", textAlign: "center", margin: "0 0 16px" }}>WHY MODEST</p>
          <h2 style={{
            fontFamily: "'Noto Serif TC', serif",
            fontSize: isMobile ? "22px" : "28px",
            fontWeight: 300, color: "#e8e2d9",
            textAlign: "center", margin: "0 0 24px",
            letterSpacing: isMobile ? "0.02em" : "0.1em", lineHeight: 1.6
          }}>為什麼選擇我們</h2>
          <div style={{ width: "32px", height: "1px", background: "#4a443d", margin: "0 auto 32px" }} />
          <p style={{ fontSize: isMobile ? "14px" : "13px", color: "#7d726a", fontWeight: 300, letterSpacing: isMobile ? "0.1em" : "0.15em", textAlign: "center", lineHeight: 2, margin: "0 0 64px", fontFamily: "'Noto Serif TC', serif" }}>
            每一個細節，都是我們對空間的承諾
          </p>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: isMobile ? "20px" : "32px" }}>
            {[
              { title: "全程陪伴", desc: "從初期溝通到最後驗收，我們全程與您同在，確保每一步都符合您的期待與視野。" },
              { title: "透明溝通", desc: "定期進度更新、詳細預算說明、施工細節交流，讓您隨時掌握專案動向，安心無虞。" },
              { title: "細節堅持", desc: "選材講究、施工用心、設計精緻，我們對每一道工序嚴格把關，力求呈現完美成果。" },
              { title: "售後保固", desc: "工程完成後提供完整保固服務，快速回應問題，定期維護建議，讓您的空間持久如新。" },
            ].map(item => (
              <div key={item.title} style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(196,185,168,0.12)", borderRadius: "3px",
                padding: isMobile ? "28px 20px" : "36px 32px", transition: "all 0.3s",
                cursor: "pointer"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(196,185,168,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(196,185,168,0.12)"; }}>
                <h4 style={{
                  fontFamily: "'Noto Serif TC', serif",
                  fontSize: isMobile ? "15px" : "17px",
                  fontWeight: 400, color: "#e8e2d9",
                  margin: "0 0 16px", letterSpacing: isMobile ? "0.08em" : "0.12em", lineHeight: 1.4
                }}>{item.title}</h4>
                <p style={{
                  fontFamily: "'Noto Serif TC', serif",
                  fontSize: isMobile ? "12px" : "13px",
                  fontWeight: 300, color: "#8a7f72",
                  margin: 0, letterSpacing: "0.05em", lineHeight: 1.9
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <Footer isMobile={isMobile} />
    </div>
  );
}