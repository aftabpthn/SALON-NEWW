"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import {
  CalendarX,
  CreditCard,
  FileSpreadsheet,
  UserX,
  BellOff,
  BarChart3,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LandingDecor } from "./LandingDecor";

const PROBLEMS = [
  {
    icon: CalendarX,
    key: "home.problem.item.appointments",
    image: "/images/salon-reality/appointment-notebooks.webp",
    alt: "A cluttered desk covered with notebooks, sticky notes and loose papers",
    status: "Manual",
    detail: "2:30 PM · two names, one slot",
  },
  {
    icon: CreditCard,
    key: "home.problem.item.payments",
    image: "/images/salon-reality/payment-records.webp",
    alt: "Paper receipts and documents spread across a desk",
    status: "Disconnected",
    detail: "UPI here · books over there",
  },
  {
    icon: FileSpreadsheet,
    key: "home.problem.item.inventory",
    image: "/images/salon-reality/inventory-shelves.webp",
    alt: "Salon haircare products lined up on a shelf",
    status: "Untracked",
    detail: "Reorder after it runs out",
  },
  {
    icon: UserX,
    key: "home.problem.item.staff",
    image: "/images/salon-reality/staff-attendance.webp",
    alt: "An old punch-clock and a stack of paper time cards",
    status: "Paper register",
    detail: "Late in · missing out",
  },
  {
    icon: BellOff,
    key: "home.problem.item.followups",
    image: "/images/salon-reality/followup-notifications.webp",
    alt: "A smartphone showing a screen full of unread notifications",
    status: "Forgotten",
    detail: "Repeat clients · no reminders",
  },
  {
    icon: BarChart3,
    key: "home.problem.item.reports",
    image: "/images/salon-reality/late-reports.webp",
    alt: "Printed business reports and charts beside a laptop",
    status: "Delayed",
    detail: "Yesterday's numbers, too late",
  },
];

export function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF] py-20 md:py-28">
      {/* Background Orb */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(243,240,255,0.95),transparent_36%),radial-gradient(circle_at_12%_70%,rgba(111,79,216,0.08),transparent_28%)] pointer-events-none" aria-hidden="true" />
      <LandingDecor variant="warm" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-amber-700 mb-4 backdrop-blur-sm shadow-xs">
            THE SALON REALITY
          </span>
          {/* Heading */}
          <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--aura-heading)] text-balance">
            {t("home.problem.title")}
          </h2>
          <p className="mt-4 text-base text-[var(--aura-body)] leading-relaxed md:text-lg">
            {t("home.problem.body")}
          </p>
        </div>

        {/* Problem Cards */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map(({ icon: Icon, key, image, alt, status, detail }, i) => (
            <article
              key={key}
              className={`reveal stagger-${i + 1} group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/70 bg-white/38 shadow-[0_14px_48px_rgba(82,58,138,0.09)] ring-1 ring-white/50 backdrop-blur-xl`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#E7DDF7]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover saturate-[0.82] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A174D]/85 via-[#2A174D]/20 to-[#2A174D]/5" />

                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-white/25 bg-white/14 px-2 text-[10px] font-black tabular-nums tracking-[0.08em] text-white/90 shadow-[0_8px_24px_rgba(36,18,71,0.18)] backdrop-blur-md"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-[#2A174D]/35 text-amber-200 shadow-[0_10px_26px_rgba(36,18,71,0.22)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/18 bg-[#2A174D]/58 px-3 py-2 text-white shadow-[0_12px_30px_rgba(15,9,35,0.24)] backdrop-blur-md">
                  <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-amber-300">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_0_3px_rgba(252,211,77,0.16)]" aria-hidden="true" />
                    {status}
                  </span>
                  <p className="mt-0.5 truncate text-[10px] font-semibold text-white/80">
                    {detail}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 items-start p-4 md:p-5">
                <h3 className="text-[0.95rem] font-bold leading-snug tracking-[-0.01em] text-[var(--aura-heading)]">
                  {t(key)}
                </h3>
              </div>
            </article>
          ))}
        </div>

        {/* Transition statement */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <div className="mx-auto mb-8 h-2 w-2 rounded-full bg-gradient-to-tr from-[var(--aura-purple)] to-[var(--aura-lavender-strong)] shadow-sm" aria-hidden="true" />
          <p className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--aura-heading)]">
            {t("home.problem.solutionTitle")}
          </p>
          <p className="mt-3 text-base text-[var(--aura-body)] leading-relaxed">
            {t("home.problem.solutionBody")}
          </p>
        </div>
      </Container>
    </section>
  );
}
