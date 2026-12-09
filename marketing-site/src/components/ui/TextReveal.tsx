"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
}

export function TextReveal({
  text,
  className = "",
  as: Tag = "h1",
  delay = 0,
  stagger = 0.12,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const split = SplitText.create(ref.current!, {
        type: "words,chars",
        wordsClass: "text-reveal-word",
        charsClass: "text-reveal-char",
      });

      gsap.from(split.words, {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger,
        delay,
      });
    }, ref);
    return () => ctx.revert();
  }, [text, delay, stagger]);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`relative inline-block overflow-hidden ${className}`}
      aria-label={text}
    >
      {text}
    </Tag>
  );
}