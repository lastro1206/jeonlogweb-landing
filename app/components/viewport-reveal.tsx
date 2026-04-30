"use client";

import { useEffect } from "react";

export function ViewportReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".animate-fade-up, .animate-soft-reveal"
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return null;
}
