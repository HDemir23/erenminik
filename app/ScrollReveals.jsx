"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("enter");
          observer.unobserve(entry.target);
        }
      }
    });
    // Keep the content already on screen steady while React starts.
    document.querySelectorAll("[data-reveal]").forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
