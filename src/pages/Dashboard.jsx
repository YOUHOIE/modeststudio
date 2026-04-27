import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";

const CATEGORY_OPTIONS = [
  { label: "住宅", value: "住宅" },
  { label: "商業空間", value: "商業空間" },
];

// 根據 tags 和 is_hidden 判斷目前選擇的顯示模式
function getDisplayMode(project) {
  if (project.is_hidden) return "hidden";
  const tags = project.tags || [];
  if (tags.includes("住宅") && tags.includes("商業空間")) return "all";
  if (tags.includes("住宅")) return "住宅";
  if (tags.includes("商業空間")) return "商業空間";
  return "all"; // 預設全部
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setUserLoading(false));
    base44.entities.Project.list("-created_date", 100)
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  // 更新顯示模式
  const handleModeChange = async (project, mode) => {
    setSaving(prev => ({ ...prev, [project.id]: true }));

    let newTags = (project.tags || []).filter(t => t !== "住宅" && t !== "商業空間");
    let is_hidden = false;

    if (mode === "hidden") {
      is_hidden = true;
    } else if (mode === "住宅") {
      newTags = [...newTags, "住宅"];
    } else if (mode === "商業空間") {
      newTags = [...newTags, "商業空間"];
    } else if (mode === "all") {
      newTags = [...newTags, "住宅", "商業空間"];
    }

    await base44.entities.Project.update(project.id, { tags: newTags, is_hidden });

    setProjects(prev => prev.map(p =>
      p.id === project.id ? { ...p, tags: newTags, is_hidden } : p
    ));
    setSaving(prev => ({ ...prev, [project.id]: false }));
  };

  if (userLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "sans-serif", color: "#b8aea0" }}>
        載入中...
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "sans-serif", color: "#8a7f72" }}>
        此頁面僅限管理員使用
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New', sans-serif", background: "#f9f7f4", minHeight: "100vh", color: "#2c2c2c" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@300;400&family=Zen+Kaku+Gothic+New:wght@300;400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(249,247,244,0.96)", backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e0d8cc",
        padding: "0 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px"
      }}>
        <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "2px" }}>
          <span style={{ fontSize: "18px", fontWeight: 400, letterSpacing: "0.12em" }}>謙設計制作</span>
          <span style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#8a7f72", fontFamily: "sans-serif" }}>ADMIN DASHBOARD</span>
        </div>
        <button onClick={() => navigate("/projects")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Noto Serif TC', serif", fontSize: "13px", color: "#8a7f72", letterSpacing: "0.1em" }}>
          ← 回到前台
        </button>
      </nav>

      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "48px 32px 80px" }}>
        <h1 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "24px", fontWeight: 300, margin: "0 0 8px", letterSpacing: "0.08em" }}>案例顯示管理</h1>
        <p style={{ fontSize: "12px", color: "#8a7f72", fontFamily: "sans-serif", margin: "0 0 40px", letterSpacing: "0.05em" }}>設定每個案例在「案例分享」頁面的顯示分類</p>

        {loading ? (
          <p style={{ color: "#b8aea0", fontFamily: "sans-serif", fontSize: "13px" }}>載入中...</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {/* Header */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 120px 120px 120px 120px",
              gap: "0",
              padding: "10px 20px",
              background: "#f0ece6",
              borderBottom: "1px solid #e0d8cc",
            }}>
              <span style={{ fontSize: "9px", letterSpacing: "0.4em", color: "#b8aea0", fontFamily: "sans-serif" }}>案例名稱</span>
              {["全部", "住宅", "商業空間", "不顯示"].map(h => (
                <span key={h} style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#b8aea0", fontFamily: "sans-serif", textAlign: "center" }}>{h}</span>
              ))}
            </div>

            {projects.map((project, i) => {
              const mode = getDisplayMode(project);
              const isSaving = saving[project.id];
              return (
                <div key={project.id} style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 120px 120px 120px 120px",
                  gap: "0",
                  padding: "16px 20px",
                  background: i % 2 === 0 ? "#ffffff" : "#faf8f5",
                  borderBottom: "1px solid #f0ece6",
                  alignItems: "center",
                  opacity: isSaving ? 0.5 : 1,
                  transition: "opacity 0.2s",
                }}>
                  {/* 案例名稱 */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {project.cover_image && (
                      <img src={project.cover_image} alt={project.title}
                        style={{ width: "40px", height: "30px", objectFit: "cover", flexShrink: 0 }} />
                    )}
                    <span style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "14px", fontWeight: 300 }}>
                      {project.title}
                    </span>
                  </div>

                  {/* Radio buttons */}
                  {["all", "住宅", "商業空間", "hidden"].map(opt => (
                    <div key={opt} style={{ display: "flex", justifyContent: "center" }}>
                      <input
                        type="radio"
                        name={`project-${project.id}`}
                        checked={mode === opt}
                        onChange={() => handleModeChange(project, opt)}
                        disabled={isSaving}
                        style={{ width: "16px", height: "16px", cursor: "pointer", accentColor: "#2c2c2c" }}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}