"use client";

import { useEffect } from "react";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // On touch/mobile devices, native 120Hz GPU momentum scrolling eliminates TBT and main-thread blocking
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(max-width: 767px)").matches) {
      return;
    }

    let destroyed = false;
    let lenisInstance: unknown = null;
    let tickFn: ((time: number) => void) | null = null;
    let refreshFn: (() => void) | null = null;
    let gsapModule: typeof import("gsap") | null = null;
    let scrollTriggerModule: typeof import("gsap/ScrollTrigger") | null = null;

    const initLenis = async () => {
      if (destroyed || lenisInstance) return;
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("scroll", initLenis);
      window.removeEventListener("keydown", initLenis);

      try {
        const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (destroyed) return;

        gsapModule = { default: gsap } as typeof import("gsap");
        scrollTriggerModule = { ScrollTrigger } as typeof import("gsap/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
          lerp: 0.08,
          smoothWheel: true,
          touchMultiplier: 2,
        });
        lenisInstance = lenis;
        (window as unknown as { __lenis?: unknown }).__lenis = lenis;

        lenis.on("scroll", ScrollTrigger.update);

        tickFn = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tickFn);
        gsap.ticker.lagSmoothing(0);

        refreshFn = () => lenis.resize();
        ScrollTrigger.addEventListener("refresh", refreshFn);
        ScrollTrigger.refresh();
      } catch {}
    };

    window.addEventListener("wheel", initLenis, { once: true, passive: true });
    window.addEventListener("scroll", initLenis, { once: true, passive: true });
    window.addEventListener("keydown", initLenis, { once: true, passive: true });

    return () => {
      destroyed = true;
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("scroll", initLenis);
      window.removeEventListener("keydown", initLenis);
      if (gsapModule?.default?.ticker && tickFn) {
        gsapModule.default.ticker.remove(tickFn);
      }
      if (scrollTriggerModule?.ScrollTrigger && refreshFn) {
        scrollTriggerModule.ScrollTrigger.removeEventListener("refresh", refreshFn);
        scrollTriggerModule.ScrollTrigger.getAll().forEach((t) => t.kill());
      }
      if (lenisInstance && typeof (lenisInstance as { destroy?: () => void }).destroy === "function") {
        (lenisInstance as { destroy: () => void }).destroy();
      }
      delete (window as unknown as { __lenis?: unknown }).__lenis;
    };
  }, []);

  return <div className="relative z-0">{children}</div>;
}
