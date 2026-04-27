import { useState, useEffect, useRef, useCallback } from "react";

function getHighQualityImageUrl(url) {
  if (!url) return url;
  // 只移除查询参数，返回原始URL
  return url.split('?')[0];
}

const SLIDES = [
  { url: "https://lh3.googleusercontent.com/pw/AP1GczNjupVHJRBXucsuFPJtNL6blxxyhW4sGJV1SJXF8i1TXLULWjZth3KrXPWNRPazmEzzpn8HLoWk5TzmltO30ysZo1X5ygfA4JbShPO2HEZcuAZIByX3i9cvwgw4mBHwOYALmDpG42WF-xrwVl9wNREf=w1781-h1187-s-no-gm?authuser=0" },
  { url: "https://lh3.googleusercontent.com/pw/AP1GczNReAGLfFgwXiptLQTNDUHxVclCphBIoT8eA7ZHBbc0qtGaP5sE_ArJYCpGTZIdLPjWSYgxDQ2of9B58gyZ4E3oQQrbrXdk7XJxwZTZfcqlWGSBy__cUJ4-WhfEflj54D0HOwBq4NjSoJs-TM0D58KW=w1781-h1187-s-no-gm?authuser=0" },
  { url: "https://lh3.googleusercontent.com/pw/AP1GczMpE4g6Ls1PjFkJ5RUa2UqPP5-O7SNPj9Op-f5TVxUdkStDj7-s5L5fqpHY8DNpaHfvnMNs1P1V5KPBEYZgalWiVEg-TlI4x_ADNJhEAJV9JkXz_W-fLJaGquz58KWLeR5jmiRncPLARGTNtE1sgMHh=w1583-h1187-s-no-gm?authuser=0" },
  { url: "https://lh3.googleusercontent.com/pw/AP1GczMfIlbL8mUwrN-YiwA4d3v3oTvfXQQ7WvPhKh5XuSSDYJKh-S1MVZbxlrF7hA9zPSfb-9t1-D2Cc_sEDPfyylsxjegvaENCxMTvusPDiisGlOqX38-qPF19mL_oAvvAbD426esPsFOPvqQNoWEWlS68=w1781-h1187-s-no-gm?authuser=0" },
  { url: "https://lh3.googleusercontent.com/pw/AP1GczPA4fJsrIBvM6CzUwgqiBjWz63p70hG3Cyk0C6uMPlMYZz241dmg4ypcRcFzf_Q5ixopYDKxQKYGWHdcZqymZh0kISLGPVw9nlZmWQxNLKVNelyH8Sdf2Ll9FbhwEooI74uARQku3eGpSBZzdjKB9GQ=w1583-h1187-s-no-gm?authuser=0" },
  { url: "https://lh3.googleusercontent.com/pw/AP1GczMaroA143qbFXMDxmaDQ1emiceJtrxQ6JoME2N_h8P9K9_zwJfmSNE84grUT5dT-OhKTt6cVvnaNbhqyw2lewgCqL7ZOl3A-ckMG-wLZQfRpZw-rncRNNJ1MOPQ6gyqP25kw0rwlCW7nh5FnnAQOvK8=w1583-h1187-s-no-gm?authuser=0" },
];

const SCROLL_PER_SLIDE = 100;
const TOTAL_VH = SLIDES.length * SCROLL_PER_SLIDE;

const TEXT_COLOR = "rgba(255, 255, 255, 0.95)";
const TEXT_SHADOW = "none";

// 取樣 canvas 上特定區域的平均亮度 (0–255)
function sampleBrightness(ctx, x, y, w, h) {
  try {
    const data = ctx.getImageData(x, y, w, h).data;
    let total = 0;
    for (let i = 0; i < data.length; i += 4) {
      total += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }
    return total / (data.length / 4);
  } catch {
    return 128;
  }
}



// 預先用 canvas 分析每張圖各區域的亮度
function analyzeImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const W = 120, H = 80;
      const canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, W, H);

      const left      = sampleBrightness(ctx, 0,           Math.round(H*0.44), Math.round(W*0.20), Math.round(H*0.12));
      // 導航三個鏈接各自取樣
      const nav1      = sampleBrightness(ctx, Math.round(W*0.25), Math.round(H*0.44), Math.round(W*0.12), Math.round(H*0.12));
      const nav2      = sampleBrightness(ctx, Math.round(W*0.40), Math.round(H*0.44), Math.round(W*0.12), Math.round(H*0.12));
      const nav3      = sampleBrightness(ctx, Math.round(W*0.55), Math.round(H*0.44), Math.round(W*0.12), Math.round(H*0.12));
      const centerTag = sampleBrightness(ctx, Math.round(W*0.65), Math.round(H*0.44), Math.round(W*0.30), Math.round(H*0.12));
      const scroll    = sampleBrightness(ctx, Math.round(W*0.40), Math.round(H*0.82), Math.round(W*0.20), Math.round(H*0.18));
      const dots      = sampleBrightness(ctx, 0,           Math.round(H*0.78), Math.round(W*0.10), Math.round(H*0.22));

      resolve({ left, nav: [nav1, nav2, nav3], centerTag, scroll, dots });
    };
    img.onerror = () => resolve({ left: 40, nav: [40, 40, 40], centerTag: 40, scroll: 40, dots: 40 });
    img.src = url;
  });
}

