import LazyImage from "./LazyImage";

export default function ProjectCard({ project, navigate }) {
  const secondImage = project.images && project.images[0];

  return (
    <div onClick={() => navigate(`/project/${project.id}`)} style={{ width: "100%" }}>
      {/* Image container */}
      <div
        style={{
          width: "100%",
          overflow: "hidden",
          marginBottom: "20px",
          position: "relative",
          aspectRatio: "4/3",
          willChange: "transform",
          transform: "translateZ(0)",
        }}
        onMouseEnter={e => {
          const img = e.currentTarget.querySelector(".card-main-img");
          const hover = e.currentTarget.querySelector(".card-hover-img");
          if (img) { img.style.transform = "scale(1.04)"; img.style.opacity = "0.85"; }
          if (hover) hover.style.opacity = "1";
        }}
        onMouseLeave={e => {
          const img = e.currentTarget.querySelector(".card-main-img");
          const hover = e.currentTarget.querySelector(".card-hover-img");
          if (img) { img.style.transform = "scale(1)"; img.style.opacity = "1"; }
          if (hover) hover.style.opacity = "0";
        }}
      >
        {/* Main image */}
        <LazyImage
          src={project.cover_image}
          alt={project.title}
          className="card-main-img"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.5s ease, opacity 0.4s ease",
            willChange: "transform, opacity",
          }}
        />

        {/* Second image overlay (opacity switch, no layout shift) */}
        {secondImage && (
          <LazyImage
            src={secondImage}
            alt={project.title}
            className="card-hover-img"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              opacity: 0,
              transition: "opacity 0.5s ease",
              willChange: "opacity",
              transform: "translateZ(0)",
            }}
          />
        )}
      </div>

      {/* Meta */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
        {(project.tags || []).map(tag => (
          <span key={tag} style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#8a7f72", fontFamily: "sans-serif", border: "1px solid #e0d8cc", padding: "3px 10px" }}>{tag}</span>
        ))}
      </div>
      <h3 style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "22px", fontWeight: 400, margin: "0 0 10px", letterSpacing: "0.02em" }}>
        {project.title.replace(/^\d{4}\s/, '')}
      </h3>
      <p style={{ fontSize: "12px", color: "#b8aea0", margin: 0, fontFamily: "sans-serif", letterSpacing: "0.1em" }}>
        {project.location} · {project.year}
      </p>
    </div>
  );
}