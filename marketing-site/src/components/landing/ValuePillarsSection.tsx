"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, Sparkles, Magnet, LineChart, TrendingUp, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LandingDecor } from "./LandingDecor";

const PILLARS = [
  {
    icon: Magnet,
    label: "Loyalty",
    title: "Enhance Customer Engagement",
    description:
      "Loyalty programs, smart packages, memberships, and digital wallet credits that keep your clients excited and recurring.",
    image: "/images/value-pillars/customer-engagement.webp",
    alt: "A hairstylist consulting a client in a salon",
    labelClass: "bg-[var(--aura-purple)] shadow-[0_10px_26px_rgba(111,79,216,0.32)]",
    iconClass: "text-purple-200",
    points: [
      "Automated loyalty points per ₹100 spent",
      "Tiered VIP memberships with instant perks",
    ],
  },
  {
    icon: LineChart,
    label: "Insights",
    title: "Drive Business With Data",
    description:
      "Get real-time insights and track progress, staff time, product consumption, and net profit margins across all chairs.",
    image: "/images/value-pillars/business-data.webp",
    alt: "A salon receptionist working at the front desk computer",
    labelClass: "bg-indigo-600 shadow-[0_10px_26px_rgba(79,70,229,0.32)]",
    iconClass: "text-indigo-200",
    points: [
      "Chair occupancy & service turnaround metrics",
      "Recipe-level inventory consumption tracking",
    ],
  },
  {
    icon: TrendingUp,
    label: "Growth",
    title: "Increase Revenue",
    description:
      "Automate marketing, boost average ticket size, and recover lost clients with 2-way WhatsApp nudges and smart upsells.",
    image: "/images/value-pillars/revenue-growth.webp",
    alt: "A client paying at a salon checkout with a card reader",
    labelClass: "bg-emerald-600 shadow-[0_10px_26px_rgba(5,150,105,0.32)]",
    iconClass: "text-emerald-200",
    points: [
      "Automated birthday & anniversary triggers",
      "Smart waitlist auto-fills last-minute cancellations",
    ],
  },
];

export function ValuePillarsSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative bg-[#FCFBF8] py-20 md:py-28 overflow-hidden">
      <LandingDecor variant="quiet" />
      <Container className="relative z-10">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif italic text-base md:text-lg text-[var(--aura-purple)] font-medium mb-3">
            The Best software in the industry
          </p>
          <h2 className="text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold tracking-[-0.04em] text-[var(--aura-heading)] leading-[1.12]">
            Effortless Management, Unmatched Expansion
          </h2>
          <p className="mt-5 text-base md:text-lg text-[var(--aura-body)] leading-relaxed max-w-2xl mx-auto">
            Aura equips you with the tools to run your business smoothly and profitably. With multi-channel booking, customer loyalty features and easy lead management, we are your partner in scaling your business with precision and ease.
          </p>
        </div>

        {/* Video / Interactive Player Preview */}
        <div className="mt-14 mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--aura-border)] bg-gradient-to-tr from-[#1E0D36] to-[#3B145E] p-6 sm:p-10 text-white shadow-[0_24px_70px_rgba(45,18,77,0.18)]">

            {/* Ambient inner glow */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/30 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-purple-200 backdrop-blur-md mb-4">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Aura Product Tour — 2 min
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
                  See how top salons scale with Aura OS.
                </h3>
                <p className="mt-3 text-sm text-purple-200/80 leading-relaxed">
                  Watch how 3-click POS billing, automated WhatsApp reminders, and multi-chair staff scheduling work seamlessly together.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/80">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> GST Invoicing
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> WhatsApp AI
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Realtime Sync
                  </span>
                </div>
              </div>

              {/* Play Button Card */}
              <div className="shrink-0 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="group relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-white text-[#2D124D] shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-105 hover:bg-purple-50"
                  aria-label="Play product video"
                >
                  <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
                  <Play className="h-10 w-10 fill-[#2D124D] ml-1 transition-transform group-hover:scale-110" />
                </button>
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-200">
                  {isPlaying ? "Playing Overview" : "Click to Preview"}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Core Value Pillar Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {PILLARS.map(({ icon: Icon, label, title, description, image, alt, labelClass, iconClass, points }) => (
            <div
              key={title}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--aura-border)] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--aura-purple)]/30 hover:shadow-[0_20px_45px_rgba(111,79,216,0.08)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[var(--aura-lavender)]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241247]/72 via-[#241247]/12 to-transparent" />

                <span className={`absolute left-4 top-4 z-10 inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white ${labelClass}`}>
                  {label}
                </span>

                <div className={`absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-xl border border-white/25 bg-[#241247]/40 shadow-[0_12px_28px_rgba(36,18,71,0.24)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${iconClass}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="text-xl font-bold text-[var(--aura-heading)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-[var(--aura-body)] leading-relaxed">
                  {description}
                </p>
                <div className="mt-auto pt-5">
                  <ul className="space-y-2 border-t border-[var(--aura-border)] pt-4 text-xs font-medium text-[var(--aura-heading)]">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
