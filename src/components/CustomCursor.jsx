import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const mainRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const trailPos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    // 觸控裝置不啟用
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const main = mainRef.current;
    const trail = trailRef.current;
    if (!main || !trail) return;

    // 初始化位置到畫面外
    pos.current = { x: -100, y: -100 };
    trailPos.current = { x: -100, y: -100 };

    const onMouseMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const onMouseOver = (e) => {
      const t = e.target;
      if (
        t.tagName === "A" ||
        t.tagName === "BUTTON" ||
        t.tagName === "IMG" ||
        t.closest("a") ||
        t.closest("button")
      ) {
        if (!isHovering.current) {
          isHovering.current = true;
          main.style.transform = `translate3d(${pos.current.x - 9}px, ${pos.current.y - 9}px, 0) scale(1.8)`;
          main.style.opacity = "0.75";
          trail.style.opacity = "0.1";
          trail.style.transform = `translate3d(${trailPos.current.x - 12}px, ${trailPos.current.y - 12}px, 0) scale(1.5)`;
        }
      }
    };

    const onMouseOut = (e) => {
      const t = e.target;
      if (
        t.tagName === "A" ||
        t.tagName === "BUTTON" ||
        t.tagName === "IMG" ||
        t.closest("a") ||
        t.closest("button")
      ) {
        isHovering.current = false;
        main.style.opacity = "1";
        trail.style.opacity = "0.18";
      }
    };

    const loop = () => {
      // 拖尾 lerp
      const lerp = 0.14;
      trailPos.current.x += (pos.current.x - trailPos.current.x) * lerp;
      trailPos.current.y += (pos.current.y - trailPos.current.y) * lerp;

      if (!isHovering.current) {
        main.style.transform = `translate3d(${pos.current.x - 5}px, ${pos.current.y - 5}px, 0)`;
        trail.style.transform = `translate3d(${trailPos.current.x - 11}px, ${trailPos.current.y - 11}px, 0)`;
      } else {
        // hover 時只更新位置，不重置 scale
        main.style.transform = `translate3d(${pos.current.x - 9}px, ${pos.current.y - 9}px, 0) scale(1.8)`;
        trail.style.transform = `translate3d(${trailPos.current.x - 12}px, ${trailPos.current.y - 12}px, 0) scale(1.5)`;
      }

      rafId.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });
    rafId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      {/* 主游標 */}
      <div
        ref={mainRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: "#1a1a1a",
          zIndex: 99999,
          pointerEvents: "none",
          willChange: "transform, opacity",
          opacity: 1,
          transition: "opacity 0.2s ease",
        }}
      />
      {/* 拖尾 */}
      <div
        ref={trailRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: "#1a1a1a",
          zIndex: 99998,
          pointerEvents: "none",
          willChange: "transform, opacity",
          opacity: 0.18,
          transition: "opacity 0.2s ease",
        }}
      />
    </>
  );
}