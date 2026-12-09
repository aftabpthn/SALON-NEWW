"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Apple,
  Play,
  CheckCircle2,
  ChevronDown,
  Download,
  Monitor,
  Smartphone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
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
  isDetected: boolean;
  onToggle: () => void;
}

function DesktopDownloadButton({
  platform,
  isOpen,
  isDetected,
  onToggle,
}: DesktopDownloadButtonProps) {
  const recommended = platform.variants.find((v) => v.isRecommended) || platform.variants[0];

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
    <div className="relative inline-block text-left">
      <div
        className={`inline-flex rounded-2xl bg-[#18181B] text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5 ${
          isDetected ? "ring-2 ring-purple-500/60 ring-offset-2 ring-offset-[#FCFBF8]" : ""
        } ${isOpen ? "ring-2 ring-purple-400 bg-zinc-800" : ""}`}
      >
        {/* Main Click Button (downloads recommended architecture) */}
        <Link
          href={recommended.url}
          className="inline-flex items-center gap-3 px-4 py-3 sm:px-5"
          title={`Download for ${platform.name} (${recommended.arch})`}
        >
          {renderIcon()}
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
                Download for
              </p>
              {isDetected && (
                <span className="text-[9px] uppercase font-bold tracking-wider bg-purple-500/25 text-purple-300 px-1.5 py-0.2 rounded">
                  Your OS
                </span>
              )}
            </div>
            <p className="text-sm font-bold leading-none mt-0.5">{platform.name}</p>
          </div>
        </Link>

        {/* Dropdown Toggle for other architectures / formats */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-haspopup="true"
          title={`View ${platform.name} versions & architectures`}
          className={`flex items-center justify-center border-l border-zinc-700/70 px-2.5 sm:px-3 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded-r-2xl transition-colors ${
            isOpen ? "bg-zinc-700 text-white" : ""
          }`}
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}

export function AppDownloadSection() {
  const [deviceTab, setDeviceTab] = useState<"desktop" | "mobile">("desktop");
  const [detectedOS, setDetectedOS] = useState<"windows" | "mac" | "linux" | "android" | "ios" | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<"windows" | "mac" | "linux" | null>(null);

  // Auto-detect whether user is on desktop or mobile device on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const id = window.setTimeout(() => {
      const ua = navigator.userAgent || "";
      const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || window.innerWidth < 768;
      setDeviceTab(isMobile ? "mobile" : "desktop");

      if (/Windows/i.test(ua)) setDetectedOS("windows");
      else if (/Macintosh|Mac OS X/i.test(ua)) setDetectedOS("mac");
      else if (/Linux/i.test(ua) && !/Android/i.test(ua)) setDetectedOS("linux");
      else if (/Android/i.test(ua)) setDetectedOS("android");
      else if (/iPhone|iPad|iPod/i.test(ua)) setDetectedOS("ios");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const toggleDropdown = (platform: "windows" | "mac" | "linux") => {
    setActiveDropdown((prev) => (prev === platform ? null : platform));
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  const currentPlatform: DesktopPlatform | null = activeDropdown
    ? DOWNLOAD_CONFIG.desktop[activeDropdown]
    : null;

  return (
    <section className="relative bg-[#FCFBF8] py-20 md:py-28 border-t border-[var(--aura-border)]">
      <div className="extreme-split-shell">
        <div className="extreme-split">
          
          {/* Left Column: Text & Dynamic Download Area */}
          <div className="extreme-split-text">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-serif italic text-base md:text-lg text-[var(--aura-purple)] font-medium">
                Download App
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 text-purple-800 text-[11px] font-semibold px-2.5 py-0.5">
                <Sparkles className="h-3 w-3" />
                {deviceTab === "desktop" ? "Desktop Edition" : "Mobile Edition"}
              </span>
            </div>

            <h2 className="text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold tracking-[-0.04em] text-[var(--aura-heading)] leading-[1.12]">
              Scale Your Salon Business Everywhere
            </h2>
            <p className="mt-2 text-xl font-medium text-[var(--aura-purple)]">
              Aura spells the growth of your brand.
            </p>
            <p className="mt-4 text-base text-[var(--aura-body)] leading-relaxed">
              {deviceTab === "desktop"
                ? "Run lightning-fast counter billing, offline-ready appointments, GST billing, and multi-staff rosters directly from your Windows, Mac, or Linux desktop."
                : "Manage your salon on the go with dedicated mobile apps for Owners, Managers, Stylists, and Clients. Access live rosters, sales, and commissions right from your phone."}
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

            {/* Smart Device Tab Switcher & Download Options */}
            <div className="mt-8">
              {/* Device Selector Pill */}
              <div className="inline-flex items-center p-1 rounded-2xl bg-zinc-200/80 border border-zinc-300/80 text-xs font-semibold mb-4 shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setDeviceTab("desktop");
                    closeDropdown();
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all ${
                    deviceTab === "desktop"
                      ? "bg-white text-[var(--aura-heading)] shadow-sm font-bold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop App (PC / Mac / Linux)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeviceTab("mobile");
                    closeDropdown();
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all ${
                    deviceTab === "mobile"
                      ? "bg-white text-[var(--aura-heading)] shadow-sm font-bold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Mobile App (iOS &amp; Android)</span>
                </button>
              </div>

              {/* View 1: Desktop Downloads (Shown when on Desktop or Desktop tab active) */}
              {deviceTab === "desktop" && (
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-wider font-semibold text-zinc-500 flex items-center gap-2">
                    <span>Desktop POS &amp; CRM Downloads</span>
                    <span className="text-[10px] bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded-full font-medium">
                      All Architectures
                    </span>
                  </p>
                  
                  {/* Desktop Platform Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Windows */}
                    <DesktopDownloadButton
                      platform={DOWNLOAD_CONFIG.desktop.windows}
                      isOpen={activeDropdown === "windows"}
                      isDetected={detectedOS === "windows"}
                      onToggle={() => toggleDropdown("windows")}
                    />

                    {/* macOS */}
                    <DesktopDownloadButton
                      platform={DOWNLOAD_CONFIG.desktop.mac}
                      isOpen={activeDropdown === "mac"}
                      isDetected={detectedOS === "mac"}
                      onToggle={() => toggleDropdown("mac")}
                    />

                    {/* Linux */}
                    <DesktopDownloadButton
                      platform={DOWNLOAD_CONFIG.desktop.linux}
                      isOpen={activeDropdown === "linux"}
                      isDetected={detectedOS === "linux"}
                      onToggle={() => toggleDropdown("linux")}
                    />
                  </div>

                  {/* Inline Expandable Drawer (Naturally pushes content, NEVER overlaps or clips) */}
                  {currentPlatform && (
                    <div className="mt-3.5 max-w-xl rounded-2xl bg-zinc-950 border border-zinc-700/80 p-3.5 sm:p-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-1.5 pb-2.5 border-b border-zinc-800 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                          <span className="text-white font-bold">{currentPlatform.name}</span>
                          <span className="text-zinc-400">Architecture Configurations</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] rounded bg-purple-900/60 text-purple-300 px-2 py-0.5 font-mono">
                            {DOWNLOAD_CONFIG.version}
                          </span>
                          <button
                            type="button"
                            onClick={closeDropdown}
                            className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white px-2 py-0.5 rounded hover:bg-zinc-800 transition-colors"
                          >
                            <X className="h-3 w-3" />
                            <span>Close</span>
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5 mt-2.5">
                        {currentPlatform.variants.map((v: DownloadVariant) => (
                          <Link
                            key={v.id}
                            href={v.url}
                            className={`group flex items-center justify-between p-2.5 sm:p-3 rounded-xl transition-all ${
                              v.isRecommended
                                ? "bg-zinc-900/90 border border-purple-500/40 hover:bg-purple-950/40"
                                : "hover:bg-zinc-900/80 bg-zinc-900/40 border border-zinc-800/60"
                            }`}
                          >
                            <div className="text-left pr-3">
                              <div className="flex items-center gap-2">
                                <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-purple-300">
                                  {v.label}
                                </p>
                                {v.isRecommended && (
                                  <span className="text-[9px] uppercase font-bold tracking-wider bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">
                                    Recommended
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-2">
                                <span>{v.arch}</span>
                                {v.size && <span className="text-zinc-500 font-mono text-[10px]">• {v.size}</span>}
                              </p>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                              <span className="text-[11px] font-mono font-bold text-zinc-300 uppercase bg-zinc-800 px-2 py-1 rounded border border-zinc-700">
                                {v.ext}
                              </span>
                              <span className="p-1.5 rounded-lg bg-zinc-800 group-hover:bg-purple-600 text-zinc-300 group-hover:text-white transition-colors">
                                <Download className="h-4 w-4" />
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Switch to mobile prompt */}
                  <p className="text-xs text-zinc-500 pt-2">
                    On your phone or looking for staff apps?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setDeviceTab("mobile");
                        closeDropdown();
                      }}
                      className="text-[var(--aura-purple)] font-semibold underline underline-offset-2 hover:opacity-80"
                    >
                      View Google Play &amp; App Store links
                    </button>
                  </p>
                </div>
              )}

              {/* View 2: Mobile Downloads (Shown when on Phone or Mobile tab active) */}
              {deviceTab === "mobile" && (
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-wider font-semibold text-zinc-500 flex items-center gap-2">
                    <span>Mobile App Stores</span>
                    <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                      iOS &amp; Android
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {/* Google Play */}
                    <Link
                      href={DOWNLOAD_CONFIG.mobile.android.url}
                      className={`inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-5 py-3 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5 ${
                        detectedOS === "android"
                          ? "ring-2 ring-emerald-500/60 ring-offset-2 ring-offset-[#FCFBF8]"
                          : ""
                      }`}
                    >
                      <Play className="h-5 w-5 fill-white" />
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
                            {DOWNLOAD_CONFIG.mobile.android.subtext}
                          </p>
                          {detectedOS === "android" && (
                            <span className="text-[9px] uppercase font-bold tracking-wider bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded">
                              Your Phone
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold leading-none mt-0.5">
                          {DOWNLOAD_CONFIG.mobile.android.storeName}
                        </p>
                      </div>
                    </Link>

                    {/* App Store */}
                    <Link
                      href={DOWNLOAD_CONFIG.mobile.ios.url}
                      className={`inline-flex items-center gap-3 rounded-2xl bg-[#18181B] px-5 py-3 text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5 ${
                        detectedOS === "ios"
                          ? "ring-2 ring-purple-500/60 ring-offset-2 ring-offset-[#FCFBF8]"
                          : ""
                      }`}
                    >
                      <Apple className="h-5 w-5 fill-white text-white" />
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[10px] uppercase font-medium tracking-wider text-zinc-400">
                            {DOWNLOAD_CONFIG.mobile.ios.subtext}
                          </p>
                          {detectedOS === "ios" && (
                            <span className="text-[9px] uppercase font-bold tracking-wider bg-purple-500/25 text-purple-300 px-1.5 py-0.2 rounded">
                              Your iPhone
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold leading-none mt-0.5">
                          {DOWNLOAD_CONFIG.mobile.ios.storeName}
                        </p>
                      </div>
                    </Link>
                  </div>

                  {/* Switch to desktop prompt */}
                  <p className="text-xs text-zinc-500 pt-2">
                    Looking for desktop billing for salon counter?{" "}
                    <button
                      type="button"
                      onClick={() => setDeviceTab("desktop")}
                      className="text-[var(--aura-purple)] font-semibold underline underline-offset-2 hover:opacity-80"
                    >
                      View Windows, Mac &amp; Linux downloads
                    </button>
                  </p>
                </div>
              )}

              {/* Security & Offline note */}
              <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>All builds digitally signed. Works offline and syncs automatically with cloud.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Devices Composition Preview */}
          <div className="extreme-split-visual relative flex items-center justify-center lg:justify-end">
            {/* Ambient Background glow */}
            <div className="absolute h-80 w-80 rounded-full bg-[var(--aura-purple)]/15 blur-3xl pointer-events-none" />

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
                  loading="lazy"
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
                  loading="lazy"
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
