"use client";
import { useEffect } from "react";

// One place for page motion:
// - [data-reveal] elements fade/slide in when they scroll into view (stagger with style --d)
// - the journey line fills as you scroll through it (sets --p on .journey)
// - any [data-open-ai] link opens the floating AI Sarvesh chat
export default function Motion() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(e => e.classList.add("in"));
    } else {
      io = new IntersectionObserver(entries => {
        for (const en of entries) if (en.isIntersecting) { en.target.classList.add("in"); io?.unobserve(en.target); }
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      els.forEach(e => io!.observe(e));
    }

    const journey = document.querySelector<HTMLElement>(".journey .rail");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!journey) return;
        const r = journey.getBoundingClientRect();
        const mid = window.innerHeight * 0.6;
        const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        journey.style.setProperty("--p", p.toFixed(3));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 3D tilt: [data-tilt] cards lean toward the mouse, with a moving shine (desktop pointers only)
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
    const tilts = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]")) : [];
    const tiltMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const max = el.classList.contains("avatar-card") ? 3 : 5;
      el.style.transition = "transform .12s ease-out";
      el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateZ(0)`;
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      el.classList.add("tilting");
    };
    const tiltLeave = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      el.classList.remove("tilting");
    };
    tilts.forEach(el => { el.addEventListener("pointermove", tiltMove); el.addEventListener("pointerleave", tiltLeave); });

    // Hero parallax: floating icons drift against the mouse
    const zone = document.querySelector<HTMLElement>(".hero");
    const parallax = (e: PointerEvent) => {
      if (!zone) return;
      const r = zone.getBoundingClientRect();
      zone.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      zone.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    if (fine && zone) zone.addEventListener("pointermove", parallax);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("[data-open-ai]");
      if (!a) return;
      e.preventDefault();
      window.dispatchEvent(new Event("sarvesh:open-ai"));
    };
    document.addEventListener("click", onClick);

    return () => {
      io?.disconnect();
      tilts.forEach(el => { el.removeEventListener("pointermove", tiltMove); el.removeEventListener("pointerleave", tiltLeave); });
      zone?.removeEventListener("pointermove", parallax);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
