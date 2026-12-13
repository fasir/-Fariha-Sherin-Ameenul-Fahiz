"use client";

import { useEffect } from "react";

/** Slide-in on scroll, plus the heart trail that follows the pointer. */
export default function Effects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("visible", e.isIntersecting)),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".scroll-animate").forEach((el) => observer.observe(el));

    let last = 0;
    const heart = (e: PointerEvent) => {
      if (e.timeStamp - last < 40) return; // cap the number of live hearts
      last = e.timeStamp;
      const el = document.createElement("div");
      el.className = "heart";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.addEventListener("animationend", () => el.remove());
      document.body.appendChild(el);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.addEventListener("pointerdown", heart, { passive: true });
      document.addEventListener("pointermove", heart, { passive: true });
    }

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", heart);
      document.removeEventListener("pointermove", heart);
    };
  }, []);

  return null;
}
