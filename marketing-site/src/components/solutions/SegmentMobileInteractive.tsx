"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  Calendar, 
  Users, 
  Wallet, 
  UserCheck, 
  Package, 
  BarChart3, 
  Sparkles, 
  TrendingUp, 
  LucideIcon 
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Calendar,
  Users,
  Wallet,
  UserCheck,
  Package,
  BarChart3,
  Sparkles,
  TrendingUp,
};

interface Challenge {
  title: string;
  problem: string;
  fix: string;
}

interface CapabilityData {
  iconName: string;
  title: string;
  text: string;
}

interface StepData {
  iconName: string;
  title: string;
  text: string;
}

interface OtherSolutionData {
  slug: string;
  name: string;
}

interface SegmentMobileInteractiveProps {
  challenges: Challenge[];
  capabilities: CapabilityData[];
  steps: StepData[];
  outcomes: string[];
  others: OtherSolutionData[];
  audienceName: string;
  businessName: string;
  tagline: string;
}

export function SegmentMobileInteractive({
  challenges,
  capabilities,
  steps,
  outcomes,
  others,
  audienceName,
  businessName,
  tagline,
}: SegmentMobileInteractiveProps) {
  const [openChallenge, setOpenChallenge] = useState<number | null>(0);

  return (
    <div className="block md:hidden space-y-8 px-4 py-6 bg-[#FAF8FC]">
      {/* 1. HORIZONTALLY SWIPEABLE CAPABILITIES CARDS */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
              Core Capabilities
            </p>
            <h2 className="text-sm font-bold text-[var(--aura-heading)]">What You Get</h2>
          </div>
          <span className="text-[9px] font-bold text-purple-700 bg-purple-100/80 px-2 py-0.5 rounded-full">
            Swipe 👉
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {capabilities.map((cap, i) => {
            const Icon = ICON_MAP[cap.iconName] ?? Sparkles;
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
                    {cap.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. PROBLEMS & FIXES — DROPDOWN / ACCORDION */}
      <div>
        <div className="mb-2.5">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
            Daily Reality
          </p>
          <h2 className="text-sm font-bold text-[var(--aura-heading)]">
            Problems We Fix for {audienceName}
          </h2>
          <p className="text-[11px] text-[var(--aura-muted)] mt-0.5">Tap each challenge to see the Aura fix</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100 shadow-xs">
          {challenges.map((ch, idx) => {
            const isOpen = openChallenge === idx;
            return (
              <div key={idx} className="p-3">
                <button
                  type="button"
                  onClick={() => setOpenChallenge(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-bold text-gray-900 leading-snug">
                    <span className="text-[var(--aura-purple)] mr-1.5 font-extrabold">#{idx + 1}</span>
                    {ch.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-gray-400 shrink-0 transition-transform duration-200",
                      isOpen ? "rotate-180 text-[var(--aura-purple)]" : ""
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="mt-2.5 pt-2 border-t border-purple-50 space-y-1.5 text-xs">
                    <p className="text-gray-600 flex gap-1.5 text-[11px]">
                      <span className="text-rose-500 font-bold shrink-0">Problem:</span>
                      <span>{ch.problem}</span>
                    </p>
                    <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/60 p-2 text-emerald-900 flex gap-1.5 text-[11px]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-bold">Aura Solution:</strong> {ch.fix}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. HOW IT FLOWS (STEPS) — HORIZONTALLY SWIPEABLE TIMELINE */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
              Workflow Pipeline
            </p>
            <h2 className="text-sm font-bold text-[var(--aura-heading)]">From Booked to Repeat</h2>
          </div>
          <span className="text-[9px] font-bold text-purple-700 bg-purple-100/80 px-2 py-0.5 rounded-full">
            Swipe Steps 👉
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {steps.map((st, i) => {
            const Icon = ICON_MAP[st.iconName] ?? Sparkles;
            return (
              <div
                key={i}
                className="shrink-0 snap-center w-48 rounded-2xl border border-purple-100 bg-white p-3 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
                      Step {i + 1}
                    </span>
                    <div className="h-6 w-6 rounded-lg bg-purple-50 flex items-center justify-center text-[var(--aura-purple)]">
                      <Icon className="h-3 w-3" />
                    </div>
                  </div>
                  <h3 className="text-xs font-bold text-gray-900">{st.title}</h3>
                  <p className="text-[10px] text-gray-600 mt-1 leading-snug line-clamp-3">
                    {st.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. WHAT YOU GET / OUTCOMES BANNER */}
      <div className="rounded-2xl bg-gradient-to-br from-[var(--aura-purple)] to-[var(--aura-purple-hover)] p-3.5 text-white shadow-sm">
        <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider mb-1.5">
          Expected Outcomes
        </span>
        <h3 className="text-xs font-bold leading-snug">{tagline}</h3>
        <ul className="mt-2.5 space-y-1.5">
          {outcomes.map((outcome, idx) => (
            <li key={idx} className="flex items-start gap-1.5 text-[11px] text-purple-100 leading-snug">
              <CheckCircle2 className="h-3 w-3 text-emerald-300 shrink-0 mt-0.5" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 5. EXPLORE OTHER SOLUTIONS — HORIZONTALLY SWIPEABLE PILLS */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold text-gray-900">Explore Other Aura Solutions</h2>
          <span className="text-[9px] text-gray-500">Swipe 👉</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/solutions/${item.slug}`}
              className="shrink-0 snap-start flex items-center gap-1 rounded-full border border-purple-200/80 bg-white px-3 py-1.5 shadow-2xs active:scale-95 transition-transform"
            >
              <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{item.name}</span>
              <ChevronRight className="h-3 w-3 text-gray-400" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
