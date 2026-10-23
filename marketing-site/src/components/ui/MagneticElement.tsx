"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";

interface MagneticElementProps {
  children: React.ReactElement;
  className?: string;
  as?: "div" | "span" | "a";
  href?: string;
  strength?: number;
}

export function MagneticElement({
  children,
  className = "",
  as = "div",
  href,
  strength = 0.3,
}: MagneticElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateBounds = () => {
      boundsRef.current = el.getBoundingClientRect();
    };
    updateBounds();
    window.addEventListener("resize", updateBounds);
    window.addEventListener("scroll", updateBounds);
    return () => {
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("scroll", updateBounds);
    };
  }, []);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!boundsRef.current) return;
    const x = e.clientX - boundsRef.current.left - boundsRef.current.width / 2;
    const y = e.clientY - boundsRef.current.top - boundsRef.current.height / 2;
    setMousePos({ x, y });
  };

  const onMouseEnter = () => setIsHovering(true);
  const onMouseLeave = () => {
    setIsHovering(false);
    setMousePos({ x: 0, y: 0 });
  };

  useGSAP(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.set(ref.current, { x: 0, y: 0 });
    });
    return () => ctx.revert();
  }, [mousePos, isHovering]);

  useEffect(() => {
    if (!ref.current) return;
    if (isHovering) {
      gsap.to(ref.current, {
        x: mousePos.x * strength,
        y: mousePos.y * strength,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(ref.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
    }
  }, [mousePos, isHovering, strength]);

  if (as === "a" && href) {
    return (
      <Link href={href} className={className} passHref>
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={`inline-block cursor-pointer ${className}`}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={{ willChange: "transform" }}
        >
          {children}
        </a>
      </Link>
    );
  }

  const Tag = as === "span" ? "span" : "div";

  return (
    <Tag
      ref={ref}
      className={`inline-block cursor-pointer ${className}`}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ willChange: "transform" }}
    >
      {children}
    </Tag>
  );
}