import LazyImage from "./LazyImage";
import { useState, useEffect } from "react";

// 根据实际加载的图片尺寸判断方向
function detectImageOrientation(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      // 宽 > 高 = 横向，否则 = 竖向
      const isLandscape = img.width > img.height;
      resolve(isLandscape);
    };
    img.onerror = () => {
      // 加载失败时默认为竖向
      resolve(false);
    };
    img.src = src;
  });
}

export default function ProjectCollage({ images, isMobile }) {
  const [orientations, setOrientations] = useState({});
  const [loading, setLoading] = useState(true);

  // 分析所有图片方向
  useEffect(() => {
    Promise.all(
      images.map((src, idx) =>
        detectImageOrientation(src).then((isLandscape) => ({
          idx,
          src,
          isLandscape,
        }))
      )
    ).then((results) => {
      const orientMap = {};
      results.forEach(({ idx, src, isLandscape }) => {
        orientMap[src] = isLandscape;
      });
      setOrientations(orientMap);
      setLoading(false);
    });
  }, [images]);

  if (!images || images.length === 0 || loading) return null;

  const gap = isMobile ? "12px" : "28px";

  // 根据方向排列图片成行
  const arrangeImages = (images) => {
    const rows = [];
    let portraitBuffer = [];

    const flushPortraits = () => {
      if (portraitBuffer.length === 0) return;

      // 直向图片成对显示，奇数时最后一张转为满版（横向处理）
      for (let i = 0; i < portraitBuffer.length; i += 2) {
        if (i + 1 < portraitBuffer.length) {
          // 有配对的直向图片
          rows.push({
            type: "portrait-pair",
            images: [portraitBuffer[i], portraitBuffer[i + 1]],
          });
        } else {
          // 奇数最后一张，转为满版处理
          rows.push({
            type: "landscape",
            images: [portraitBuffer[i]],
          });
        }
      }
      portraitBuffer = [];
    };

    images.forEach((src) => {
      const isLandscape = orientations[src];

      if (isLandscape) {
        // 遇到横向图，先清空直向缓冲
        flushPortraits();
        // 横向图独占一行，宽度100%
        rows.push({
          type: "landscape",
          images: [src],
        });
      } else {
        // 累积直向图片
        portraitBuffer.push(src);
      }
    });

    // 处理剩余的直向图片
    flushPortraits();

    return rows;
  };

  const rows = arrangeImages(images);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {rows.map((row, i) => {
        if (row.type === "landscape") {
          return (
            <div key={i} style={{ overflow: "hidden", width: "100%" }}>
              <LazyImage
                src={row.images[0]}
                alt=""
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          );
        }

        if (row.type === "portrait-pair") {
          return (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: gap,
                width: "100%",
              }}
            >
              {row.images.map((img, j) => (
                <div key={j} style={{ overflow: "hidden" }}>
                  <LazyImage
                    src={img}
                    alt=""
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}