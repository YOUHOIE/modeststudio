import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Project } from "@/api/entities";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";
import LazyImage from "@/components/LazyImage";
import ProjectCard from "@/components/ProjectCard";

const NAV_LINKS = [
  { label: "案例分享", href: "/projects" },
  { label: "服務流程", href: "/service" },
  { label: "聯絡我們", href: "/contact" },
];

export default function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("全部");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    Project.list().then(setProjects).catch(() => setProjects([]));
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const categories = ["全部", "住宅", "商業空間"];

  // 年份降序排序，再依篩選過濾
  const sortedProjects = projects
    .filter(p => !p.is_hidden)
    .sort((a, b) => {
      const yearDiff = parseInt(b.year || 0) - parseInt(a.year || 0);
      if (yearDiff !== 0) return yearDiff;
      return new Date(b.created_date) - new Date(a.created_date);
    })
    .filter(p => {
      if (filter === "全部") return true;
      return p.tags?.includes(filter);
    });

  const handleFilter = (cat) => setFilter(cat);

  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New', sans-serif", background: "#f9f7f4", minHeight: "100vh", color: "#2c2c2c" }}>
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .project-card-animate {
          animation: fadeInScale 0.6s ease-out forwards;
        }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Noto+Serif+TC:wght@300;400&family=Zen+Kaku+Gothic+New:wght@300;400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(249,247,244,0.96)", backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e0d8cc",
        padding: isMobile ? "0 20px" : "0 40px",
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
                  color: link.href === "/projects" ? "#2c2c2c" : "#5a5147",
                  letterSpacing: "0.15em", padding: "4px 0",
                  borderBottom: link.href === "/projects" ? "1px solid #2c2c2c" : "1px solid transparent",
                  transition: "border-color 0.2s",
                }}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* PAGE HEADER */}
      <div style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", letterSpacing: "0.05em", color: "#8a7f72", marginBottom: "20px", fontFamily: "sans-serif", fontWeight: 300 }}>OUR WORKS</p>
        <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "22px" : "clamp(32px, 6vw, 48px)", fontWeight: 300, margin: 0, letterSpacing: isMobile ? "0.02em" : "0.08em" }}>案例分享</h1>
        <div style={{ width: "36px", height: "1px", background: "#c4b9a8", margin: "32px auto" }} />
        <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "14px", color: "#8a7f72", fontWeight: 300, letterSpacing: "0em" }}>每個空間都是一段獨特的生活故事</p>
      </div>

      {/* FILTER */}
      <div style={{ display: "flex", gap: "24px", justifyContent: "center", marginBottom: "60px" }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => handleFilter(cat)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Noto Serif TC', serif", fontSize: "13px", letterSpacing: "0.2em",
              color: filter === cat ? "#2c2c2c" : "#8a7f72",
              borderBottom: filter === cat ? "1px solid #2c2c2c" : "1px solid transparent",
              padding: "6px 4px", transition: "color 0.3s, border-color 0.3s"
            }}>
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div style={{ padding: isMobile ? "0 20px 80px" : "0 40px 120px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: isMobile ? "32px" : "48px",
          gridAutoFlow: "row",
          alignItems: "start",
        }}>
          {sortedProjects.map((p) => (
            <div key={p.id} style={{ width: "100%" }}>
              <ProjectCard project={p} navigate={navigate} />
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <Footer isMobile={isMobile} />
    </div>
  );
}