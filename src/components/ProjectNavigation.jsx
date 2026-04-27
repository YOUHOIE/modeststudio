import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Project } from "@/api/entities";

export default function ProjectNavigation({ currentProjectId, isMobile }) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  useEffect(() => {
    Project.list().then((allProjects) => {
      const visibleProjects = allProjects.filter(p => !p.is_hidden);
      setProjects(visibleProjects);
      const index = visibleProjects.findIndex(p => p.id === currentProjectId);
      setCurrentIndex(index);
    }).catch(() => setProjects([]));
  }, [currentProjectId]);

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const navItemStyle = {
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const labelStyle = {
    fontSize: isMobile ? "10px" : "11px",
    letterSpacing: isMobile ? "0.25em" : "0.3em",
    color: "#b8aea0",
    fontFamily: "sans-serif",
    fontWeight: 300,
    marginBottom: isMobile ? "12px" : "16px",
  };

  const titleStyle = {
    fontSize: isMobile ? "16px" : "20px",
    fontFamily: "'Noto Serif TC', serif",
    fontWeight: 400,
    letterSpacing: isMobile ? "0.01em" : "0.05em",
    color: "#2c2c2c",
    borderBottom: "1px solid transparent",
    paddingBottom: "4px",
    transition: "border-color 0.3s ease, color 0.3s ease",
  };

  if (isMobile) {
    return (
      <div style={{ width: "100%", padding: isMobile ? "60px 20px" : "80px 40px", background: "#f9f7f4" }}>
        {/* PREVIOUS */}
        {prevProject && (
          <div
            style={{ marginBottom: "40px", cursor: "pointer" }}
            onClick={() => navigate(`/project/${prevProject.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "#2c2c2c";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "transparent";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
          >
            <p style={labelStyle}>PREVIOUS PROJECT</p>
            <p data-title style={titleStyle}>{prevProject.title.replace(/^\d{4}\s/, '')}</p>
          </div>
        )}

        {/* NEXT */}
        {nextProject && (
          <div
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/project/${nextProject.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "#2c2c2c";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "transparent";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
          >
            <p style={labelStyle}>NEXT PROJECT</p>
            <p data-title style={titleStyle}>{nextProject.title.replace(/^\d{4}\s/, '')}</p>
          </div>
        )}
      </div>
    );
  }

  // DESKTOP
  return (
    <div style={{ width: "100%", padding: "80px 40px", background: "#f9f7f4" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
        {/* PREVIOUS - LEFT */}
        {prevProject ? (
          <div
            style={{ ...navItemStyle, textAlign: "left" }}
            onClick={() => navigate(`/project/${prevProject.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "#2c2c2c";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "transparent";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
          >
            <p style={labelStyle}>← PREVIOUS PROJECT</p>
            <p data-title style={titleStyle}>{prevProject.title.replace(/^\d{4}\s/, '')}</p>
          </div>
        ) : (
          <div />
        )}

        {/* NEXT - RIGHT */}
        {nextProject ? (
          <div
            style={{ ...navItemStyle, textAlign: "right" }}
            onClick={() => navigate(`/project/${nextProject.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "#2c2c2c";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector("[data-title]").style.borderBottomColor = "transparent";
              e.currentTarget.querySelector("[data-title]").style.color = "#2c2c2c";
            }}
          >
            <p style={labelStyle}>NEXT PROJECT →</p>
            <p data-title style={titleStyle}>{nextProject.title.replace(/^\d{4}\s/, '')}</p>
          </div>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}