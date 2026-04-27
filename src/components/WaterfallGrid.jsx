import ProjectCard from "./ProjectCard";

export default function WaterfallGrid({ projects, navigate, isMobile }) {
  const gap = isMobile ? "16px" : "24px";
  const columnCount = isMobile ? 1 : 3;

  return (
    <div
      style={{
        columnCount: columnCount,
        columnGap: gap,
      }}
    >
      {projects.map((p) => (
        <div
          key={p.id}
          style={{
            breakInside: "avoid",
            marginBottom: gap,
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        >
          <ProjectCard project={p} navigate={navigate} />
        </div>
      ))}
    </div>
  );
}