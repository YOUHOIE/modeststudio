import { useState, useEffect, useRef } from "react";

// 获取原始图片，不压缩
function getHighQualityImageUrl(url) {
  if (!url) return url;
  // 只移除查询参数，返回原始URL
  return url.split('?')[0];
}

export default function LazyImage({ src, alt, className, onLoad, style }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const imgRef = useRef(null);

  // 獲取高清版本的URL
  const highQualitySrc = getHighQualityImageUrl(src);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !imageSrc) {
          setImageSrc(highQualitySrc);
          observer.unobserve(entries[0].target);
        }
      },
      { rootMargin: "100px" }
    );

    if (imgRef.current) observer.observe(imgRef.current);

    return () => {
      if (imgRef.current) observer.unobserve(imgRef.current);
    };
  }, [highQualitySrc, imageSrc]);

  const handleLoad = () => {
    setIsLoaded(true);
    if (onLoad) onLoad();
  };

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      className={className}
      style={{
        opacity: isLoaded ? 1 : 0.85,
        transition: "opacity 0.4s ease-in-out",
        ...style
      }}
      onLoad={handleLoad}
      loading="lazy"
      decoding="async"
    />
  );
}