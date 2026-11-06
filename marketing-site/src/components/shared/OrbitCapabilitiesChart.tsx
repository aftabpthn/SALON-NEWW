"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, LucideIcon, ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OrbitItem {
  id?: string | number;
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface OrbitCapabilitiesChartProps {
  items: OrbitItem[];
  centerCategory?: string;
  centerTitle?: string;
}

export function OrbitCapabilitiesChart({
  items,
  centerCategory = "CORE CAPABILITIES",
  centerTitle = "What You Get",
}: OrbitCapabilitiesChartProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const total = items.length;

  // Auto rotate every 3.5 seconds unless user manually interacts
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isAutoPlay || total <= 1) return;
    autoPlayTimer.current = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % total);
    }, 3800);

    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isAutoPlay, total]);

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    setIsAutoPlay(false);
  };

  const activeItem = items[selectedIndex] || items[0];
  const ActiveIcon = activeItem?.icon || Sparkles;

  // Radius for circular positioning in SVG coordinate space (viewBox 340 x 340, center at 170, 170)
  const radius = 120;
  const centerX = 170;
  const centerY = 170;

  return (
    <div className="w-full select-none">
      {/* Header with Title and Auto-play indicator */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
            {centerCategory}
          </p>
          <h2 className="text-sm font-bold text-[var(--aura-heading)]">{centerTitle}</h2>
        </div>
        <button
          type="button"
          onClick={() => setIsAutoPlay((v) => !v)}
          className={cn(
            "flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full transition-all",
            isAutoPlay
              ? "bg-purple-100 text-[var(--aura-purple)] border border-purple-200/60"
              : "bg-gray-100 text-gray-500 border border-gray-200"
          )}
        >
          <RotateCw className={cn("h-2.5 w-2.5", isAutoPlay && "animate-spin [animation-duration:6s]")} />
          <span>{isAutoPlay ? "Rotating" : "Paused"}</span>
        </button>
      </div>

      {/* Orbit Wheel Container */}
      <div className="relative mx-auto w-full max-w-[340px] aspect-square flex items-center justify-center">
        {/* Background Decorative Rings */}
        <div className="absolute inset-2 rounded-full border border-dashed border-purple-200/80 pointer-events-none" />
        <div className="absolute inset-10 rounded-full border border-purple-100/70 pointer-events-none" />

        {/* Center Core Node — "What You Get" */}
        <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-tr from-[var(--aura-purple)] via-[#8039d4] to-[#a855f7] text-white p-2 shadow-lg shadow-purple-500/25 flex flex-col items-center justify-center text-center border-2 border-white">
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 mb-1 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-yellow-200" />
          </div>
          <span className="text-[8px] font-bold tracking-widest uppercase opacity-85">AURA CORE</span>
          <span className="text-[11px] font-black leading-tight mt-0.5">{centerTitle}</span>
          <span className="text-[9px] font-semibold text-purple-200 mt-1 bg-white/10 px-2 py-0.5 rounded-full">
            {selectedIndex + 1} / {total}
          </span>
        </div>

        {/* Circular Satellite Nodes positioned around center */}
        {items.map((item, idx) => {
          // Angle calculation so that 0 is at top or evenly spaced
          const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          const isSelected = selectedIndex === idx;
          const NodeIcon = item.icon || Sparkles;

          // Convert x, y from 340-scale coordinate into percentage
          const leftPct = (x / 340) * 100;
          const topPct = (y / 340) * 100;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={cn(
                "absolute z-20 flex flex-col items-center justify-center rounded-2xl transition-all duration-300",
                isSelected
                  ? "w-14 h-14 bg-white border-2 border-[var(--aura-purple)] shadow-md shadow-purple-300/40 scale-110 z-30 ring-4 ring-purple-100"
                  : "w-11 h-11 bg-white/95 border border-purple-100/90 shadow-xs hover:border-purple-300 opacity-80"
              )}
              aria-label={item.title}
            >
              <div
                className={cn(
                  "flex items-center justify-center rounded-xl transition-colors",
                  isSelected
                    ? "w-8 h-8 bg-purple-50 text-[var(--aura-purple)]"
                    : "w-6 h-6 text-gray-600"
                )}
              >
                <NodeIcon className={cn("transition-transform", isSelected ? "h-4 w-4 scale-110" : "h-3.5 w-3.5")} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Selected Card Display with Details & Quick Prev/Next controls */}
      <div className="mt-3 relative rounded-2xl border border-purple-100/90 bg-white p-3.5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[var(--aura-purple)] border border-purple-100">
              <ActiveIcon className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase text-[var(--aura-purple)]">
                  #{selectedIndex + 1}
                </span>
                <h3 className="text-xs font-bold text-[var(--aura-heading)] leading-snug">
                  {activeItem.title}
                </h3>
              </div>
              <p className="text-[11px] text-[var(--aura-body)] mt-1 leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Arrows & Dot Indicators */}
        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleSelect((selectedIndex - 1 + total) % total)}
            className="flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-[var(--aura-purple)] px-2 py-1 rounded-lg active:bg-gray-100"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {items.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => handleSelect(dotIdx)}
                className={cn(
                  "rounded-full transition-all",
                  selectedIndex === dotIdx
                    ? "w-4 h-1.5 bg-[var(--aura-purple)]"
                    : "w-1.5 h-1.5 bg-gray-200"
                )}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSelect((selectedIndex + 1) % total)}
            className="flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-[var(--aura-purple)] px-2 py-1 rounded-lg active:bg-gray-100"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