export default function HeroCarousel({ navigate, isMobile }) {
  const [current, setCurrent] = useState(0);
  const [zones, setZones] = useState(
    SLIDES.map(() => ({ left: 40, nav: [40, 40, 40], centerTag: 40, scroll: 40, dots: 40 }))
  );
  const wrapperRef = useRef(null);
  const rafRef = useRef(null);
  const resettingRef = useRef(false);

  // 分析所有圖片
  useEffect(() => {
    SLIDES.forEach((slide, i) => {
      analyzeImage(slide.url).then((result) => {
        setZones(prev => {
          const next = [...prev];
          next[i] = result;
          return next;
        });
      });
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (resettingRef.current) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;
        const rect = wrapper.getBoundingClientRect();
        const scrolled = -rect.top;
        if (scrolled < 0) { setCurrent(0); return; }

        const sectionPx = (SCROLL_PER_SLIDE / 100) * window.innerHeight;
        const totalPx = sectionPx * SLIDES.length;

        if (scrolled >= totalPx) {
          resettingRef.current = true;
          const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: wrapperTop, behavior: "instant" });
          setCurrent(0);
          setTimeout(() => { resettingRef.current = false; }, 50);
          return;
        }

        const idx = Math.min(Math.floor(scrolled / sectionPx), SLIDES.length - 1);
        setCurrent(idx);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const z = zones[current];

  const trans = "color 0.6s ease, text-shadow 0.6s ease";

  return (
    <div ref={wrapperRef} style={{ height: `${TOTAL_VH}vh`, position: "relative" }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {/* Sticky viewport */}
      <div style={{
        position: "sticky", top: 0, height: "100vh", width: "100%",
        overflow: "hidden", background: "#16140f",
        perspective: "1000px",
      }}>

        {/* Background image layers with parallax effect */}
        {SLIDES.map((slide, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0,
            opacity: i === current ? 1 : 0,
            transform: i === current ? "scale(1) translateZ(0)" : "scale(1.05) translateZ(0)",
            transition: "opacity 1s cubic-bezier(0.25,0.46,0.45,0.94), transform 1s cubic-bezier(0.25,0.46,0.45,0.94)",
            zIndex: i === current ? 2 : 1,
            willChange: "opacity, transform",
            backfaceVisibility: "hidden",
          }}>
            <img src={getHighQualityImageUrl(slide.url)} alt="" loading="eager" decoding="async" style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center", display: "block",
              filter: "brightness(0.75)",
            }} />
          </div>
        ))}

        {/* Vignette */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 3,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(22,20,15,0.25) 100%)",
          pointerEvents: "none",
        }} />




        {/* Bottom-left: brand + nav with fade-in */}
        <div style={{
          position: "absolute", bottom: isMobile ? "80px" : "80px", left: isMobile ? "20px" : "48px",
          zIndex: 10, display: "flex", flexDirection: "column", gap: isMobile ? "20px" : "28px", pointerEvents: "auto",
          animation: "fadeInUp 0.8s ease-out 0.2s both",
        }}>
          {/* Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{
              fontFamily: "'Noto Serif TC', serif",
              fontSize: isMobile ? "13px" : "15px", fontWeight: 400,
              letterSpacing: "0.12em", color: TEXT_COLOR,
              textShadow: TEXT_SHADOW,
              transition: trans, whiteSpace: "nowrap",
            }}>謙設計制作</span>
            {!isMobile && (
              <span style={{
                fontSize: "8px", letterSpacing: "0.4em",
                color: TEXT_COLOR, fontFamily: "sans-serif", fontWeight: 300,
                textShadow: TEXT_SHADOW,
                transition: trans,
              }}>MODEST INTERIOR DESIGN</span>
            )}
          </div>

          {/* Mobile nav: below brand */}
          {isMobile && (
            <div style={{ display: "flex", gap: "16px" }}>
              {[
                { label: "案例", href: "/projects" },
                { label: "聯絡", href: "/contact" },
              ].map(link => (
                <button key={link.href} onClick={() => navigate(link.href)} style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Noto Serif TC', serif",
                  fontSize: "10px", fontWeight: 300, letterSpacing: "0.15em",
                  color: TEXT_COLOR, textShadow: TEXT_SHADOW,
                  transition: trans, padding: 0,
                }}>{link.label}</button>
              ))}
            </div>
          )}

          {/* Desktop: nav */}
          {!isMobile && (
            <div style={{ display: "flex", gap: "32px" }}>
              {[
                { label: "案例分享", href: "/projects" },
                { label: "服務流程", href: "/service" },
                { label: "聯絡我們", href: "/contact" },
              ].map(link => (
                <button key={link.href} onClick={() => navigate(link.href)} style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Noto Serif TC', serif",
                  fontSize: "11px", fontWeight: 300, letterSpacing: "0.2em",
                  color: TEXT_COLOR, textShadow: TEXT_SHADOW,
                  transition: trans, padding: 0,
                }}>{link.label}</button>
              ))}
            </div>
          )}

        </div>

        {/* Tagline: top-right with fade-in */}
        <div style={{
          position: "absolute", top: isMobile ? "20px" : "24px", right: isMobile ? "20px" : "48px",
          zIndex: 10, pointerEvents: "none",
          animation: "fadeInDown 0.8s ease-out 0.3s both",
        }}>
          <p style={{
            fontSize: isMobile ? "9px" : "11px",
            letterSpacing: isMobile ? "0.2em" : "0.35em",
            color: TEXT_COLOR, fontFamily: "sans-serif", fontWeight: 300,
            textShadow: TEXT_SHADOW,
            margin: 0, transition: trans, whiteSpace: isMobile ? "normal" : "nowrap",
            maxWidth: isMobile ? "180px" : "none",
            textAlign: isMobile ? "right" : "left",
          }}>留白的藝術，靜謐的生活</p>
        </div>




      </div>
    </div>
  );
}