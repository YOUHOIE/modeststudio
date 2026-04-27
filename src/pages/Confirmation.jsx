import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New', sans-serif", background: "#f9f7f4", minHeight: "100vh", color: "#2c2c2c", display: "flex", flexDirection: "column" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Noto+Serif+TC:wght@300;400&family=Zen+Kaku+Gothic+New:wght@300;400&display=swap" rel="stylesheet" />

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        <div style={{ maxWidth: "600px", textAlign: "center" }}>
          {/* Success Icon */}
          <div style={{ marginBottom: "40px" }}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="1.5" style={{ margin: "0 auto" }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>

          {/* Title */}
          <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 300, margin: "0 0 20px", letterSpacing: "0.08em" }}>
            預約已完成
          </h1>

          {/* Divider */}
          <div style={{ width: "36px", height: "1px", background: "#c4b9a8", margin: "24px auto 28px" }} />

          {/* Message */}
          <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "16px", color: "#5a5147", fontWeight: 300, lineHeight: 1.8, margin: "0 0 12px" }}>
            感謝您的預約！
          </p>
          <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "14px", color: "#8a7f72", fontWeight: 300, lineHeight: 1.8, margin: "0 0 48px" }}>
            我們已收到您的信息，將在 24 小時內與您聯絡，<br />為您規劃最適合的設計方案。
          </p>

          {/* Button */}
          <button
            onClick={() => navigate("/")}
            style={{
              padding: window.innerWidth < 768 ? "16px 36px" : "14px 36px",
              fontSize: "12px",
              letterSpacing: "0.25em",
              fontFamily: "'Noto Serif TC', serif",
              fontWeight: 400,
              color: "#ffffff",
              background: "#2c2c2c",
              border: "none",
              cursor: "pointer",
              transition: "background 0.2s",
              minHeight: window.innerWidth < 768 ? "44px" : "auto",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#1a1a1a")}
            onMouseLeave={(e) => (e.target.style.background = "#2c2c2c")}
          >
            回到首頁
          </button>
        </div>
      </div>

      {/* Footer */}
      <Footer isMobile={window.innerWidth < 768} />
    </div>
  );
}