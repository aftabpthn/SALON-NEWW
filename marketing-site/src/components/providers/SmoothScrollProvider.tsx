"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    // On touch/mobile devices, native 120Hz GPU momentum scrolling eliminates TBT and main-thread blocking
    if (typeof window !== "undefined" && (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768)) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      touchMultiplier: 2,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();

    let lastHeight = document.documentElement.scrollHeight;
    let resizeFrame = 0;
    const syncHeight = () => {
      const height = document.documentElement.scrollHeight;
      if (height === lastHeight) return;
      lastHeight = height;
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };
    const heightObserver = new ResizeObserver(syncHeight);
    heightObserver.observe(document.body);
    window.addEventListener("load", syncHeight);
    const heightTimers = [window.setTimeout(syncHeight, 600), window.setTimeout(syncHeight, 2000)];

    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      heightObserver.disconnect();
      window.removeEventListener("load", syncHeight);
      cancelAnimationFrame(resizeFrame);
      heightTimers.forEach(clearTimeout);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <div className="relative z-0">{children}</div>;
}