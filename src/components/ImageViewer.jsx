import { useState, useEffect } from "react";

// 获取原始图片，不压缩
function getHighQualityImageUrl(url) {
  if (!url) return url;
  // 只移除查询参数，返回原始URL
  return url.split('?')[0];
}

export default function ImageViewer({ images, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [touchStart, setTouchStart] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setCurrentIndex(prev => (prev + 1) % images.length);
    };
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [images.length, onClose]);

  const goToPrev = () => setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  const goToNext = () => setCurrentIndex(prev => (prev + 1) % images.length);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
  };

  const closeButtonSize = isMobile ? "32px" : "auto";
  const closeButtonFontSize = isMobile ? "10px" : "12px";
  const closeButtonPadding = isMobile ? "4px 8px" : "6px 10px";
  const navButtonSize = isMobile ? "36px" : "44px";
  const navButtonFontSize = isMobile ? "16px" : "18px";
  const thumbnailSize = isMobile ? "48px" : "56px";
  const thumbnailGap = isMobile ? "10px" : "14px";
  const counterFontSize = isMobile ? "10px" : "11px";
  const bottomPadding = isMobile ? "24px 20px" : "40px 32px";

  return (
    <div 
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.98)", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)"
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: isMobile ? "16px" : "24px", right: isMobile ? "16px" : "24px", zIndex: 10,
          background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer",
          color: "#d4ccc0", fontSize: closeButtonFontSize, padding: closeButtonPadding, width: closeButtonSize, height: closeButtonSize,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s", fontFamily: "sans-serif",
          borderRadius: "4px", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", letterSpacing: "0.1em"
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.4)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)"; }}
      >
        {isMobile ? "✕" : "ESC"}
      </button>

      {/* Main image */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%", maxWidth: "90vw", maxHeight: isMobile ? "70vh" : "85vh", position: "relative" }}>
        <img
          src={getHighQualityImageUrl(images[currentIndex])}
          alt={`Image ${currentIndex + 1}`}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />

        {/* Prev button */}
        {images.length > 1 && !isMobile && (
          <button
            onClick={goToPrev}
            style={{
              position: "absolute", left: "32px", top: "50%", transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
              color: "#f0ebe2", cursor: "pointer", width: navButtonSize, height: navButtonSize,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: navButtonFontSize, transition: "all 0.2s", borderRadius: "3px"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
          >
            ←
          </button>
        )}

        {/* Next button */}
        {images.length > 1 && !isMobile && (
          <button
            onClick={goToNext}
            style={{
              position: "absolute", right: "32px", top: "50%", transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
              color: "#f0ebe2", cursor: "pointer", width: navButtonSize, height: navButtonSize,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: navButtonFontSize, transition: "all 0.2s", borderRadius: "3px"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
          >
            →
          </button>
        )}
      </div>

      {/* Counter and thumbnail strip */}
      {images.length > 1 && (
        <div style={{ width: "100%", padding: bottomPadding, display: "flex", flexDirection: "column", alignItems: "center", gap: isMobile ? "16px" : "24px" }}>
          <p style={{ color: "#a89c8a", fontSize: counterFontSize, letterSpacing: "0.25em", fontFamily: "sans-serif", margin: 0 }}>
            {currentIndex + 1} / {images.length}
          </p>

          {/* Thumbnails */}
          <div style={{ display: "flex", gap: thumbnailGap, justifyContent: "center", flexWrap: "nowrap", maxWidth: "90vw", overflowX: "auto" }}>
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                style={{
                  width: thumbnailSize, height: thumbnailSize, border: "1px solid rgba(255,255,255,0.2)",
                  padding: "0", cursor: "pointer", background: "none",
                  opacity: i === currentIndex ? 1 : 0.5, transition: "all 0.2s",
                  overflow: "hidden", flexShrink: 0
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = i === currentIndex ? "1" : 0.5; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
              >
                <img src={getHighQualityImageUrl(img)} alt={`Thumb ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}