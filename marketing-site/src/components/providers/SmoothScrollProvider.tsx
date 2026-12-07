"use client";

/**
 * Native GPU-accelerated scrolling is used instead of Lenis wheel-hijacking,
 * which could stall or desync scrollHeight when dynamic sections mount.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <div className="relative z-0">{children}</div>;
}
