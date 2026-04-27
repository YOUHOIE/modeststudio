import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Project } from "@/api/entities";
import MobileNav from "@/components/MobileNav";
import ProjectCollage from "@/components/ProjectCollage";
import ProjectNavigation from "@/components/ProjectNavigation";
import Footer from "@/components/Footer";
import LazyImage from "@/components/LazyImage";
import ImageViewer from "@/components/ImageViewer";

const NAV_LINKS = [
  { label: "案例分享", href: "/projects" },
  { label: "服務流程", href: "/service" },
  { label: "聯絡我們", href: "/contact" },
];

export default function ProjectDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  useEffect(() => {
    if (id) Project.get(id).then(setProject).catch(() => setProject(null));
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [id]);

  if (!project) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f9f7f4", fontFamily: "sans-serif", color: "#8a7f72", letterSpacing: "0.3em", fontSize: "12px" }}>
      LOADING...
    </div>
  );

  const allImages = [project.cover_image, ...(project.images || [])].filter(Boolean);

  const openViewer = (index) => {
    setViewerIndex(index);
    setViewerOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeViewer = () => {
    setViewerOpen(false);
    document.body.style.overflow = "";
  };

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
                  color: "#5a5147", letterSpacing: "0.15em", padding: "4px 0",
                  borderBottom: "1px solid transparent", transition: "border-color 0.2s"
                }}
                onMouseEnter={e => e.target.style.borderBottomColor = "#8a7f72"}
                onMouseLeave={e => e.target.style.borderBottomColor = "transparent"}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* BACK */}
      <div style={{ paddingTop: isMobile ? "80px" : "100px", padding: isMobile ? "80px 20px 0" : "100px 40px 0" }}>
        <button onClick={() => navigate("/projects")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "sans-serif", fontSize: "11px", letterSpacing: "0.3em",
            color: "#8a7f72", display: "flex", alignItems: "center", gap: "12px", padding: 0
          }}>
          <span style={{ fontSize: "16px" }}>←</span> 返回案例列表
        </button>
      </div>

      {/* TITLE */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: isMobile ? "40px 20px 0" : "60px 40px 0" }}>
        <p style={{ fontSize: "13px", letterSpacing: "0.05em", color: "#8a7f72", marginBottom: "16px", fontFamily: "sans-serif", fontWeight: 300 }}>{project.style}</p>
        <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: isMobile ? "22px" : "clamp(32px, 6vw, 48px)", fontWeight: 300, margin: 0, letterSpacing: isMobile ? "0.02em" : "0.08em" }}>{project.title.replace(/^\d{4}\s/, '')}</h1>
      </div>

      {isMobile ? (
        /* MOBILE LAYOUT */
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px 100px" }}>
          {/* Images */}
          <div style={{ marginBottom: "80px", position: "relative" }} onClick={(e) => {
            const target = e.target;
            if (target.tagName === "IMG" && target.parentElement?.style.overflow === "hidden") {
              const index = Array.from(target.closest("[style*='display: flex']")?.querySelectorAll("img") || []).indexOf(target);
              if (index !== -1) openViewer(index);
            }
          }}>
            <ProjectCollage images={allImages} isMobile={true} />
            <div style={{ position: "absolute", top: "20px", right: "20px", zIndex: 10, background: "rgba(0,0,0,0.4)", color: "#ffffff", width: "40px", height: "40px", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", cursor: "pointer" }}>
              🔍
            </div>
          </div>

          {/* Info */}
          <div>
            <p style={{ fontSize: "13px", letterSpacing: "0.05em", color: "#8a7f72", marginBottom: "32px", fontFamily: "sans-serif", fontWeight: 300 }}>PROJECT INFO</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", marginBottom: "48px" }}>
              {[
                ["風格", project.style],
                ["坪數", project.area],
                ["地點", project.location],
                ["完工年份", project.year],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", padding: "18px 0", borderBottom: "1px solid #e0d8cc" }}>
                  <span style={{ width: "100px", fontSize: "11px", letterSpacing: "0.2em", color: "#8a7f72", fontFamily: "sans-serif", flexShrink: 0 }}>{label}</span>
                  <span style={{ fontSize: "14px", fontWeight: 300, letterSpacing: "0.1em" }}>{value}</span>
                </div>
              ))}
            </div>

            {project.tags && project.tags.length > 0 && (
              <div style={{ marginBottom: "48px" }}>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#8a7f72", fontFamily: "sans-serif", border: "1px solid #e0d8cc", padding: "5px 14px" }}>{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* DESKTOP LAYOUT - LEFT IMAGES, RIGHT FIXED INFO */
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "60px 40px 120px", display: "grid", gridTemplateColumns: "2.5fr 1.5fr 1fr", alignItems: "start" }}>
          {/* LEFT: Images */}
          <div style={{ marginTop: "20px", position: "relative" }} onClick={(e) => {
            const target = e.target;
            if (target.tagName === "IMG" && target.parentElement?.style.overflow === "hidden") {
              const allImgDivs = document.querySelectorAll("div[style*='overflow: hidden']");
              let index = 0;
              for (let i = 0; i < allImgDivs.length; i++) {
                if (allImgDivs[i].querySelector("img") === target) {
                  index = i;
                  break;
                }
              }
              openViewer(index);
            }
          }}>
            <ProjectCollage images={allImages} isMobile={false} />
          </div>

          {/* CENTER: Empty space */}
          <div />

          {/* RIGHT: Fixed Info Panel */}
          <div style={{ position: "sticky", top: "120px", height: "fit-content" }}>
            <div style={{ background: "transparent", paddingRight: "20px" }}>
              <p style={{ fontSize: "13px", letterSpacing: "0.05em", color: "#8a7f72", marginBottom: "32px", fontFamily: "sans-serif", fontWeight: 300 }}>PROJECT INFO</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0", marginBottom: "48px" }}>
                {[
                  ["風格", project.style],
                  ["坪數", project.area],
                  ["地點", project.location],
                  ["完工年份", project.year],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", padding: "14px 0", borderBottom: "1px solid #e0d8cc" }}>
                    <span style={{ width: "80px", fontSize: "10px", letterSpacing: "0.2em", color: "#8a7f72", fontFamily: "sans-serif", flexShrink: 0 }}>{label}</span>
                    <span style={{ fontSize: "13px", fontWeight: 300, letterSpacing: "0.05em" }}>{value}</span>
                  </div>
                ))}
              </div>

              {project.tags && project.tags.length > 0 && (
                <div style={{ marginBottom: "48px" }}>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{ fontSize: "9px", letterSpacing: "0.15em", color: "#8a7f72", fontFamily: "sans-serif", border: "1px solid #e0d8cc", padding: "4px 10px" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              )}


            </div>
          </div>
        </div>
      )}

      {/* PROJECT NAVIGATION */}
      <ProjectNavigation currentProjectId={id} isMobile={isMobile} />

      {/* FOOTER */}
      <Footer isMobile={isMobile} />

      {/* IMAGE VIEWER */}
      {viewerOpen && <ImageViewer images={allImages} initialIndex={viewerIndex} onClose={closeViewer} />}
    </div>
  );
}