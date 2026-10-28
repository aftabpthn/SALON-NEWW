"use client";

import Link from "next/link";
import Image from "next/image";
import { Apple, Play, CheckCircle2 } from "lucide-react";

export function AppDownloadSection() {
  return (
    <section className="relative bg-[#FCFBF8] py-20 md:py-28 overflow-hidden border-t border-[var(--aura-border)]">
      <div className="extreme-split-shell">
        <div className="extreme-split">
          
          {/* Left Column: Text & App Store Badges */}
          <div className="extreme-split-text">
            <p className="font-serif italic text-base md:text-lg text-[var(--aura-purple)] font-medium mb-3">
              Download App
            </p>
            <h2 className="text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold tracking-[-0.04em] text-[var(--aura-heading)] leading-[1.12]">
              Scale Your Salon Business Everywhere
            </h2>
            <p className="mt-2 text-xl font-medium text-[var(--aura-purple)]">
              Aura spells the growth of your brand.
            </p>
            <p className="mt-4 text-base text-[var(--aura-body)] leading-relaxed">
              Run your salon on the go with dedicated mobile apps for Owners, Managers, Stylists, and Clients. Access live appointment rosters, real-time GST sales, staff commissions, and inventory alerts from your pocket.
            </p>

            {/* Feature Bullets */}
            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--aura-heading)]">
                  Owner App: Real-time revenue, chair occupancy &amp; audit reports
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--aura-heading)]">
                  Stylist App: Daily schedule, service turns &amp; transparent commissions
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--aura-heading)]">
                  Client Self-Service: 24/7 Pay-at-salon booking &amp; loyalty wallet
                </span>
              </div>
            </div>

            {/* App Store Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              {/* Google Play */}
              <Link
                href="/demo"
                className="inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-6 py-3.5 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5"
              >
                <Play className="h-6 w-6 fill-white" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">Get it on</p>
                  <p className="text-sm font-bold leading-none">Google Play</p>
                </div>
              </Link>

              {/* App Store */}
              <Link
                href="/demo"
                className="inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-6 py-3.5 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5"
              >
                <Apple className="h-6 w-6 fill-white" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">Download on the</p>
                  <p className="text-sm font-bold leading-none">App Store</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column: Phone Mockup Frame */}
          <div className="extreme-split-visual relative flex items-center justify-center lg:justify-end">
            {/* Ambient Background glow */}
            <div className="absolute h-80 w-80 rounded-full bg-[var(--aura-purple)]/15 blur-3xl" />

            {/* Combined Devices Composition (Desktop + Phone) */}
            <div className="relative z-10 flex w-full items-end justify-center lg:justify-end">
              {/* Desktop Monitor Screen */}
              <div className="relative w-[78%] sm:w-[75%] lg:w-[480px] xl:w-[540px] drop-shadow-[0_24px_70px_rgba(45,23,111,0.22)] transition-transform duration-500 hover:scale-[1.01]">
                <Image
                  src="/images/app-preview/desktop-app.png"
                  alt="Aura Salon OS Desktop CRM and POS"
                  width={1396}
                  height={1003}
                  className="w-full h-auto object-contain select-none"
                  priority
                />
              </div>

              {/* Smartphone Preview (beside desktop) */}
              <div className="relative -ml-[22%] sm:-ml-[18%] lg:-ml-[20%] w-[38%] sm:w-[34%] lg:w-[210px] xl:w-[240px] z-20 drop-shadow-[0_30px_80px_rgba(20,10,50,0.38)] transition-transform duration-500 hover:scale-[1.03] hover:-translate-y-1">
                <Image
                  src="/images/app-preview/staff-app-phone.png"
                  alt="Aura Staff Mobile App"
                  width={1024}
                  height={1536}
                  className="w-full h-auto object-contain select-none"
                  priority
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
