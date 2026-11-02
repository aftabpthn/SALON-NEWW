"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  CreditCard, 
  Users, 
  Package, 
  Megaphone, 
  TrendingUp, 
  ShieldCheck, 
  Palette, 
  Star, 
  Zap, 
  BarChart3, 
  Clock, 
  Target, 
  Globe,
  LucideIcon 
} from "lucide-react";
import { cn } from "@/lib/utils";

const CAPABILITY_ICONS = [
  Calendar, CreditCard, Users, Package, Megaphone,
  TrendingUp, ShieldCheck, Palette, Star, Zap,
  BarChart3, Clock, Target, Globe, Sparkles,
];

interface Capability {
  title: string;
  description: string;
}

interface ImpactMetric {
  value: string;
  label: string;
  description: string;
}

interface RelatedFeature {
  label: string;
  href: string;
}

interface FeatureMobileInteractiveProps {
  title: string;
  capabilities: Capability[];
  painPoints?: string[];
  solutions?: string[];
  impactMetrics?: ImpactMetric[];
  relatedFeatures?: RelatedFeature[];
  faqs: Array<{ question: string; answer: string }>;
}

export function FeatureMobileInteractive({
  title,
  capabilities,
  painPoints,
  solutions,
  impactMetrics,
  relatedFeatures,
  faqs,
}: FeatureMobileInteractiveProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<"with" | "without">("with");

  return (
    <div className="block md:hidden space-y-8 px-4 py-6 bg-[#FAF8FC]">
      {/* 1. HORIZONTALLY SWIPEABLE CAPABILITIES CARDS */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
              Feature Capabilities
            </p>
            <h2 className="text-sm font-bold text-[var(--aura-heading)]">What You Get</h2>
          </div>
          <span className="text-[9px] font-bold text-purple-700 bg-purple-100/80 px-2 py-0.5 rounded-full">
            Swipe 👉
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {capabilities.map((cap, i) => {
            const Icon = CAPABILITY_ICONS[i % CAPABILITY_ICONS.length];
            return (
              <div
                key={i}
                className="shrink-0 snap-center w-[74vw] max-w-[260px] rounded-2xl border border-purple-100 bg-white p-3.5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--aura-lavender)] text-[var(--aura-purple)] mb-2.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-xs font-bold text-[var(--aura-heading)] leading-snug">{cap.title}</h3>
                  <p className="text-[11px] text-[var(--aura-body)] mt-1 leading-relaxed line-clamp-3">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. PAIN POINTS vs AURA SOLUTIONS (Toggle Tab Card) */}
      {painPoints && solutions && (
        <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2.5">
            <h2 className="text-xs font-bold text-gray-900">Why Switch to Aura</h2>
            <div className="flex gap-1 bg-gray-100 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab("with")}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors",
                  activeTab === "with" ? "bg-emerald-600 text-white shadow-xs" : "text-gray-600"
                )}
              >
                With Aura
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("without")}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors",
                  activeTab === "without" ? "bg-rose-600 text-white shadow-xs" : "text-gray-600"
                )}
              >
                Without Aura
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {activeTab === "with" ? (
              solutions.map((sol, i) => (
                <div key={i} className="flex items-start gap-2 text-[11px] text-gray-700 leading-snug">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{sol}</span>
                </div>
              ))
            ) : (
              painPoints.map((pain, i) => (
                <div key={i} className="flex items-start gap-2 text-[11px] text-gray-600 leading-snug">
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 text-[9px] font-bold mt-0.5">
                    &times;
                  </span>
                  <span>{pain}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. BUSINESS IMPACT METRICS (Swipeable Tiny Numbers) */}
      {impactMetrics && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-gray-900">Proven Business Results</h2>
            <span className="text-[9px] text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full font-bold">
              Real Impact
            </span>
          </div>
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
            {impactMetrics.map((met, i) => (
              <div
                key={i}
                className="shrink-0 snap-center w-48 rounded-2xl bg-gradient-to-br from-[#2D124D] to-[#4A1E7B] p-3 text-white text-center shadow-xs"
              >
                <div className="text-2xl font-extrabold text-amber-300">{met.value}</div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-purple-200 mt-0.5">{met.label}</div>
                <p className="text-[10px] text-white/70 mt-1 line-clamp-2 leading-tight">{met.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. COMPACT DROPDOWN FAQS */}
      <div>
        <div className="mb-2">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
            FAQ
          </p>
          <h2 className="text-xs font-bold text-gray-900">Common Questions</h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100 shadow-2xs">
          {faqs.map((f, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="p-2.5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <span className="text-[11px] font-bold text-gray-800 leading-snug">{f.question}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-gray-400 shrink-0 transition-transform duration-200",
                      isOpen ? "rotate-180 text-[var(--aura-purple)]" : ""
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="mt-1.5 text-[10px] text-gray-600 leading-relaxed pl-1 pr-1 border-t border-purple-50 pt-1.5">
                    {f.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. EXPLORE RELATED FEATURES (Swipeable Tiny Pills) */}
      {relatedFeatures && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-gray-900">Related Features</h2>
            <span className="text-[9px] text-gray-500">Swipe 👉</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
            {relatedFeatures.map((feat) => (
              <Link
                key={feat.href}
                href={feat.href}
                className="shrink-0 snap-start flex items-center gap-1 rounded-full border border-purple-200/80 bg-white px-3 py-1.5 shadow-2xs active:scale-95 transition-transform"
              >
                <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{feat.label}</span>
                <ChevronRight className="h-3 w-3 text-gray-400" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
