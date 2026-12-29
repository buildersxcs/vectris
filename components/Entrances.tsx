"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds `.in` to [data-in] elements the first time they are seen. The movement itself lives in CSS. */
export function Entrances() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("[data-in]:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
