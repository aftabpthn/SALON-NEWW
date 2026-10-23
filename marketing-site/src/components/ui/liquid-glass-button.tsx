"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────────────────────
   LiquidButton — glass button with an SVG turbulence displacement filter.
   Same markup as the original snippet, minus `class-variance-authority`
   (not a dependency in this project) so it stays install-free.
   The filter defs mount once per document and are shared by every instance.
   ───────────────────────────────────────────────────────────────────────────── */

type Variant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type Size = "default" | "sm" | "lg" | "xl" | "xxl" | "icon";

const liquidbuttonVariants: Record<Variant, string> = {
  default: "bg-transparent",
  destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
};

const liquidbuttonSizes: Record<Size, string> = {
  default: "h-9 px-4 py-2 has-[>svg]:px-3",
  sm: "h-8 gap-1.5 px-4 text-xs has-[>svg]:px-4",
  lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
  xl: "h-12 rounded-md px-8 has-[>svg]:px-6",
  xxl: "h-14 rounded-md px-10 has-[>svg]:px-8",
  icon: "size-9",
};

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium text-primary transition-colors transition-[color,box-shadow] duration-300 outline-none hover:scale-105 disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] motion-reduce:transition-none motion-reduce:hover:scale-100 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0";

type LiquidButtonProps = React.ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
};

export function LiquidButton({ className, variant = "default", size = "default", asChild = false, children, style, ...props }: LiquidButtonProps) {
  const [filterUrl, setFilterUrl] = React.useState<string | null>(null);
  const rootClass = cn("relative", BASE, liquidbuttonVariants[variant], liquidbuttonSizes[size], className);

  const glassLayers = (
    <>
      {/* Glass body — inset highlights create the liquid rim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full rounded-full shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full overflow-hidden rounded-md"
        style={filterUrl ? { backdropFilter: `url("${filterUrl}")` } : undefined}
      />
    </>
  );

  /* asChild: the visual styles live on a wrapper so the glass layers can be
     siblings without breaking Radix Slot's single-child requirement.
     Deliberately no isValidElement/cloneElement branch — that could resolve
     differently on server vs client and cause a hydration mismatch. */
  if (asChild) {
    return (
      <>
        <span data-slot="liquid-button" className={rootClass} style={style}>
          {glassLayers}
          <Slot className="relative z-10 inline-flex h-full w-full items-center justify-center gap-2 whitespace-nowrap">
            {children}
          </Slot>
        </span>
        {!filterUrl && <GlassFilter onReady={() => setFilterUrl("#container-glass")} />}
      </>
    );
  }

  return (
    <>
      <button data-slot="liquid-button" className={rootClass} style={style} {...props}>
        {glassLayers}
        <span className="pointer-events-none relative z-10">{children}</span>
      </button>

      {/* Filter defs render once; after mount every instance points at the shared id */}
      {!filterUrl && <GlassFilter onReady={() => setFilterUrl("#container-glass")} />}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SVG displacement filter
   ───────────────────────────────────────────────────────────────────────────── */

function GlassFilter({ onReady }: { onReady: () => void }) {
  React.useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <svg className="hidden" aria-hidden="true" focusable="false">
      <defs>
        <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves={1} seed={1} result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation={2} result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale={70} xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation={4} result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

export { liquidbuttonVariants, liquidbuttonSizes };
