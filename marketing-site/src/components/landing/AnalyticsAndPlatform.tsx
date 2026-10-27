"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { AppFrame } from "./AppFrame";
import { LandingDecor } from "./LandingDecor";
import {
  TrendingUp,
  CalendarCheck,
  Receipt,
  Users2,
  Briefcase,
  Boxes,
  Crown,
  Sparkles,
  Scissors,
  Layers,
  IndianRupee,
  Smartphone,
  Building,
  BarChart3,
  Calendar,
  CreditCard,
  UserCheck,
  Megaphone,
  LineChart,
  ArrowUpRight,
} from "lucide-react";

/* ── Scroll Reveal Hook ── */
function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ===================================================================
   SECTION 1: ANALYTICS
   =================================================================== */
function AnalyticsMockup() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");
  const [activeMetric, setActiveMetric] = useState("Gross Revenue");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showExportDetails, setShowExportDetails] = useState(false);
  const [exportStatus, setExportStatus] = useState("Ready to export");
  const [lastExportFormat, setLastExportFormat] = useState("XLSX");
  const metrics = [
    {
      label: "Gross Revenue",
      Icon: TrendingUp,
      color: "text-emerald-600",
      monthly: { value: "₹2,81,560", note: "+18.4% vs last mo", detail: "This Month (1 Aug - 17 Aug)", rows: [["Hair Treatments", "₹1,18,000", "42% revenue share"], ["Facials", "₹86,800", "31% revenue share"], ["Cut & Blowdry", "₹45,440", "16% revenue share"]] },
      yearly: { value: "₹38.4L", note: "+24.8% vs last yr", detail: "FY 2026 performance", rows: [["Hair Treatments", "₹14.2L", "37% annual share"], ["Facials", "₹9.6L", "25% annual share"], ["Retail Add-ons", "₹5.1L", "High margin growth"]] },
    },
    {
      label: "Appointments",
      Icon: CalendarCheck,
      color: "text-[var(--aura-purple)]",
      monthly: { value: "342", note: "94% seat capacity", detail: "Bookings this month", rows: [["Completed", "301", "88% completion"], ["Upcoming", "31", "Next 7 days"], ["No-shows", "10", "2.9% no-show rate"]] },
      yearly: { value: "7,840", note: "91% annual occupancy", detail: "Bookings this year", rows: [["Completed", "6,920", "Across all services"], ["Online bookings", "2,180", "27.8% digital share"], ["No-shows saved", "418", "Reminder automation"]] },
    },
    {
      label: "Average Bill",
      Icon: Receipt,
      color: "text-indigo-600",
      monthly: { value: "₹1,640", note: "+12% ticket upsell", detail: "Average bill value", rows: [["Service avg", "₹1,420", "Core bill value"], ["Retail add-on", "+₹220", "Attach uplift"], ["Top bill", "₹18,500", "Bridal package"]] },
      yearly: { value: "₹1,780", note: "+16% YoY ticket", detail: "Annual average bill", rows: [["Service avg", "₹1,510", "Improved pricing"], ["Retail add-on", "+₹270", "Product push"], ["Package impact", "+₹4.2L", "Prepaid plans"]] },
    },
    {
      label: "Client Retention",
      Icon: Users2,
      color: "text-amber-600",
      monthly: { value: "68.2%", note: "233 returning clients", detail: "Repeat client health", rows: [["Returning clients", "233", "Visited before"], ["New clients", "109", "First-time visits"], ["Win-back", "34", "Recovered clients"]] },
      yearly: { value: "72.5%", note: "2,940 repeat clients", detail: "Annual retention", rows: [["Repeat clients", "2,940", "Strong loyalty"], ["VIP retained", "84%", "Gold members"], ["At-risk saved", "418", "Campaign recovery"]] },
    },
    {
      label: "Staff Utilisation",
      Icon: Briefcase,
      color: "text-[var(--aura-purple)]",
      monthly: { value: "86%", note: "6.8 hrs / stylist", detail: "Team productivity", rows: [["Ananya", "92%", "Top booked stylist"], ["Vikram", "78%", "Needs walk-ins"], ["Riya", "88%", "Therapy capacity"]] },
      yearly: { value: "83%", note: "6.5 hrs / stylist", detail: "Annual utilisation", rows: [["Top stylist", "89%", "Ananya average"], ["Peak month", "94%", "May rush"], ["Training lift", "+11%", "New services"]] },
    },
    {
      label: "Inventory Cost",
      Icon: Boxes,
      color: "text-rose-600",
      monthly: { value: "7.8%", note: "Controlled ratio", detail: "Cost of consumption", rows: [["Hair color", "₹18,400", "Highest usage"], ["Facial kits", "₹9,800", "Stable ratio"], ["Variance", "-₹820", "Audit adjustment"]] },
      yearly: { value: "8.4%", note: "Below 10% target", detail: "Annual inventory cost", rows: [["Total usage", "₹3.22L", "All services"], ["Waste reduced", "14%", "Recipe tracking"], ["Stock-outs", "6", "Down from 22"]] },
    },
    {
      label: "Memberships",
      Icon: Crown,
      color: "text-amber-500",
      monthly: { value: "₹54,000", note: "24 new signups", detail: "Membership performance", rows: [["Gold plans", "14", "₹1.4L pipeline"], ["Wallet reloads", "₹54,000", "Prepaid cash"], ["Renewals", "8", "Due this month"]] },
      yearly: { value: "₹8.6L", note: "312 signups", detail: "Annual membership revenue", rows: [["Active members", "482", "Paid plans"], ["Wallet reserve", "₹14.2L", "Unused balance"], ["Renewal rate", "76%", "Healthy retention"]] },
    },
    {
      label: "Net Profit Est.",
      Icon: Sparkles,
      color: "text-emerald-600",
      monthly: { value: "₹1,12,400", note: "39.9% Net Margin", detail: "Estimated profit", rows: [["Gross revenue", "₹2,81,560", "Before expenses"], ["Direct cost", "₹52,400", "Stock + payouts"], ["Net margin", "39.9%", "Healthy month"]] },
      yearly: { value: "₹13.8L", note: "35.9% Net Margin", detail: "Estimated annual profit", rows: [["Gross revenue", "₹38.4L", "Annualized"], ["Direct cost", "₹8.2L", "Cost controlled"], ["Profit trend", "+21%", "YoY improvement"]] },
    },
  ];
  const active = metrics.find((metric) => metric.label === activeMetric) ?? metrics[0];
  const activeData = active[period];
  const exportOptions = [
    { format: "PDF", label: "GST summary", detail: "Owner-ready printable report" },
    { format: "XLSX", label: "Excel workbook", detail: "Invoices, tax split, payments" },
    { format: "CSV", label: "Tally import", detail: "Line-wise taxable values" },
    { format: "JSON", label: "API export", detail: "Structured audit payload" },
  ];
  const selectExport = (format: string) => {
    setLastExportFormat(format);
    setExportStatus(`${period === "monthly" ? "Monthly" : "Yearly"} GST ${format} download prepared`);
    setShowExportMenu(false);
    setShowExportDetails(true);
  };
  const buildGstReport = () => {
    const rows = [
      ["Period", period === "monthly" ? "Monthly" : "Yearly"],
      ["Metric", activeMetric],
      ["Value", activeData.value],
      ["Note", activeData.note],
      ...activeData.rows.map(([name, value, detail]) => [name, value, detail]),
    ];

    if (lastExportFormat === "JSON") {
      return JSON.stringify({ period, metric: activeMetric, value: activeData.value, note: activeData.note, rows: activeData.rows }, null, 2);
    }

    if (lastExportFormat === "PDF") {
      return `GST Report\n${rows.map((row) => row.join(" - ")).join("\n")}`;
    }

    return rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  };
  const downloadGstReport = () => {
    const report = buildGstReport();
    const extension = lastExportFormat.toLowerCase() === "xlsx" ? "csv" : lastExportFormat.toLowerCase();
    const mime = lastExportFormat === "JSON" ? "application/json" : "text/plain";
    const blob = new Blob([report], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aura-gst-${period}-${activeMetric.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const previewGstReport = () => {
    const report = buildGstReport();
    const escapedReport = report.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char] ?? char));
    const html = `<!doctype html><html><head><title>Aura GST Report Print</title><style>body{font-family:Inter,Arial,sans-serif;margin:32px;color:#17151f}pre{white-space:pre-wrap;border:1px solid #e8e3f5;border-radius:16px;padding:20px;background:#fbf9ff;line-height:1.6}.badge{display:inline-block;background:#ede7ff;color:#6f43e8;border-radius:999px;padding:6px 10px;font-size:12px;font-weight:700}@media print{body{margin:18mm}.badge{color:#17151f;background:#f3f0ff}}</style></head><body><span class="badge">${lastExportFormat} Print Preview</span><h1>Aura GST Report</h1><p>${period === "monthly" ? "Monthly" : "Yearly"} export for ${activeMetric}</p><pre>${escapedReport}</pre><script>window.onload=function(){setTimeout(function(){window.focus();window.print()},300)}</script></body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  };

  return (
    <AppFrame
      title="Performance overview"
      breadcrumb="Reports / Executive pulse"
      activeNav="Reports"
      toolbar={
        <div className="flex items-center gap-1">
          <div className="flex rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] p-0.5">
            {(["monthly", "yearly"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={period === value}
                onClick={() => setPeriod(value)}
                className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold capitalize transition-colors ${period === value ? "bg-[var(--aura-purple)] text-white" : "text-[var(--aura-muted)]"}`}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((open) => !open)}
              className="rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[9px] font-bold text-white"
            >
              Export
            </button>
            {showExportMenu && (
              <div className="absolute right-0 top-full z-30 mt-1 w-48 overflow-hidden rounded-lg border border-[var(--aura-border)]/70 bg-white text-left shadow-lg">
                {exportOptions.map((option) => (
                  <button
                    key={option.format}
                    type="button"
                    onClick={() => selectExport(option.format)}
                    className="flex w-full items-center justify-between gap-2 border-b border-[var(--aura-border)]/60 px-2 py-1.5 text-left last:border-b-0 hover:bg-[var(--aura-lavender)]/40"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[10px] font-bold text-[var(--aura-heading)]">{option.label}</span>
                      <span className="block truncate text-[9px] text-[var(--aura-muted)]">{option.detail}</span>
                    </span>
                    <span className="rounded bg-[var(--aura-lavender)] px-1 py-0.5 text-[8px] font-bold text-[var(--aura-purple)]">{option.format}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {metrics.map(({ label, Icon, color, monthly, yearly }) => {
          const data = period === "monthly" ? monthly : yearly;
          const selected = activeMetric === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveMetric(label)}
              className={`rounded-lg border p-1.5 text-left transition-all ${selected ? "border-[var(--aura-purple)]/30 bg-[var(--aura-lavender)]/30 ring-1 ring-[var(--aura-purple)]/10" : "border-[var(--aura-border)]/60 bg-white hover:border-[var(--aura-purple)]/25"}`}
            >
              <div className="flex items-center justify-between gap-1 text-[var(--aura-muted)]">
                <span className="truncate text-[8px] font-bold uppercase tracking-wider">{label}</span>
                <Icon className={`h-3 w-3 shrink-0 ${color}`} />
              </div>
              <p className={`mt-0.5 truncate text-[13px] font-bold tabular-nums ${label === "Net Profit Est." ? "text-emerald-700" : "text-[var(--aura-heading)]"}`}>{data.value}</p>
              <span className={`block truncate text-[8px] ${data.note.includes("+") || data.note.includes("Margin") || data.note.includes("Controlled") ? "font-semibold text-emerald-600" : "text-[var(--aura-muted)]"}`}>{data.note}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-[10px] font-bold text-[var(--aura-heading)]">{activeMetric} breakdown</span>
          <div className="flex items-center gap-1">
            <span className="rounded bg-[var(--aura-lavender)]/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[var(--aura-purple)]">{period === "monthly" ? "Monthly" : "Yearly"}</span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowExportDetails((open) => !open)}
                className="max-w-[9rem] truncate rounded border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--aura-muted)] transition-colors hover:text-[var(--aura-purple)]"
              >
                {exportStatus}
              </button>
              {showExportDetails && (
                <div className="absolute right-0 top-full z-30 mt-1 w-52 rounded-lg border border-[var(--aura-border)]/70 bg-white p-2 text-left shadow-lg">
                  <p className="text-[10px] font-bold text-[var(--aura-heading)]">Download ready</p>
                  <p className="mt-0.5 text-[9px] text-[var(--aura-muted)]">{period === "monthly" ? "Monthly" : "Yearly"} GST report prepared as {lastExportFormat}.</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-1">
                    <button type="button" onClick={downloadGstReport} className="rounded bg-[var(--aura-purple)] px-1.5 py-1 text-[9px] font-bold text-white">Download</button>
                    <button type="button" onClick={previewGstReport} className="rounded border border-[var(--aura-border)]/70 px-1.5 py-1 text-[9px] font-bold text-[var(--aura-heading)]">Preview</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="space-y-1.5">
          {activeData.rows.map(([name, value, detail], index) => (
            <div key={name} className="flex items-center gap-2 text-[10px]">
              <div className="w-24 shrink-0 sm:w-32">
                <p className="truncate font-semibold text-[var(--aura-heading)]">{name}</p>
                <p className="truncate text-[9px] text-[var(--aura-muted)]">{detail}</p>
              </div>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--aura-lavender)]/70">
                <div className="h-full rounded-full bg-[var(--aura-purple)]" style={{ width: `${85 - index * 22}%` }} />
              </div>
              <span className="w-16 shrink-0 text-right font-bold tabular-nums text-[var(--aura-heading)]">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

/* ===================================================================
   SECTION 2: WHY AURA (6 CARDS)
   =================================================================== */
const WHY_AURA_CARDS = [
  {
    icon: Scissors,
    title: "Salon-first, not generic ERP",
    description: "Every flow is tuned for chair turns, stylist handoffs, service recipes, packages, memberships, and front-desk speed.",
    chips: ["Chair turns", "Recipes", "Front desk"],
    image: "/images/why-aura/salon-first.jpg",
    alt: "Modern salon interior with styling chairs and mirrors",
    live: { status: "Confirmed", label: "Chair 03", detail: "Ananya · 2:30 PM" },
  },
  {
    icon: Layers,
    title: "Appointments, billing, staff, stock. One flow.",
    description: "Online bookings, POS, attendance, commissions, inventory depletion, and reports stay connected without manual double-entry.",
    chips: ["Booking", "POS", "Inventory"],
    image: "/images/why-aura/one-flow.jpg",
    alt: "Salon receptionist helping a client at the front desk",
    live: { status: "UPI paid", label: "INV-1042", detail: "₹1,450 · Card + UPI" },
  },
  {
    icon: IndianRupee,
    title: "Designed for Indian businesses",
    description: "GST-ready invoices, itemized tax splits, dynamic UPI QR at checkout, and WhatsApp reminders built into daily operations.",
    chips: ["GST", "UPI", "WhatsApp"],
    image: "/images/why-aura/india-ready.jpg",
    alt: "Contemporary salon interior in Delhi",
    live: { status: "Ready", label: "GST invoice", detail: "UPI QR generated" },
  },
  {
    icon: Smartphone,
    title: "Simple enough for your team",
    description: "Clear, intuitive touch-friendly workflows that your receptionists and stylists can master in 15 minutes.",
    chips: ["Touch-ready", "15 min", "Staff friendly"],
    image: "/images/why-aura/team-friendly.jpg",
    alt: "Stylist cutting a client's hair in a salon",
    live: { status: "Live", label: "Front desk", detail: "15 min setup" },
  },
  {
    icon: Building,
    title: "Made to grow with you",
    description: "Effortlessly scale from an independent single-outlet boutique to multi-location chains with unified owner controls.",
    chips: ["1 to many", "Owner view", "Branches"],
    image: "/images/why-aura/grow-with-you.jpg",
    alt: "Spacious salon with styling chairs and mirrors",
    live: { status: "Live", label: "2 branches", detail: "Owner view" },
  },
  {
    icon: BarChart3,
    title: "Know what is profitable, every day",
    description: "See margin, staff productivity, repeat visits, and customer lifetime value without waiting for month-end spreadsheets.",
    chips: ["Margin", "Repeat visits", "Live reports"],
    image: "/images/why-aura/profitable.jpg",
    alt: "Stylist finishing a client's hair in a salon",
    live: { status: "Live", label: "Today", detail: "₹1,12,400 · 39.9% margin" },
  },
];

const WHY_AURA_STATS = [
  { value: "15 min", label: "team onboarding" },
  { value: "0%", label: "booking commission" },
  { value: "GST", label: "billing ready" },
  { value: "Multi", label: "branch controls" },
];

const ANALYTICS_CHIPS = ["Revenue pulse", "Staff occupancy", "Client retention", "Margin view"];

/* ===================================================================
   SECTION 3: ONE PLATFORM VISUAL (CUSTOM OPERATING SYSTEM DIAGRAM)
   =================================================================== */
const MODULES = [
  { name: "Appointments", icon: Calendar, pos: "left-[50%] top-[-1%] -translate-x-1/2 -translate-y-1/2" },
  { name: "GST Billing & UPI", icon: CreditCard, pos: "left-[89%] top-[21%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Client CRM", icon: UserCheck, pos: "left-[101%] top-[50%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Staff & Payroll", icon: Briefcase, pos: "left-[87%] top-[82%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Inventory", icon: Boxes, pos: "left-[50%] top-[99%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Memberships", icon: Crown, pos: "left-[13%] top-[82%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Marketing AI", icon: Megaphone, pos: "left-[-1%] top-[50%] -translate-x-1/2 -translate-y-1/2" },
  { name: "Analytics", icon: LineChart, pos: "left-[11%] top-[21%] -translate-x-1/2 -translate-y-1/2" },
];

const PLATFORM_CHIPS = ["Auto inventory", "GST posted", "Commission ready", "Live owner view"];

function OnePlatformVisual() {
  return (
    <div className="relative mx-auto w-full max-w-3xl py-4 md:py-6 lg:max-w-none">
      {/* Desktop Radial Visual */}
      <div className="relative hidden md:block aspect-[16/9] w-full overflow-visible">
        {/* Connected Platform Lines */}
        <div className="absolute inset-0 grid place-items-center pointer-events-none" aria-hidden="true">
          <div className="platform-orbit-glow absolute h-[48%] w-[44%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72),rgba(243,240,255,0.30)_52%,transparent_74%)] blur-xl" />
          <svg className="platform-connection-map absolute inset-0 h-full w-full" viewBox="0 0 1000 562" fill="none" preserveAspectRatio="none">
            <g className="platform-connection-backdrop">
              <path d="M500 281 C500 214 500 140 500 54" />
              <path d="M500 281 C594 214 682 154 790 118" />
              <path d="M500 281 C642 264 746 268 936 281" />
              <path d="M500 281 C610 336 694 416 840 460" />
              <path d="M500 281 C500 348 500 440 500 540" />
              <path d="M500 281 C386 336 288 416 150 460" />
              <path d="M500 281 C360 264 244 268 64 281" />
              <path d="M500 281 C402 214 314 154 112 118" />
            </g>
            <path id="platform-line-appointments" className="platform-connection-line" d="M500 281 C500 214 500 140 500 54" />
            <path id="platform-line-gst" className="platform-connection-line" d="M500 281 C594 214 682 154 790 118" />
            <path id="platform-line-crm" className="platform-connection-line" d="M500 281 C642 264 746 268 936 281" />
            <path id="platform-line-staff" className="platform-connection-line" d="M500 281 C610 336 694 416 840 460" />
            <path id="platform-line-inventory" className="platform-connection-line" d="M500 281 C500 348 500 440 500 540" />
            <path id="platform-line-memberships" className="platform-connection-line" d="M500 281 C386 336 288 416 150 460" />
            <path id="platform-line-marketing" className="platform-connection-line" d="M500 281 C360 264 244 268 64 281" />
            <path id="platform-line-analytics" className="platform-connection-line" d="M500 281 C402 214 314 154 112 118" />
            <circle className="platform-data-particle" r="4">
              <animateMotion dur="5.8s" repeatCount="indefinite" begin="0s">
                <mpath href="#platform-line-gst" />
              </animateMotion>
            </circle>
            <circle className="platform-data-particle platform-data-particle-soft" r="3.4">
              <animateMotion dur="6.8s" repeatCount="indefinite" begin="-2.2s">
                <mpath href="#platform-line-memberships" />
              </animateMotion>
            </circle>
            <circle className="platform-data-particle" r="3.6">
              <animateMotion dur="7.2s" repeatCount="indefinite" begin="-3.4s">
                <mpath href="#platform-line-appointments" />
              </animateMotion>
            </circle>
          </svg>
        </div>

        {/* Center Aura Hub */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="platform-hub-in">
            <img
              src="/logo.png"
              alt="Aura Salon OS"
              className="relative h-44 w-auto object-contain drop-shadow-[0_28px_110px_rgba(45,23,111,0.7)] transition-transform hover:scale-105"
            />
          </div>
        </div>

        {/* Satellite Module Nodes */}
        {MODULES.map((mod, i) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.name}
              className={`absolute z-10 ${mod.pos}`}
            >
              <div className="platform-node-in" style={{ animationDelay: `${420 + i * 85}ms` }}>
                <div className="platform-node-float" style={{ animationDelay: `${i * 180}ms` }}>
                  <div className="flex min-w-[10.5rem] items-center gap-3 rounded-[1.2rem] border border-white/60 bg-white/40 px-4 py-3 shadow-[0_18px_54px_rgba(109,63,209,0.14)] backdrop-blur-xl ring-1 ring-white/45 transition-all hover:border-[var(--aura-purple)]/40 hover:bg-white/55 hover:shadow-[0_26px_70px_rgba(109,63,209,0.20)] hover:-translate-y-0.5">
                    <span className="platform-node-icon grid h-8 w-8 place-items-center rounded-xl bg-[var(--aura-lavender)] text-[var(--aura-purple)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="whitespace-nowrap text-[13px] font-bold text-[var(--aura-heading)]">{mod.name}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Grid Presentation */}
      <div className="md:hidden">
        <div className="mb-6 mx-auto flex justify-center">
          <img
            src="/logo.png"
            alt="Aura Salon OS"
            className="h-36 w-auto object-contain drop-shadow-[0_24px_80px_rgba(45,23,111,0.68)]"
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.name}
                className="flex items-center gap-2 rounded-xl border border-white/50 bg-white/30 p-3 shadow-[0_12px_32px_rgba(109,63,209,0.12)] backdrop-blur-md ring-1 ring-white/35"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--aura-lavender)] text-[var(--aura-purple)]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-[var(--aura-heading)]">{mod.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ===================================================================
   MAIN COMPONENT EXPORT
   =================================================================== */
export function AnalyticsAndPlatform() {
  const { ref: analyticsRef, visible: analyticsVisible } = useReveal();
  const { ref: whyRef, visible: whyVisible } = useReveal();
  const { ref: platformRef, visible: platformVisible } = useReveal();

  return (
    <>
      {/* ── SECTION 1: ANALYTICS ── */}
      <section
        ref={analyticsRef}
        className="relative scroll-mt-24 overflow-visible border-t border-white/70 bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF] pt-24 pb-14 md:pt-32 md:pb-16"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(243,240,255,0.95),transparent_38%),radial-gradient(circle_at_12%_78%,rgba(111,79,216,0.08),transparent_30%)]" />
        </div>
        <LandingDecor variant="warm" />
        <div className="extreme-split-shell">
          <div className="extreme-split extreme-split-reversed">
            <div
              className="extreme-split-text relative"
              style={{
                opacity: analyticsVisible ? 1 : 0,
                transform: analyticsVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.55s ease-out, transform 0.55s ease-out",
              }}
            >
              {/* Person pointing to text content (Female Expert - Prominent Half Card Size) */}
              <div className="pointer-events-none absolute -top-40 sm:-top-52 md:-top-64 lg:-top-72 right-0 sm:right-4 md:right-6 z-20 w-56 sm:w-72 md:w-88 lg:w-[26rem] drop-shadow-[0_20px_35px_rgba(45,23,111,0.22)] select-none">
                <Image
                  src="/images/people/smiling-woman-pointing.png"
                  alt="Aura Salon Expert"
                  width={600}
                  height={360}
                  className="w-full h-auto object-contain"
                  priority={false}
                />
              </div>

              <span className="inline-block text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-2">
                Real-Time Intelligence
              </span>
              <h2 className="text-[clamp(2.15rem,4.4vw,3.35rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--aura-heading)] text-balance">
                Know what&apos;s<br />
                happening before<br />
                you ask.
              </h2>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-[var(--aura-body)] text-pretty">
                Get an instant, unified pulse on revenue, staff occupancy, client retention, and margin directly on your phone or desktop.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {ANALYTICS_CHIPS.map((chip) => (
                  <span key={chip} className="rounded-full border border-white/70 bg-white/45 px-3 py-1.5 text-[11px] font-bold text-[var(--aura-purple)] shadow-[0_10px_28px_rgba(109,63,209,0.10)] backdrop-blur-xl ring-1 ring-white/40">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="extreme-split-visual relative"
              style={{
                opacity: analyticsVisible ? 1 : 0,
                transform: analyticsVisible ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease-out 0.15s, transform 0.6s ease-out 0.15s",
              }}
            >
              {/* Person pointing to visual mockup (Male Expert - Prominent Half Card Size) */}
              <div className="pointer-events-none absolute -top-40 sm:-top-52 md:-top-64 lg:-top-72 right-2 sm:right-6 md:right-10 z-20 w-56 sm:w-72 md:w-88 lg:w-[26rem] drop-shadow-[0_22px_40px_rgba(45,23,111,0.25)] select-none">
                <Image
                  src="/images/people/smiling-man-pointing.png"
                  alt="Aura Salon Expert"
                  width={600}
                  height={360}
                  className="w-full h-auto object-contain transform translate-y-3"
                  priority={false}
                />
              </div>

              <AnalyticsMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WHY AURA (6 CARDS) ── */}
      <section
        ref={whyRef}
        className="relative scroll-mt-24 overflow-hidden border-t border-white/70 bg-[radial-gradient(circle_at_50%_0%,rgba(111,79,216,0.16),transparent_34%),linear-gradient(135deg,#FCFAFF_0%,#F6F1FF_48%,#ECE4FF_100%)] py-12 md:py-16"
      >
        <LandingDecor variant="soft" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-20 mx-auto h-40 max-w-5xl rounded-full bg-white/35 blur-3xl" />
        <Container className="relative z-10">
          <div
            className="mx-auto max-w-3xl text-center mb-7 md:mb-8"
            style={{
              opacity: whyVisible ? 1 : 0,
              transform: whyVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.55s ease-out, transform 0.55s ease-out",
            }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-2">
              The Aura Advantage
            </span>
            <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--aura-heading)] text-balance">
              Why salons choose Aura
            </h2>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--aura-body)] max-w-2xl mx-auto text-pretty">
              Built for beauty teams that need faster counters, cleaner GST billing, commission clarity, and owner-level control without spreadsheet chaos.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {WHY_AURA_STATS.map((stat) => (
                <div key={stat.label} className="why-aura-stat rounded-2xl border border-white/70 bg-white/45 px-3 py-2.5 shadow-[0_14px_40px_rgba(82,58,138,0.07)] backdrop-blur-xl ring-1 ring-white/45">
                  <p className="text-base font-black leading-none tracking-[-0.03em] text-[var(--aura-heading)]">{stat.value}</p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--aura-muted)]">{stat.label}</p>
                </div>
              ))}
              <Link href="/demo" className="why-aura-demo-pulse inline-flex min-h-[3.625rem] items-center justify-center gap-1.5 rounded-2xl bg-[var(--aura-purple)] px-3 text-xs font-black text-white shadow-[0_14px_36px_rgba(111,79,216,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[var(--aura-purple-hover)] sm:text-[13px]">
                Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_AURA_CARDS.map((card, i) => {
              const Icon = card.icon;
              const featured = i === 0;
              return (
                <div
                  key={card.title}
                  className={`why-aura-card group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border shadow-[0_16px_52px_rgba(82,58,138,0.08)] backdrop-blur-xl ring-1 ring-white/50 transition-all duration-300 ${featured ? "border-[var(--aura-purple)]/30 bg-white/68 shadow-[0_20px_72px_rgba(111,79,216,0.15)]" : "border-white/70 bg-white/42"}`}
                  style={{
                    opacity: whyVisible ? 1 : 0,
                    transform: whyVisible ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.5s ease-out ${0.1 + i * 0.05}s, transform 0.5s ease-out ${0.1 + i * 0.05}s`,
                  }}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
                  <div className="pointer-events-none absolute -bottom-16 left-8 z-0 h-28 w-40 rounded-full bg-white/40 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative aspect-[16/9] overflow-hidden bg-[var(--aura-lavender)]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241247]/75 via-[#241247]/15 to-transparent" />
                    {featured && (
                      <span className="absolute left-4 top-4 z-10 inline-flex rounded-full bg-[var(--aura-purple)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-[0_12px_30px_rgba(111,79,216,0.32)]">
                        Best fit
                      </span>
                    )}
                    <div className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-xl border border-white/30 bg-white/18 text-white shadow-[0_12px_28px_rgba(36,18,71,0.24)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-2deg]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="absolute inset-x-3 bottom-3 z-10 flex items-end gap-2">
                      <div className="min-w-0 flex-1 rounded-xl border border-white/20 bg-[#241247]/60 px-2.5 py-2 text-white shadow-[0_12px_30px_rgba(15,9,35,0.28)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_0_3px_rgba(52,211,153,0.18)]" aria-hidden="true" />
                          Live · {card.live.status}
                        </span>
                        <p className="mt-0.5 truncate text-[10px] font-bold">{card.live.label}</p>
                        <p className="truncate text-[9px] text-white/70">{card.live.detail}</p>
                      </div>
                      <Link
                        href="/demo"
                        aria-label={`See ${card.title} live`}
                        className="inline-flex min-h-9 shrink-0 items-center gap-0.5 rounded-lg bg-white/90 px-3 py-2 text-[10px] font-bold text-[var(--aura-purple)] shadow-[0_8px_24px_rgba(36,18,71,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        Open
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="text-base font-black text-[var(--aura-heading)] leading-snug tracking-[-0.02em] md:text-[1.05rem]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--aura-body)]">
                      {card.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {card.chips.map((chip) => (
                        <span key={chip} className="rounded-full border border-[var(--aura-purple)]/10 bg-[var(--aura-lavender)]/70 px-2.5 py-1 text-[10px] font-bold text-[var(--aura-purple)]">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </Container>
      </section>

      {/* ── SECTION 3: ONE CONNECTED PLATFORM VISUAL ── */}
      <section
        ref={platformRef}
        className="relative scroll-mt-24 overflow-visible border-t border-white/70 bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF] pt-24 pb-14 md:flex md:min-h-[calc(100svh-4.25rem)] md:items-center md:pt-32 md:pb-16"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF]" />
        </div>
        <LandingDecor variant="warm" />
        <div className="extreme-split-shell">
          <div className="extreme-split">
            <div
              className="extreme-split-text relative"
              style={{
                opacity: platformVisible ? 1 : 0,
                transform: platformVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.55s ease-out, transform 0.55s ease-out",
              }}
            >
              {/* Person pointing to text content (Female Expert - Prominent Half Card Size) */}
              <div className="pointer-events-none absolute -top-40 sm:-top-52 md:-top-64 lg:-top-72 right-0 sm:right-4 md:right-6 z-20 w-56 sm:w-72 md:w-88 lg:w-[26rem] drop-shadow-[0_20px_35px_rgba(45,23,111,0.22)] select-none">
                <Image
                  src="/images/people/smiling-woman-pointing.png"
                  alt="Aura Salon Expert"
                  width={600}
                  height={360}
                  className="w-full h-auto object-contain"
                  priority={false}
                />
              </div>

              <span className="inline-block text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-2">
                Unified Operating System
              </span>
              <h2 className="text-[clamp(2.35rem,4.8vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--aura-heading)] text-balance">
                One connected brain for your entire business
              </h2>
              <p className="mt-5 text-sm md:text-[1.05rem] leading-relaxed text-[var(--aura-body)] text-pretty">
                Every appointment updates inventory, calculates staff commissions, records GST, and feeds profit analytics automatically.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {PLATFORM_CHIPS.map((chip) => (
                  <span key={chip} className="rounded-full border border-white/70 bg-white/45 px-3 py-1.5 text-[11px] font-bold text-[var(--aura-purple)] shadow-[0_10px_28px_rgba(109,63,209,0.10)] backdrop-blur-xl ring-1 ring-white/40">
                    {chip}
                  </span>
                ))}
              </div>
              <Link href="/demo" className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[var(--aura-radius-btn)] bg-[var(--aura-purple)] px-5 text-sm font-bold text-white shadow-[0_14px_36px_rgba(111,79,216,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[var(--aura-purple-hover)]">
                See connected workflow
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div
              className="extreme-split-visual relative"
              style={{
                opacity: platformVisible ? 1 : 0,
                transform: platformVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.6s ease-out 0.15s, transform 0.6s ease-out 0.15s",
              }}
            >
              {/* Person pointing to visual mockup (Male Expert - Prominent Half Card Size) */}
              <div className="pointer-events-none absolute -top-40 sm:-top-52 md:-top-64 lg:-top-72 right-2 sm:right-6 md:right-10 z-20 w-56 sm:w-72 md:w-88 lg:w-[26rem] drop-shadow-[0_22px_40px_rgba(45,23,111,0.25)] select-none">
                <Image
                  src="/images/people/smiling-man-pointing.png"
                  alt="Aura Salon Expert"
                  width={600}
                  height={360}
                  className="w-full h-auto object-contain transform translate-y-3"
                  priority={false}
                />
              </div>

              <OnePlatformVisual />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
