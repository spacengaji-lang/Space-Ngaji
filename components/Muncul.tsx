"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Isi tiap bagian naik dan muncul saat digulir ke layar. Tanpa JavaScript semuanya tetap tampil.
export default function Muncul() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const amati = new IntersectionObserver(
      (daftar) => {
        for (const d of daftar) {
          if (!d.isIntersecting) continue;
          d.target.classList.add("tampil");
          amati.unobserve(d.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".muncul > *, .berurutan > *").forEach((el) => {
      if (el.classList.contains("berurutan")) return; // anak-anaknya yang muncul satu per satu
      if (el.parentElement?.classList.contains("berurutan")) {
        const jeda = `${([...el.parentElement.children].indexOf(el) % 4) * 160}ms`;
        el.style.transitionDelay = `${jeda}, ${jeda}, 0s, 0s, 0s`;
      }
      el.classList.add("tunggu");
      amati.observe(el);
    });
    return () => amati.disconnect();
  }, [path]);
  return null;
}
