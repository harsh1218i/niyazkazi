"use client";

import { useEffect } from "react";

// Fades `.reveal` elements in as they enter the viewport. Content stays fully
// visible without JavaScript, and CSS disables the motion for users who prefer
// reduced motion.
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window) || items.length === 0) return;

    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
