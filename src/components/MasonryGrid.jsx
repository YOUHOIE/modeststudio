import ProjectCard from "./ProjectCard";

export default function MasonryGrid({ projects, navigate }) {
  const gap = "28px";
  const itemsPerCycle = 8; // Insert featured image every 8 items

  // Build grid items with featured images inserted
  const gridItems = [];

  for (let i = 0; i < projects.length; i++) {
    // Every 8 items, insert featured image (at positions 7, 15, 23, etc.)
    if (i > 0 && i % itemsPerCycle === itemsPerCycle - 1) {
      gridItems.push({
        type: "featured",
        project: projects[i],
        side: Math.floor(i / itemsPerCycle) % 2 === 0 ? "left" : "right",
      });
    } else {
      gridItems.push({
        type: "normal",
        project: projects[i],
      });
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: gap,
        alignItems: "start",
      }}
    >
      {gridItems.map((item, idx) => {
        if (item.type === "featured") {
          return (
            <div
              key={item.project.id}
              style={{
                gridColumn: "span 2",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/project/${item.project.id}`)}
            >
              <div style={{ overflow: "hidden", marginBottom: "20px", position: "relative", aspectRatio: "3/2" }}>
                <img
                  src={item.project.cover_image}
                  alt={item.project.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                />
                <div style={{
                  position: "absolute", inset: 0, background: "rgba(44,44,44,0)",
                  transition: "background 0.3s", display: "flex", alignItems: "flex-end", padding: "24px"
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(44,44,44,0.2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(44,44,44,0)"; }}
                />
              </div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
                {(item.project.tags || []).map(tag => (
                  <span key={tag} style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#8a7f72", fontFamily: "sans-serif", border: "1px solid #e0d8cc", padding: "3px 10px" }}>{tag}</span>
                ))}
              </div>
              <h3 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "24px", fontWeight: 400, margin: "0 0 10px", letterSpacing: "0.02em" }}>{item.project.title.replace(/^\d{4}\s/, '')}</h3>
              <p style={{ fontSize: "12px", color: "#b8aea0", margin: 0, fontFamily: "sans-serif", letterSpacing: "0.1em" }}>{item.project.location} · {item.project.year}</p>
            </div>
          );
        }

        return (
          <div key={item.project.id}>
            <ProjectCard project={item.project} navigate={navigate} />
          </div>
        );
      })}
    </div>
  );
}