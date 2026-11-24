"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Apple, Play, CheckCircle2, ChevronDown, Download, Monitor, ShieldCheck } from "lucide-react";
import { DOWNLOAD_CONFIG, DownloadVariant, DesktopPlatform } from "@/config/downloadLinks";

function WindowsLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 3.449L9.75 2.1v9.451H0V3.449zm10.949-1.603L24 0v11.551H10.949V1.846zM0 12.6h9.75v9.451L0 20.7V12.6zm10.949 0H24V24l-13.051-1.846V12.6z" />
    </svg>
  );
}

function LinuxLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.001 2c-3.14 0-4.8 2.37-4.8 4.74 0 .91.24 2.14.71 3.25C6.441 10.45 5.5 11.5 5.5 13c0 1.25.66 2.33 1.63 2.9-.11.45-.13.91-.13 1.35 0 2.62 2.24 4.75 5 4.75s5-2.13 5-4.75c0-.44-.02-.9-.13-1.35.97-.57 1.63-1.65 1.63-2.9 0-1.5-.941-2.55-2.411-3.01.47-1.11.71-2.34.71-3.25 0-2.37-1.66-4.74-4.8-4.74zM10.5 7.5a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2zm-1.5 2c.83 0 1.5.45 1.5 1s-.67 1-1.5 1-1.5-.45-1.5-1 .67-1 1.5-1z" />
    </svg>
  );
}

