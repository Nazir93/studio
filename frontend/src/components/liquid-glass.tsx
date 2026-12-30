"use client";

import { useEffect, useState } from "react";

/**
 * SVG lens for `backdrop-filter: url(#lg-refract)`.
 * Only Chromium applies url() in backdrop-filter; Safari/Firefox keep the CSS fallback.
 */
export function LiquidGlassFilter() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
      <filter
        id="lg-refract"
        x="-10%"
        y="-10%"
        width="120%"
        height="120%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.006 0.018"
          numOctaves="2"
          seed="11"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="3" result="lens" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="lens"
          scale="70"
          xChannelSelector="R"
          yChannelSelector="G"
          result="bent"
        />
        <feColorMatrix in="bent" type="saturate" values="1.9" />
      </filter>
    </svg>
  );
}

/** True on engines that render SVG filters inside backdrop-filter (Chrome, Edge, Android). */
export function useLiquidRefraction() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent;
    const chromium = /Chrome\/|CriOS|Edg\//.test(ua) && !/iPhone|iPad|iPod/.test(ua);
    setOk(chromium);
  }, []);
  return ok;
}
