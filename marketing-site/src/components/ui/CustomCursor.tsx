"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface CursorElements {
  dot: HTMLDivElement | null;
  glow: HTMLDivElement | null;
  trail: (HTMLDivElement | null)[];
}

export function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const elements = useRef<CursorElements>({
    dot: null,
    glow: null,
    trail: Array(8).fill(null),
  });
  const mousePos = useRef({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const magneticTarget = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 768
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const onMove = (e: MouseEvent) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseEnterMagnetic = (
    e: React.MouseEvent<HTMLElement>,
    strength: number = 1
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    magneticTarget.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const onMouseLeaveMagnetic = () => {
    magneticTarget.current = null;
  };

  useEffect(() => {
    if (isMobile) return;
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile]);

  useGSAP(() => {
    if (isMobile) return;

    const animate = () => {
      if (magneticTarget.current) {
        targetPos.current.x = gsap.utils.interpolate(
          targetPos.current.x,
          magneticTarget.current.x,
          0.15
        );
        targetPos.current.y = gsap.utils.interpolate(
          targetPos.current.y,
          magneticTarget.current.y,
          0.15
        );
      } else {
        targetPos.current.x = gsap.utils.interpolate(
          targetPos.current.x,
          mousePos.current.x,
          0.2
        );
        targetPos.current.y = gsap.utils.interpolate(
          targetPos.current.y,
          mousePos.current.y,
          0.2
        );
      }

      if (elements.current.dot) {
        elements.current.dot.style.transform = `translate(${targetPos.current.x - 6}px, ${targetPos.current.y - 6}px)`;
      }
      if (elements.current.glow) {
        elements.current.glow.style.transform = `translate(${targetPos.current.x - 48}px, ${targetPos.current.y - 48}px)`;
      }

      requestAnimationFrame(animate);
    };
    animate();
  }, [isMobile]);

  if (isMobile) return null;

  const trailElements = Array.from({ length: 8 }, (_, i) => (
    <div
      key={i}
      ref={(el) => { elements.current.trail[i] = el; }}
      className="fixed top-0 left-0 z-[9997] pointer-events-none w-1.5 h-1.5 rounded-full bg-aura-primary/30"
      style={{
        willChange: "transform, opacity",
        opacity: 1 - i * 0.12,
        transform: `translate(${mousePos.current.x}px, ${mousePos.current.y}px) scale(${1 - i * 0.1})`,
      }}
    />
  ));

  return (
    <>
      {trailElements}
      <div
        ref={(el) => { elements.current.dot = el; }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-3 h-3 rounded-full bg-aura-primary opacity-80"
        style={{ willChange: "transform" }}
      />
      <div
        ref={(el) => { elements.current.glow = el; }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-24 h-24 rounded-full bg-aura-primary opacity-[0.08] mix-blend-overlay"
        style={{ willChange: "transform" }}
      />
    </>
  );
}

declare global {
  interface WindowEventMap {
    "magnetic-enter": CustomEvent<{ strength?: number }>;
    "magnetic-leave": CustomEvent;
  }
}