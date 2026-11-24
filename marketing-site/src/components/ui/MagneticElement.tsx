"use client";

import { useRef, useState, useCallback } from "react";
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
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setOffset({ x, y });
  }, [strength]);

  const onMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const onMouseLeave = useCallback(() => {
    setIsHovered(false);
    setOffset({ x: 0, y: 0 });
  }, []);

  const transformStyle = {
    transform: isHovered
      ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
      : "translate3d(0, 0, 0)",
    transition: isHovered
      ? "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)"
      : "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    willChange: isHovered ? "transform" : "auto",
  };

  if (as === "a" && href) {
    return (
      <Link href={href} className={className}>
        <div
          ref={ref}
          className={`inline-block cursor-pointer ${className}`}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          style={transformStyle}
        >
          {children}
        </div>
      </Link>
    );
  }

  const Tag = as === "span" ? "span" : "div";

  return (
    <Tag
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={transformStyle}
    >
      {children}
    </Tag>
  );
}
