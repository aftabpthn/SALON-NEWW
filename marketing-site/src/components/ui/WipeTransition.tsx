"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

export function WipeTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const wipePath = pathRef.current;
      const overlay = overlayRef.current;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!wipePath || !overlay || prefersReduced) {
        if (overlay) overlay.setAttribute("data-transition-ready", "true");
        gsap.set("main", { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.set("main", { autoAlpha: 0 });
      tl.set(wipePath, { drawSVG: "0% 100%", strokeWidth: "30%" });

      tl.addLabel("reveal", 0.4);
      tl.to("main", { autoAlpha: 1, duration: 0.1 }, "reveal");
      tl.to(
        wipePath,
        {
          drawSVG: "100% 100%",
          strokeWidth: "5%",
          duration: 1.25,
          ease: "power1.inOut",
          onComplete: () => {
            overlay.setAttribute("data-transition-ready", "true");
          },
        },
        "reveal"
      );
    },
    { scope: overlayRef }
  );

  return (
    <div id="wipe-overlay" ref={overlayRef} aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path
          id="wipe-path"
          ref={pathRef}
          d="M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001"
          fill="none"
          stroke="#2E1065"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="30%"
        />
      </svg>
    </div>
  );
}