interface DesktopDownloadButtonProps {
  platform: DesktopPlatform;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function DesktopDownloadButton({ platform, isOpen, onToggle, onClose }: DesktopDownloadButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const recommended = platform.variants.find((v) => v.isRecommended) || platform.variants[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const renderIcon = () => {
    switch (platform.id) {
      case "windows":
        return <WindowsLogo className="h-5 w-5 text-[#00A4EF]" />;
      case "mac":
        return <Apple className="h-5 w-5 fill-white text-white" />;
      case "linux":
        return <LinuxLogo className="h-5 w-5 text-amber-400" />;
      default:
        return <Monitor className="h-5 w-5 text-zinc-300" />;
    }
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <div className="inline-flex rounded-2xl bg-[#18181B] text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5">
        {/* Main Click Button (downloads recommended architecture) */}
        <Link
          href={recommended.url}
          className="inline-flex items-center gap-3 px-4 py-3.5 sm:px-5"
          title={`Download for ${platform.name} (${recommended.arch})`}
        >
          {renderIcon()}
          <div className="text-left">
            <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
              Download for
            </p>
            <p className="text-sm font-bold leading-none">{platform.name}</p>
          </div>
        </Link>

        {/* Dropdown Toggle for other architectures / formats */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-haspopup="true"
          title={`Select ${platform.name} architecture & version`}
          className="flex items-center justify-center border-l border-zinc-700/70 px-2.5 sm:px-3 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded-r-2xl transition-colors"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""}`}
          />
        </button>
      </div>

      {/* Floating Architectures Dropdown Popover */}
      {isOpen && (
        <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-zinc-900 border border-zinc-700/80 p-2.5 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-md">
          <div className="px-3 py-2 border-b border-zinc-800 mb-1 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {platform.name} Configurations
            </span>
            <span className="text-[10px] rounded bg-purple-900/60 text-purple-300 px-1.5 py-0.5 font-mono">
              {DOWNLOAD_CONFIG.version}
            </span>
          </div>

          <div className="space-y-1">
            {platform.variants.map((v: DownloadVariant) => (
              <Link
                key={v.id}
                href={v.url}
                onClick={onClose}
                className={`group flex items-center justify-between p-2.5 rounded-xl transition-all ${
                  v.isRecommended
                    ? "bg-zinc-800/90 border border-purple-500/30 hover:bg-purple-950/40"
                    : "hover:bg-zinc-800/60"
                }`}
              >
                <div className="text-left pr-2">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-semibold text-white group-hover:text-purple-300">
                      {v.label}
                    </p>
                    {v.isRecommended && (
                      <span className="text-[9px] uppercase font-bold tracking-wider bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-2">
                    <span>{v.arch}</span>
                    {v.size && <span className="text-zinc-500 font-mono text-[10px]">{v.size}</span>}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">
                    {v.ext}
                  </span>
                  <Download className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white group-hover:translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AppDownloadSection() {
  const [activeDropdown, setActiveDropdown] = useState<"windows" | "mac" | "linux" | null>(null);

  const toggleDropdown = (platform: "windows" | "mac" | "linux") => {
    setActiveDropdown((prev) => (prev === platform ? null : platform));
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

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
              Run your salon on the go with dedicated mobile apps for Owners, Managers, Stylists, and Clients. Or operate high-speed counter billing and salon management on Windows, Mac, and Linux desktops.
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
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--aura-heading)]">
                  Desktop POS &amp; CRM: Offline-first billing, thermal printing &amp; barcode support
                </span>
              </div>
            </div>

            {/* Platform Download Hub */}
            <div className="mt-8 space-y-4">
              {/* Mobile Apps Row */}
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-zinc-500 mb-2.5">
                  Mobile Apps (iOS &amp; Android)
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Google Play */}
                  <Link
                    href={DOWNLOAD_CONFIG.mobile.android.url}
                    className="inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-5 py-3 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5"
                  >
                    <Play className="h-5 w-5 fill-white" />
                    <div className="text-left">
                      <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
                        {DOWNLOAD_CONFIG.mobile.android.subtext}
                      </p>
                      <p className="text-sm font-bold leading-none">
                        {DOWNLOAD_CONFIG.mobile.android.storeName}
                      </p>
                    </div>
                  </Link>

                  {/* App Store */}
                  <Link
                    href={DOWNLOAD_CONFIG.mobile.ios.url}
                    className="inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-5 py-3 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5"
                  >
                    <Apple className="h-5 w-5 fill-white text-white" />
                    <div className="text-left">
                      <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
                        {DOWNLOAD_CONFIG.mobile.ios.subtext}
                      </p>
                      <p className="text-sm font-bold leading-none">
                        {DOWNLOAD_CONFIG.mobile.ios.storeName}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Desktop Apps Row */}
              <div className="pt-2">
                <p className="text-xs uppercase tracking-wider font-semibold text-zinc-500 mb-2.5 flex items-center gap-2">
                  <span>Desktop Counter POS &amp; CRM</span>
                  <span className="text-[10px] bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded-full font-medium">
                    All Architectures
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Windows */}
                  <DesktopDownloadButton
                    platform={DOWNLOAD_CONFIG.desktop.windows}
                    isOpen={activeDropdown === "windows"}
                    onToggle={() => toggleDropdown("windows")}
                    onClose={closeDropdown}
                  />

                  {/* macOS */}
                  <DesktopDownloadButton
                    platform={DOWNLOAD_CONFIG.desktop.mac}
                    isOpen={activeDropdown === "mac"}
                    onToggle={() => toggleDropdown("mac")}
                    onClose={closeDropdown}
                  />

                  {/* Linux */}
                  <DesktopDownloadButton
                    platform={DOWNLOAD_CONFIG.desktop.linux}
                    isOpen={activeDropdown === "linux"}
                    onToggle={() => toggleDropdown("linux")}
                    onClose={closeDropdown}
                  />
                </div>
              </div>

              {/* Security & Offline note */}
              <div className="pt-2 flex items-center gap-2 text-xs text-zinc-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>All builds digitally signed. Works seamlessly offline and syncs automatically with cloud.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Devices Composition Preview */}
          <div className="extreme-split-visual relative flex items-center justify-center lg:justify-end">
            {/* Ambient Background glow */}
            <div className="absolute h-80 w-80 rounded-full bg-[var(--aura-purple)]/15 blur-3xl" />

            {/* Combined Devices Composition (Desktop + Phone) */}
            <div className="relative z-10 flex w-full items-end justify-center lg:justify-end gap-3 sm:gap-4 lg:gap-5">
              {/* Desktop Monitor Screen */}
              <div className="relative w-[66%] sm:w-[64%] lg:w-[450px] xl:w-[500px] drop-shadow-[0_24px_70px_rgba(45,23,111,0.22)] transition-transform duration-500 hover:scale-[1.01]">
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
              <div className="relative w-[30%] sm:w-[28%] lg:w-[175px] xl:w-[195px] shrink-0 z-20 drop-shadow-[0_30px_80px_rgba(20,10,50,0.38)] transition-transform duration-500 hover:scale-[1.03] hover:-translate-y-1">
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
