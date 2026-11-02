"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronDown, 
  ChevronRight, 
  Check, 
  LucideIcon 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductSection {
  title: string;
  body: string;
  items: string[];
  note?: string;
}

interface ProductMobileInteractiveProps {
  sections: ProductSection[];
  routeLinks: ReadonlyArray<{
    key: string;
    href: string;
    icon: LucideIcon;
    eyebrow: string;
  }>;
}

export function ProductMobileInteractive({
  sections,
  routeLinks,
}: ProductMobileInteractiveProps) {
  const [openSection, setOpenSection] = useState<number | null>(0);

  return (
    <div className="block md:hidden space-y-6 px-4 py-6 bg-[#FAF8FC]">
      {/* 1. SECTIONS ACCORDION DROPDOWN */}
      <div>
        <div className="mb-2.5">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
            Core Architecture
          </p>
          <h2 className="text-sm font-bold text-[var(--aura-heading)]">Key Capabilities</h2>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100 shadow-xs">
          {sections.map((section, idx) => {
            const isOpen = openSection === idx;
            return (
              <div key={idx} className="p-3">
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-bold text-gray-900 leading-snug">
                    <span className="text-[var(--aura-purple)] mr-1.5 font-extrabold">0{idx + 1}</span>
                    {section.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-gray-400 shrink-0 transition-transform duration-200",
                      isOpen ? "rotate-180 text-[var(--aura-purple)]" : ""
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="mt-2.5 pt-2 border-t border-purple-50 space-y-2 text-xs">
                    <p className="text-gray-600 text-[11px] leading-relaxed">{section.body}</p>
                    <ul className="space-y-1.5 pt-1">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-1.5 text-[11px] text-gray-800">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {section.note && (
                      <p className="mt-2 rounded-xl bg-purple-50/70 p-2 text-[10px] text-purple-900 leading-normal">
                        {section.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. SWIPEABLE CONNECTED ECOSYSTEM APPS */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold text-gray-900">Connected Aura Apps</h2>
          <span className="text-[9px] text-gray-500">Swipe 👉</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {routeLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                href={item.href}
                className="shrink-0 snap-start flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2.5 shadow-2xs active:scale-95 transition-transform"
              >
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-purple-50 text-[var(--aura-purple)]">
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div>
                  <strong className="block text-[11px] text-gray-900 whitespace-nowrap leading-tight">{item.eyebrow}</strong>
                  <span className="block text-[9px] text-purple-600 font-medium">Explore &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
