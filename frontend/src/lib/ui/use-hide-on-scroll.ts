"use client";

import { useEffect, useState } from "react";

/** Hides on scroll down, shows on scroll up. Listens to window and inner scroll containers. */
export function useHideOnScroll(threshold = 8) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const last = new WeakMap<EventTarget, number>();
    let raf = 0;

    const onScroll = (e: Event) => {
      const target = e.target;
      const el =
        target === document || target === window
          ? document.scrollingElement
          : (target as Element);
      if (!el || !(el instanceof Element)) return;
      if (el.scrollHeight - el.clientHeight < 40) return;
      const y = el.scrollTop;
      const key = el as EventTarget;
      if (!last.has(key)) last.set(key, 0);
      const delta = y - (last.get(key) as number);
      if (Math.abs(delta) < threshold && y >= 24) return;
      last.set(key, y);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (y < 24) setHidden(false);
        else setHidden(delta > 0);
      });
    };

    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, [threshold]);

  return hidden;
}
