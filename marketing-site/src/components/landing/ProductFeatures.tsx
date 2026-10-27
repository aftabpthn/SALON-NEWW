"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LandingDecor } from "./LandingDecor";
import {
  Calendar, CheckCircle2, Users, UserPlus, ListChecks, Globe, Bell, RefreshCw,
  Receipt, CreditCard, Percent, Gift, Wallet, ArrowLeftRight, BadgeDollarSign, History,
  User, Heart, Star, StickyNote, Cake, ShoppingBag,
  Fingerprint, CalendarDays, Target, Coins, FileText, BarChart3, Repeat, Shield, ArrowRight,
  Plus, Sparkles, Pencil, Trash2,
} from "lucide-react";
import { AppFrame } from "./AppFrame";
import { DemoToast, FormError, InlineConfirm } from "./DemoFeedback";
import { useDemoToast } from "@/hooks/useDemoToast";

/* ── Scroll Reveal Hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ── Feature Pill ── */
function FeaturePill({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-[var(--aura-purple)] text-white" : "bg-white/70 text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/10"}`}>
        {active ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </>
  );

  return (
    <li>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className={`flex w-full items-center gap-2.5 rounded-full border px-2.5 py-2 text-left text-sm transition-all duration-300 ${active ? "border-[var(--aura-purple)]/20 bg-white/75 text-[var(--aura-purple)] shadow-[0_10px_30px_rgba(109,63,209,0.08)]" : "border-white/55 bg-white/35 text-[var(--aura-body)] hover:border-[var(--aura-purple)]/18 hover:bg-white/60 hover:text-[var(--aura-heading)]"}`}
        >
          {content}
        </button>
      ) : (
        <span className="flex items-center gap-2.5 text-sm text-[var(--aura-body)]">{content}</span>
      )}
    </li>
  );
}

/* ── Real Product Screenshots ── */
const SCREENSHOTS: Record<string, string> = {
  "Real-time calendar": "/media/screenshots/appointments-calendar.png",
  "Staff availability": "/media/screenshots/staff-availability.png",
  "Walk-in management": "/media/screenshots/walk-in.png",
  "Easy rescheduling": "/media/screenshots/reschedule-booking.png",
  Waitlist: "/media/screenshots/waitlist.png",
  "Online booking": "/media/screenshots/dashboard-overview.png",
  "Appointment reminders": "/media/screenshots/appointments-calendar.png",
  "GST invoices": "/media/screenshots/invoice-details.png",
  "Discounts & packages": "/media/screenshots/invoice-return-panel.png",
  Memberships: "/media/screenshots/memberships-overview.png",
  "Multiple payment methods": "/media/screenshots/payment-modes-dashboard.png",
  "Split payments": "/media/screenshots/split-payment-dashboard.png",
  Tips: "/media/screenshots/tip-register-dashboard.png",
  "Refunds & payment history": "/media/screenshots/invoice-action-history.png",
};

function ScreenshotGallery({
  activeFeature = "Real-time calendar",
  features,
}: {
  activeFeature?: string;
  features?: { label: string }[];
}) {
  const src = SCREENSHOTS[activeFeature];
  if (!src) return <CalendarMockup activeFeature={activeFeature} />;
  const list = (features ? features.map((f) => f.label) : Object.keys(SCREENSHOTS)).filter(
    (label) => SCREENSHOTS[label]
  );
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/70 shadow-[0_22px_70px_rgba(82,58,138,0.12)] ring-1 ring-white/60 backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-[var(--aura-border)]/60 bg-white/60 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">
          AuraShine CRM
          <span className="mx-1 text-[var(--aura-muted)]/60">/</span>
          <span className="font-medium text-[var(--aura-muted)]">{activeFeature}</span>
        </span>
        <span className="ml-auto hidden rounded-full bg-[var(--aura-lavender)]/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-purple)] sm:inline">
          Live
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full bg-white">
        <Image
          key={src}
          src={src}
          alt={`AuraShine CRM — ${activeFeature}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-left-top"
          priority={false}
        />
      </div>
      <div className="flex gap-1.5 overflow-x-auto border-t border-[var(--aura-border)]/60 bg-white px-3 py-2.5">
        {list.map((label) => (
          <span
            key={label}
            title={label}
            className={`h-1.5 shrink-0 rounded-full transition-all ${
              SCREENSHOTS[label] === src ? "w-6 bg-[var(--aura-purple)]" : "w-3 bg-[var(--aura-purple)]/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Inline UI Mockups ── */

function CalendarMockup({ activeFeature = "Real-time calendar" }: { activeFeature?: string }) {
  const [activeDay, setActiveDay] = useState(0);
  const panels = {
    "Staff availability": {
      title: "Staff Availability",
      meta: "Live now",
      rows: [
        { time: "10:00", client: "Ananya", service: "4 bookings", stylist: "2 slots free", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
        { time: "11:30", client: "Vikram", service: "On floor", stylist: "1 slot free", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "14:00", client: "Riya", service: "Lunch break", stylist: "Back at 15:00", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
      footer: "Auto-suggests available stylists before booking.",
    },
    "Walk-in management": {
      title: "Walk-in Queue",
      meta: "3 waiting",
      rows: [
        { time: "Now", client: "Amit P.", service: "Haircut", stylist: "Assign Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "+15m", client: "Nisha R.", service: "Threading", stylist: "Assign Riya", color: "bg-sky-50 border-sky-200 text-sky-700" },
        { time: "+30m", client: "Kabir S.", service: "Beard trim", stylist: "Open chair", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
      footer: "Drop-ins get a clear wait time and chair assignment.",
    },
    "Easy rescheduling": {
      title: "Reschedule Assistant",
      meta: "Best matches",
      rows: [
        { time: "12:30", client: "Priya S.", service: "Move from 10:00", stylist: "Same stylist", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
        { time: "15:00", client: "Priya S.", service: "Open slot", stylist: "Ananya", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "18:30", client: "Priya S.", service: "After work", stylist: "Ananya", color: "bg-sky-50 border-sky-200 text-sky-700" },
      ],
      footer: "Move appointments without breaking stylist capacity.",
    },
    Waitlist: {
      title: "Smart Waitlist",
      meta: "Auto-fill gaps",
      rows: [
        { time: "13:00", client: "Sara M.", service: "Hair colour", stylist: "High value", color: "bg-rose-50 border-rose-200 text-rose-700" },
        { time: "16:00", client: "Dev K.", service: "Beard trim", stylist: "Flexible", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "18:00", client: "Maya D.", service: "Root touch-up", stylist: "Confirming", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
      footer: "Cancelled slots can be filled before revenue is lost.",
    },
    "Online booking": {
      title: "Online Bookings",
      meta: "Synced instantly",
      rows: [
        { time: "09:45", client: "Website", service: "Hair spa booked", stylist: "Riya", color: "bg-sky-50 border-sky-200 text-sky-700" },
        { time: "12:15", client: "Instagram", service: "Blowdry booked", stylist: "Ananya", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
        { time: "17:30", client: "Google", service: "Beard styling", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
      ],
      footer: "Public booking slots stay aligned with salon capacity.",
    },
    "Appointment reminders": {
      title: "Reminder Queue",
      meta: "WhatsApp ready",
      rows: [
        { time: "T-24h", client: "Priya S.", service: "Reminder sent", stylist: "Confirmed", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "T-3h", client: "Rahul M.", service: "Follow-up", stylist: "Pending reply", color: "bg-amber-50 border-amber-200 text-amber-700" },
        { time: "T-30m", client: "Meera K.", service: "Arrival ping", stylist: "Scheduled", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
      ],
      footer: "Reduce no-shows with automated client nudges.",
    },
  };
  const days = [
    {
      label: "Mon",
      date: "Aug 17, 2026",
      slots: [
        { time: "10:00", client: "Priya S.", service: "Haircut & Blowdry", stylist: "Ananya", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
        { time: "11:30", client: "Rahul M.", service: "Beard Trim", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "14:00", client: "Meera K.", service: "Keratin Treatment", stylist: "Ananya", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
    },
    {
      label: "Tue",
      date: "Aug 18, 2026",
      slots: [
        { time: "09:30", client: "Neha R.", service: "Hair Spa", stylist: "Riya", color: "bg-sky-50 border-sky-200 text-sky-700" },
        { time: "12:00", client: "Aarav P.", service: "Kids Cut", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "16:15", client: "Isha B.", service: "Global Colour", stylist: "Ananya", color: "bg-rose-50 border-rose-200 text-rose-700" },
      ],
    },
    {
      label: "Wed",
      date: "Aug 19, 2026",
      slots: [
        { time: "10:30", client: "Kabir S.", service: "Beard Styling", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "13:00", client: "Tanvi L.", service: "Facial Cleanup", stylist: "Riya", color: "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700" },
        { time: "17:00", client: "Sara M.", service: "Smoothening", stylist: "Ananya", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
    },
    {
      label: "Thu",
      date: "Aug 20, 2026",
      slots: [
        { time: "11:00", client: "Rohan G.", service: "Haircut", stylist: "Vikram", color: "bg-slate-50 border-slate-200 text-slate-700" },
        { time: "15:30", client: "Kavya N.", service: "Manicure", stylist: "Riya", color: "bg-pink-50 border-pink-200 text-pink-700" },
        { time: "18:00", client: "Diya A.", service: "Party Makeup", stylist: "Ananya", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
      ],
    },
    {
      label: "Fri",
      date: "Aug 21, 2026",
      slots: [
        { time: "09:45", client: "Maya D.", service: "Root Touch-up", stylist: "Ananya", color: "bg-rose-50 border-rose-200 text-rose-700" },
        { time: "12:45", client: "Dev K.", service: "Beard Trim", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "19:00", client: "Zara F.", service: "Blowdry", stylist: "Riya", color: "bg-sky-50 border-sky-200 text-sky-700" },
      ],
    },
    {
      label: "Sat",
      date: "Aug 22, 2026",
      slots: [
        { time: "10:15", client: "Anika J.", service: "Bridal Trial", stylist: "Ananya", color: "bg-[var(--aura-purple)]/10 border-[var(--aura-purple)]/20 text-[var(--aura-purple)]" },
        { time: "13:30", client: "Vir M.", service: "Haircut & Beard", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "17:45", client: "Pooja C.", service: "Nail Art", stylist: "Riya", color: "bg-pink-50 border-pink-200 text-pink-700" },
      ],
    },
    {
      label: "Sun",
      date: "Aug 23, 2026",
      slots: [
        { time: "11:30", client: "Naina V.", service: "Brunch Blowout", stylist: "Riya", color: "bg-sky-50 border-sky-200 text-sky-700" },
        { time: "14:30", client: "Samar Q.", service: "Cleanup & Trim", stylist: "Vikram", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
        { time: "18:15", client: "Tara H.", service: "Hair Colour", stylist: "Ananya", color: "bg-amber-50 border-amber-200 text-amber-700" },
      ],
    },
  ];
  const selectedDay = days[activeDay];
  const panel = panels[activeFeature as keyof typeof panels];

  if (panel) {
    return (
      <div className="min-h-[332px] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/45 shadow-[0_22px_70px_rgba(82,58,138,0.10)] backdrop-blur-xl ring-1 ring-white/50">
        <div className="flex items-center justify-between border-b border-white/45 bg-white/25 px-5 py-3">
          <span className="text-xs font-semibold text-[var(--aura-heading)]">{panel.title}</span>
          <span className="text-xs text-[var(--aura-muted)]">{panel.meta}</span>
        </div>
        <div className="space-y-2 p-4">
          {panel.rows.map((s) => (
            <div key={`${panel.title}-${s.time}-${s.client}`} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${s.color}`}>
              <span className="w-10 shrink-0 text-xs font-bold tabular-nums">{s.time}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{s.client}</p>
                <p className="truncate text-[10px] opacity-70">{s.service} · {s.stylist}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--aura-border)] px-3 py-3">
            <Calendar className="h-3.5 w-3.5 text-[var(--aura-muted)]" />
            <span className="text-[11px] text-[var(--aura-muted)]">{panel.footer}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[332px] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/45 shadow-[0_22px_70px_rgba(82,58,138,0.10)] backdrop-blur-xl ring-1 ring-white/50">
      <div className="flex items-center justify-between border-b border-white/45 bg-white/25 px-5 py-3">
        <span className="text-xs font-semibold text-[var(--aura-heading)]">Today&apos;s Schedule</span>
        <span className="text-xs text-[var(--aura-muted)]">{selectedDay.date}</span>
      </div>
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-white/45 bg-white/20">
        {days.map((day, i) => (
          <button
            key={day.label}
            type="button"
            onClick={() => setActiveDay(i)}
            className={`px-1 py-2 text-center text-[10px] font-semibold transition-colors ${i === activeDay ? "bg-[var(--aura-lavender)] text-[var(--aura-purple)]" : "text-[var(--aura-muted)] hover:bg-[var(--aura-lavender)]/50 hover:text-[var(--aura-purple)]"}`}
          >
            {day.label}
          </button>
        ))}
      </div>
      {/* Appointments */}
      <div className="space-y-2 p-4">
        {selectedDay.slots.map((s) => (
          <div key={`${selectedDay.label}-${s.time}`} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${s.color}`}>
            <span className="text-xs font-bold tabular-nums">{s.time}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{s.client}</p>
              <p className="truncate text-[10px] opacity-70">{s.service} · {s.stylist}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--aura-border)] px-3 py-2.5">
          <UserPlus className="h-3.5 w-3.5 text-[var(--aura-muted)]" />
          <span className="text-[11px] text-[var(--aura-muted)]">Walk-in slot available</span>
        </div>
      </div>
    </div>
  );
}

function POSMockup({ activeFeature = "GST invoices" }: { activeFeature?: string }) {
  const [paymentMode, setPaymentMode] = useState("UPI");
  const items = [
    { name: "Haircut & Styling", qty: 1, price: 1200 },
    { name: "Hair Spa Treatment", qty: 1, price: 2800 },
    { name: "Beard Trim", qty: 1, price: 600 },
  ];
  const paymentModes = [
    { label: "UPI", detail: "QR ready", accent: "from-[var(--aura-purple)] to-violet-500", icon: "QR" },
    { label: "Cash", detail: "Change due", accent: "from-emerald-500 to-teal-500", icon: "₹" },
    { label: "Card", detail: "Tap to pay", accent: "from-slate-800 to-slate-600", icon: "NFC" },
  ];
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;
  const activePayment = paymentModes.find((mode) => mode.label === paymentMode) ?? paymentModes[0];
  const panels = {
    "GST invoices": {
      title: "GST Invoice Preview",
      meta: "Auto compliant",
      summary: "Invoice #AUR-2084",
      rows: [
        ["Taxable value", `₹${subtotal.toLocaleString("en-IN")}`, "Services grouped by GST rate"],
        ["CGST + SGST", `₹${gst.toLocaleString("en-IN")}`, "18% calculated automatically"],
        ["Receipt status", "Ready", "Customer copy + salon copy"],
      ],
      accent: "from-emerald-500 to-teal-500",
      footer: "GST breakup, invoice number and receipt format stay ready at checkout.",
    },
    "Discounts & packages": {
      title: "Smart Discount Rules",
      meta: "Protected margins",
      summary: "Package: Hair Spa Saver",
      rows: [
        ["Eligible offer", "15% off", "Only on selected services"],
        ["Manager approval", "Required", "Above configured limit"],
        ["Margin after discount", "62%", "Shown before billing"],
      ],
      accent: "from-violet-500 to-fuchsia-500",
      footer: "Offers apply cleanly without staff giving random discounts.",
    },
    Memberships: {
      title: "Membership Wallet",
      meta: "Gold active",
      summary: "Priya Sharma",
      rows: [
        ["Wallet balance", "₹2,450", "Can be used today"],
        ["Member benefit", "10% off", "Auto-applied on services"],
        ["Renewal prompt", "Due in 18 days", "Shown before payment"],
      ],
      accent: "from-amber-500 to-orange-500",
      footer: "Membership usage, balance and renewal prompts appear inside billing.",
    },
    "Multiple payment methods": {
      title: "Payment Router",
      meta: `${activePayment.label} live`,
      summary: `${activePayment.label} selected`,
      rows: [
        ["Bill amount", `₹${total.toLocaleString("en-IN")}`, activePayment.detail],
        ["Payment link", "Ready", "UPI, card and cash tracked"],
        ["Receipt sync", "Instant", "Marked paid after confirmation"],
      ],
      accent: activePayment.accent,
      footer: "Switch UPI, cash or card without changing the final bill.",
    },
    "Split payments": {
      title: "Split Payment Plan",
      meta: "Balanced",
      summary: `Total ₹${total.toLocaleString("en-IN")}`,
      rows: [
        ["UPI", "₹3,000", "Customer paid online"],
        ["Cash", "₹1,500", "Collected at counter"],
        ["Card", `₹${(total - 4500).toLocaleString("en-IN")}`, "Pending tap"],
      ],
      accent: "from-sky-500 to-blue-600",
      footer: "Multiple tenders reconcile into one clean receipt.",
    },
    Tips: {
      title: "Tip Allocation",
      meta: "Staff linked",
      summary: "Tip added: ₹350",
      rows: [
        ["Ananya", "₹250", "Haircut & styling"],
        ["Riya", "₹100", "Spa support"],
        ["Payroll sync", "Ready", "Included in staff payout"],
      ],
      accent: "from-pink-500 to-rose-500",
      footer: "Tips are captured with the bill and mapped to the right team member.",
    },
    "Refunds & payment history": {
      title: "Payment History",
      meta: "Audit safe",
      summary: "Last 3 actions",
      rows: [
        ["Aug 19", "₹5,428 paid", "Card · receipt sent"],
        ["Aug 12", "₹600 refunded", "Manager approved"],
        ["Aug 05", "₹2,800 paid", "UPI · settled"],
      ],
      accent: "from-slate-700 to-slate-500",
      footer: "Refunds and payment changes stay attached to the original bill.",
    },
  };
  const panel = panels[activeFeature as keyof typeof panels] ?? panels["GST invoices"];

  if (activeFeature !== "Multiple payment methods") {
    return (
      <div className="min-h-[462px] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/45 shadow-[0_22px_70px_rgba(82,58,138,0.10)] backdrop-blur-xl ring-1 ring-white/50">
        <div className="flex items-center justify-between border-b border-white/45 bg-white/25 px-5 py-3">
          <span className="text-xs font-semibold text-[var(--aura-heading)]">{panel.title}</span>
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">{panel.meta}</span>
        </div>
        <div className="space-y-3 p-4">
          <div className={`rounded-2xl bg-gradient-to-r ${panel.accent} p-4 text-white shadow-lg shadow-[var(--aura-purple)]/10`}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/70">Smart billing card</p>
            <p className="mt-1 text-lg font-bold">{panel.summary}</p>
          </div>
          {panel.rows.map(([label, value, detail]) => (
            <div key={label} className="flex items-center justify-between rounded-xl border border-white/45 bg-white/25 px-3 py-3 backdrop-blur-sm">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--aura-heading)]">{label}</p>
                <p className="truncate text-[10px] text-[var(--aura-muted)]">{detail}</p>
              </div>
              <span className="shrink-0 text-xs font-bold text-[var(--aura-heading)] tabular-nums">{value}</span>
            </div>
          ))}
          <div className="rounded-xl border border-dashed border-[var(--aura-border)] px-3 py-3 text-[11px] text-[var(--aura-muted)]">
            {panel.footer}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[462px] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/45 shadow-[0_22px_70px_rgba(82,58,138,0.10)] backdrop-blur-xl ring-1 ring-white/50">
      <div className="flex items-center justify-between border-b border-white/45 bg-white/25 px-5 py-3">
        <span className="text-xs font-semibold text-[var(--aura-heading)]">Express Checkout</span>
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">GST Ready</span>
      </div>
      <div className="p-4 space-y-2">
        {items.map((item) => (
          <div key={item.name} className="flex items-center justify-between rounded-lg bg-white/25 px-3 py-2.5 backdrop-blur-sm">
            <div>
              <p className="text-xs font-semibold text-[var(--aura-heading)]">{item.name}</p>
              <p className="text-[10px] text-[var(--aura-muted)]">Qty: {item.qty}</p>
            </div>
            <span className="text-xs font-bold text-[var(--aura-heading)] tabular-nums">₹{item.price.toLocaleString("en-IN")}</span>
          </div>
        ))}
        <div className="mt-3 space-y-1.5 border-t border-[var(--aura-border)] pt-3 text-xs">
          <div className="flex justify-between text-[var(--aura-body)]"><span>Subtotal</span><span className="tabular-nums">₹{subtotal.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between text-[var(--aura-body)]"><span>GST (18%)</span><span className="tabular-nums">₹{gst.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between font-bold text-[var(--aura-heading)] text-sm pt-1"><span>Total</span><span className="tabular-nums">₹{total.toLocaleString("en-IN")}</span></div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {paymentModes.map((mode) => {
            const selected = mode.label === activePayment.label;
            return (
              <button
                key={mode.label}
                type="button"
                onClick={() => setPaymentMode(mode.label)}
                className={`rounded-lg border px-2 py-2 text-center text-[11px] font-semibold transition-all ${selected ? `border-transparent bg-gradient-to-r ${mode.accent} text-white shadow-md shadow-[var(--aura-purple)]/15` : "border-[var(--aura-border)] text-[var(--aura-heading)] hover:border-[var(--aura-purple)]/30 hover:bg-[var(--aura-lavender)]/50"}`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
        <div className={`mt-2 flex items-center justify-between rounded-2xl bg-gradient-to-r ${activePayment.accent} p-3 text-white shadow-lg shadow-[var(--aura-purple)]/10`}>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 text-[10px] font-black ring-1 ring-white/25">{activePayment.icon}</span>
            <div>
              <p className="text-xs font-bold">{activePayment.label} selected</p>
              <p className="text-[10px] text-white/75">{activePayment.detail} · ₹{total.toLocaleString("en-IN")}</p>
            </div>
          </div>
          <span className="rounded-full bg-white/20 px-2 py-1 text-[9px] font-bold ring-1 ring-white/25">Live</span>
        </div>
      </div>
    </div>
  );
}

type ClientVisit = {
  id: string;
  date: string;
  service: string;
  stylist: string;
  amount: number;
};

type ClientNote = {
  id: string;
  text: string;
};

type WalletEntry = {
  id: string;
  label: string;
  amount: number;
  type: "credit" | "redeem";
  date: string;
};

type DemoClient = {
  id: string;
  name: string;
  phone: string;
  memberSince: string;
  location: string;
  preferredStylist: string;
  birthday: string;
  tags: string[];
  totalVisits: number;
  lifetimeSpend: number;
  lastVisitDays: number;
  visits: ClientVisit[];
  notes: ClientNote[];
  walletBalance: number;
  points: number;
  wallet: WalletEntry[];
};

type ClientDraft = {
  name: string;
  phone: string;
  location: string;
  preferredStylist: string;
  birthday: string;
  tags: string;
};

type VisitDraft = {
  service: string;
  date: string;
  stylist: string;
  amount: string;
};

type ClientPanel = {
  title: string;
  meta: string;
  summary: string;
  rows: [string, string, string][];
  accent: string;
  footer: string;
};

const clientSeed: DemoClient[] = [
  {
    id: "#1042",
    name: "Priya Sharma",
    phone: "98200 11223",
    memberSince: "Jan 2024",
    location: "Mumbai",
    preferredStylist: "Ananya K.",
    birthday: "Mar 15",
    tags: ["Keratin Regular", "Gold Member"],
    totalVisits: 32,
    lifetimeSpend: 46400,
    lastVisitDays: 12,
    visits: [
      { id: "c1v1", date: "Aug 5", service: "Haircut & Blowdry", stylist: "Ananya K.", amount: 1200 },
      { id: "c1v2", date: "Jul 18", service: "Keratin Treatment", stylist: "Ananya K.", amount: 4500 },
      { id: "c1v3", date: "Jun 30", service: "Hair Spa + Cut", stylist: "Riya P.", amount: 2800 },
    ],
    notes: [
      { id: "c1n1", text: "No ammonia colour — sensitive scalp." },
      { id: "c1n2", text: "Prefers quiet appointments; green tea, no sugar." },
    ],
    walletBalance: 2450,
    points: 1280,
    wallet: [
      { id: "c1w1", label: "Gold member top-up", amount: 3000, type: "credit", date: "Jul 18" },
      { id: "c1w2", label: "Hair spa redemption", amount: 550, type: "redeem", date: "Jun 30" },
    ],
  },
  {
    id: "#1188",
    name: "Aisha Mehta",
    phone: "98670 44551",
    memberSince: "May 2023",
    location: "Bandra",
    preferredStylist: "Riya P.",
    birthday: "",
    tags: ["Colour Client", "VIP"],
    totalVisits: 46,
    lifetimeSpend: 96600,
    lastVisitDays: 4,
    visits: [
      { id: "c2v1", date: "Aug 9", service: "Global Colour", stylist: "Riya P.", amount: 5800 },
      { id: "c2v2", date: "Jul 28", service: "Hair Spa", stylist: "Ananya K.", amount: 2200 },
      { id: "c2v3", date: "Jul 6", service: "Root Touch-up", stylist: "Riya P.", amount: 2900 },
    ],
    notes: [
      { id: "c2n1", text: "Colour formula saved in profile." },
      { id: "c2n2", text: "Loves a blowdry finish for events." },
    ],
    walletBalance: 850,
    points: 620,
    wallet: [
      { id: "c2w1", label: "Prepaid wallet credit", amount: 2000, type: "credit", date: "Jul 6" },
      { id: "c2w2", label: "Global colour payment", amount: 1150, type: "redeem", date: "Aug 9" },
    ],
  },
  {
    id: "#1205",
    name: "Rahul Gupta",
    phone: "99300 77812",
    memberSince: "Sep 2024",
    location: "Powai",
    preferredStylist: "Vikram S.",
    birthday: "",
    tags: ["Beard Plan", "Prepaid"],
    totalVisits: 18,
    lifetimeSpend: 14040,
    lastVisitDays: 7,
    visits: [
      { id: "c3v1", date: "Aug 10", service: "Haircut & Beard", stylist: "Vikram S.", amount: 1100 },
      { id: "c3v2", date: "Jul 31", service: "Beard Styling", stylist: "Vikram S.", amount: 650 },
      { id: "c3v3", date: "Jul 16", service: "Haircut", stylist: "Vikram S.", amount: 850 },
    ],
    notes: [
      { id: "c3n1", text: "Evening slots after 7pm work best." },
      { id: "c3n2", text: "Prefers scissor cut, no clipper on sides." },
    ],
    walletBalance: 0,
    points: 210,
    wallet: [],
  },
  {
    id: "#1261",
    name: "Naina Kapoor",
    phone: "98211 90334",
    memberSince: "Nov 2022",
    location: "Juhu",
    preferredStylist: "Ananya K.",
    birthday: "Nov 2",
    tags: ["Bridal Lead", "Platinum"],
    totalVisits: 61,
    lifetimeSpend: 198250,
    lastVisitDays: 2,
    visits: [
      { id: "c4v1", date: "Aug 12", service: "Bridal Trial", stylist: "Ananya K.", amount: 8500 },
      { id: "c4v2", date: "Aug 1", service: "Party Makeup", stylist: "Riya P.", amount: 4200 },
      { id: "c4v3", date: "Jul 20", service: "Nail Art", stylist: "Meera J.", amount: 1600 },
    ],
    notes: [
      { id: "c4n1", text: "Bridal trial booked for Nov 12." },
      { id: "c4n2", text: "Loves bold nail art; books with Ananya." },
    ],
    walletBalance: 5400,
    points: 2240,
    wallet: [
      { id: "c4w1", label: "Platinum wallet credit", amount: 6000, type: "credit", date: "Jul 20" },
      { id: "c4w2", label: "Nail art redemption", amount: 600, type: "redeem", date: "Aug 12" },
    ],
  },
  {
    id: "#1309",
    name: "Dev Malhotra",
    phone: "97690 22318",
    memberSince: "Feb 2025",
    location: "Andheri",
    preferredStylist: "Vikram S.",
    birthday: "",
    tags: ["Walk-in Converted", "Silver"],
    totalVisits: 11,
    lifetimeSpend: 10120,
    lastVisitDays: 15,
    visits: [
      { id: "c5v1", date: "Aug 3", service: "Cleanup & Trim", stylist: "Vikram S.", amount: 950 },
      { id: "c5v2", date: "Jul 21", service: "Haircut", stylist: "Vikram S.", amount: 850 },
      { id: "c5v3", date: "Jul 4", service: "Beard Trim", stylist: "Vikram S.", amount: 600 },
    ],
    notes: [
      { id: "c5n1", text: "WhatsApp reminders only." },
      { id: "c5n2", text: "Prefers a short back-and-sides." },
    ],
    walletBalance: 0,
    points: 90,
    wallet: [],
  },
];

function clientTagsFor(profile: DemoClient) {
  const tags = [...profile.tags];
  if (profile.preferredStylist) tags.push(`Prefers ${profile.preferredStylist}`);
  if (profile.birthday) tags.push(`Birthday: ${profile.birthday}`);
  if (profile.walletBalance > 0) tags.push(`Wallet: ₹${profile.walletBalance.toLocaleString("en-IN")}`);
  return Array.from(new Set(tags)).slice(0, 5);
}

function buildClientPanel(feature: string, profile: DemoClient): ClientPanel | null {
  const visits = profile.visits;
  if (feature === "Favourite services") {
    const counts = new Map<string, { count: number; total: number }>();
    visits.forEach((visit) => {
      const current = counts.get(visit.service) ?? { count: 0, total: 0 };
      counts.set(visit.service, { count: current.count + 1, total: current.total + visit.amount });
    });
    const rows = [...counts.entries()]
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 3)
      .map(([service, data]): [string, string, string] => [
        service,
        `${data.count} visit${data.count === 1 ? "" : "s"}`,
        `₹${Math.round(data.total / data.count).toLocaleString("en-IN")} average ticket`,
      ]);
    return {
      title: "Favourite Services",
      meta: "Auto detected",
      summary: rows.length > 0 ? `${profile.name} books ${rows[0][0]} most` : "No visit history yet",
      rows: rows.length > 0 ? rows : [["No visits yet", "—", "Add a visit from the profile"]],
      accent: "from-pink-500 to-rose-500",
      footer: "Reception can recommend the right service before the client asks.",
    };
  }
  if (feature === "Preferred stylist") {
    const counts = new Map<string, number>();
    visits.forEach((visit) => counts.set(visit.stylist, (counts.get(visit.stylist) ?? 0) + 1));
    const rows = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([stylist, count]): [string, string, string] => [
        stylist,
        `${Math.round((count / Math.max(visits.length, 1)) * 100)}% bookings`,
        "Repeat client history",
      ]);
    if (profile.preferredStylist && !counts.has(profile.preferredStylist)) {
      rows.unshift([profile.preferredStylist, "Preferred", "Set by staff"]);
    }
    return {
      title: "Preferred Stylist",
      meta: "Best match",
      summary: profile.preferredStylist ? `${profile.preferredStylist} preferred` : "No stylist preference yet",
      rows: rows.length > 0 ? rows : [["Not set", "—", "Edit the client to add a preference"]],
      accent: "from-violet-500 to-indigo-500",
      footer: "Booking screen can prioritize the stylist the client trusts most.",
    };
  }
  if (feature === "Notes & preferences") {
    const rows = profile.notes.slice(0, 3).map((note): [string, string, string] => [note.text, "Saved", "Visible to staff"]);
    return {
      title: "Notes & Preferences",
      meta: `${profile.notes.length} saved`,
      summary: profile.notes[0]?.text ?? "No preferences saved yet",
      rows: rows.length > 0 ? rows : [["No notes yet", "—", "Add one from the Notes tab"]],
      accent: "from-sky-500 to-cyan-500",
      footer: "Every staff member sees the same preferences before service starts.",
    };
  }
  if (feature === "Birthdays") {
    return {
      title: "Birthday Campaign",
      meta: profile.birthday || "Not set",
      summary: profile.birthday ? `${profile.name}'s birthday is ${profile.birthday}` : "Add a birthday to start reminders",
      rows: [
        ["Birthday", profile.birthday || "Not set", "Used for birthday offers"],
        ["Offer", profile.birthday ? "₹500 voucher" : "Not scheduled", "Valid birthday week"],
        ["Channel", "WhatsApp", "Send 3 days before"],
      ],
      accent: "from-amber-500 to-orange-500",
      footer: "Birthday reminders become repeat bookings without manual follow-up.",
    };
  }
  if (feature === "Wallet & points") {
    return {
      title: "Wallet & Points",
      meta: profile.tags[profile.tags.length - 1] ?? "Client",
      summary: `₹${profile.walletBalance.toLocaleString("en-IN")} wallet balance`,
      rows: [
        ["Wallet balance", `₹${profile.walletBalance.toLocaleString("en-IN")}`, "Usable at checkout"],
        ["Reward points", profile.points.toLocaleString("en-IN"), `Worth ₹${Math.round(profile.points / 2).toLocaleString("en-IN")}`],
        ["Last activity", profile.wallet[0]?.label ?? "No activity", profile.wallet[0]?.date ?? "—"],
      ],
      accent: "from-emerald-500 to-teal-500",
      footer: "Wallet, points and prepaid services stay visible during booking and billing.",
    };
  }
  if (feature === "Average spend") {
    const average = profile.totalVisits > 0 ? Math.round(profile.lifetimeSpend / profile.totalVisits) : 0;
    const highest = visits.length > 0
      ? visits.reduce((top, visit) => (visit.amount > top.amount ? visit : top))
      : null;
    return {
      title: "Average Spend",
      meta: "Client value",
      summary: `₹${average.toLocaleString("en-IN")} average ticket`,
      rows: [
        ["Average ticket", `₹${average.toLocaleString("en-IN")}`, `${profile.totalVisits} visits logged`],
        ["Highest bill", highest ? `₹${highest.amount.toLocaleString("en-IN")}` : "—", highest?.service ?? "No visits yet"],
        ["Lifetime value", `₹${profile.lifetimeSpend.toLocaleString("en-IN")}`, "Across all recorded visits"],
      ],
      accent: "from-slate-700 to-slate-500",
      footer: "Staff can personalize recommendations without guessing spend capacity.",
    };
  }
  return null;
}

function ClientMockup({ activeFeature = "Visit history", onFeatureChange }: { activeFeature?: string; onFeatureChange?: (feature: string) => void }) {
  const [clients, setClients] = useState<DemoClient[]>(clientSeed);
  const [activeClientIndex, setActiveClientIndex] = useState(0);
  const clientTrackRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"Overview" | "Visits" | "Notes" | "Wallet">("Overview");
  const [clientFormMode, setClientFormMode] = useState<"create" | "edit" | null>(null);
  const [clientDraft, setClientDraft] = useState<ClientDraft>({
    name: "",
    phone: "",
    location: "",
    preferredStylist: "",
    birthday: "",
    tags: "",
  });
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [confirmDeleteClient, setConfirmDeleteClient] = useState(false);
  const [visitFormMode, setVisitFormMode] = useState<"create" | "edit" | null>(null);
  const [editingVisitId, setEditingVisitId] = useState<string | null>(null);
  const [visitDraft, setVisitDraft] = useState<VisitDraft>({ service: "", date: "", stylist: "", amount: "" });
  const [visitErrors, setVisitErrors] = useState<Record<string, string>>({});
  const [confirmVisitId, setConfirmVisitId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteError, setNoteError] = useState("");
  const [confirmNoteId, setConfirmNoteId] = useState<string | null>(null);
  const [walletDraft, setWalletDraft] = useState<{ type: "credit" | "redeem"; amount: string; label: string }>({
    type: "credit",
    amount: "",
    label: "",
  });
  const [walletError, setWalletError] = useState("");
  const { toast, notify } = useDemoToast();
  const currentIndex = Math.min(activeClientIndex, Math.max(0, clients.length - 1));
  const client = clients[currentIndex] ?? null;
  const panel = client ? buildClientPanel(activeFeature, client) : null;

  useEffect(() => {
    const track = clientTrackRef.current;
    if (!track) return;
    const card = track.children[currentIndex] as HTMLElement | undefined;
    track.scrollTo({ left: card?.offsetLeft ?? 0, behavior: "smooth" });
  }, [currentIndex, clients.length]);

  const scrollToClient = (index: number) => {
    if (clients.length === 0) return;
    setActiveClientIndex((index + clients.length) % clients.length);
    setActiveTab("Overview");
  };

  const handleClientScroll = () => {
    const track = clientTrackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    if (nearest !== activeClientIndex) {
      setActiveClientIndex(nearest);
      setActiveTab("Overview");
    }
  };

  const updateClient = (clientId: string, updater: (current: DemoClient) => DemoClient) => {
    setClients((current) => current.map((item) => (item.id === clientId ? updater(item) : item)));
  };

  const startClientCreate = () => {
    setClientDraft({ name: "", phone: "", location: "", preferredStylist: "", birthday: "", tags: "" });
    setClientErrors({});
    setConfirmDeleteClient(false);
    setClientFormMode("create");
  };

  const startClientEdit = (target: DemoClient | null = client) => {
    if (!target) return;
    setActiveTab("Overview");
    setClientDraft({
      name: target.name,
      phone: target.phone,
      location: target.location,
      preferredStylist: target.preferredStylist,
      birthday: target.birthday,
      tags: target.tags.join(", "),
    });
    setClientErrors({});
    setConfirmDeleteClient(false);
    setClientFormMode("edit");
  };

  const saveClient = () => {
    const nextErrors: Record<string, string> = {};
    if (!clientDraft.name.trim()) nextErrors.name = "Name is required.";
    if (clientDraft.phone.trim() && !/^[0-9+\-\s]{7,15}$/.test(clientDraft.phone.trim())) {
      nextErrors.phone = "Use 7–15 digits.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setClientErrors(nextErrors);
      return;
    }

    const tags = clientDraft.tags.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 4);
    if (clientFormMode === "create") {
      const created: DemoClient = {
        id: `#${String(1400 + clients.length + 1).padStart(4, "0")}`,
        name: clientDraft.name.trim(),
        phone: clientDraft.phone.trim(),
        memberSince: new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" }).format(new Date()),
        location: clientDraft.location.trim() || "Mumbai",
        preferredStylist: clientDraft.preferredStylist.trim(),
        birthday: clientDraft.birthday.trim(),
        tags,
        totalVisits: 0,
        lifetimeSpend: 0,
        lastVisitDays: 0,
        visits: [],
        notes: [],
        walletBalance: 0,
        points: 0,
        wallet: [],
      };
      setClients((current) => [...current, created]);
      setActiveClientIndex(clients.length);
      setActiveTab("Overview");
      setClientFormMode(null);
      setClientErrors({});
      onFeatureChange?.("Visit history");
      notify("Client created");
      return;
    }

    if (!client) return;
    updateClient(client.id, (current) => ({
      ...current,
      name: clientDraft.name.trim(),
      phone: clientDraft.phone.trim(),
      location: clientDraft.location.trim() || "Mumbai",
      preferredStylist: clientDraft.preferredStylist.trim(),
      birthday: clientDraft.birthday.trim(),
      tags,
    }));
    setClientFormMode(null);
    setClientErrors({});
    notify("Client details updated");
  };

  const requestDeleteClient = () => {
    if (!client) return;
    setClientFormMode(null);
    setClientErrors({});
    setConfirmDeleteClient(true);
  };

  const deleteClient = () => {
    if (!client) return;
    const removedName = client.name;
    const nextClients = clients.filter((item) => item.id !== client.id);
    setClients(nextClients);
    setActiveClientIndex(Math.min(currentIndex, Math.max(0, nextClients.length - 1)));
    setActiveTab("Overview");
    setConfirmDeleteClient(false);
    setVisitFormMode(null);
    setConfirmVisitId(null);
    setConfirmNoteId(null);
    onFeatureChange?.("Visit history");
    notify(`${removedName} removed`);
  };

  const startVisitCreate = () => {
    setVisitDraft({ service: "", date: "", stylist: client?.preferredStylist ?? "", amount: "" });
    setVisitErrors({});
    setEditingVisitId(null);
    setVisitFormMode("create");
    setActiveTab("Visits");
  };

  const startVisitEdit = (visit: ClientVisit) => {
    setVisitDraft({
      service: visit.service,
      date: visit.date,
      stylist: visit.stylist,
      amount: String(visit.amount),
    });
    setVisitErrors({});
    setEditingVisitId(visit.id);
    setVisitFormMode("edit");
    setActiveTab("Visits");
  };

  const saveVisit = () => {
    if (!client) return;
    const nextErrors: Record<string, string> = {};
    const amount = visitDraft.amount.trim() === "" ? Number.NaN : Number(visitDraft.amount);
    if (!visitDraft.service.trim()) nextErrors.service = "Service is required.";
    if (!visitDraft.date.trim()) nextErrors.date = "Date is required.";
    if (!Number.isInteger(amount) || amount <= 0) nextErrors.amount = "Enter a whole amount.";
    if (Object.keys(nextErrors).length > 0) {
      setVisitErrors(nextErrors);
      return;
    }

    if (visitFormMode === "edit" && editingVisitId) {
      const original = client.visits.find((visit) => visit.id === editingVisitId);
      updateClient(client.id, (current) => ({
        ...current,
        visits: current.visits.map((visit) =>
          visit.id === editingVisitId
            ? {
                ...visit,
                service: visitDraft.service.trim(),
                date: visitDraft.date.trim(),
                stylist: visitDraft.stylist.trim() || "Any stylist",
                amount,
              }
            : visit
        ),
        lifetimeSpend: Math.max(0, current.lifetimeSpend - (original?.amount ?? 0) + amount),
      }));
      notify("Visit updated");
    } else {
      const visit: ClientVisit = {
        id: `visit-${Date.now()}`,
        service: visitDraft.service.trim(),
        date: visitDraft.date.trim(),
        stylist: visitDraft.stylist.trim() || "Any stylist",
        amount,
      };
      updateClient(client.id, (current) => ({
        ...current,
        visits: [visit, ...current.visits],
        totalVisits: current.totalVisits + 1,
        lifetimeSpend: current.lifetimeSpend + amount,
        lastVisitDays: 0,
      }));
      notify("Visit added");
    }
    setVisitFormMode(null);
    setEditingVisitId(null);
    setVisitErrors({});
  };

  const deleteVisit = (visitId: string) => {
    if (!client) return;
    const target = client.visits.find((visit) => visit.id === visitId);
    updateClient(client.id, (current) => ({
      ...current,
      visits: current.visits.filter((visit) => visit.id !== visitId),
      totalVisits: Math.max(0, current.totalVisits - 1),
      lifetimeSpend: Math.max(0, current.lifetimeSpend - (target?.amount ?? 0)),
    }));
    setConfirmVisitId(null);
    notify("Visit removed");
  };

  const addNote = () => {
    if (!client) return;
    if (!noteDraft.trim()) {
      setNoteError("Write a note first.");
      return;
    }
    updateClient(client.id, (current) => ({
      ...current,
      notes: [{ id: `note-${Date.now()}`, text: noteDraft.trim() }, ...current.notes],
    }));
    setNoteDraft("");
    setNoteError("");
    notify("Note saved");
  };

  const deleteNote = (noteId: string) => {
    if (!client) return;
    updateClient(client.id, (current) => ({
      ...current,
      notes: current.notes.filter((note) => note.id !== noteId),
    }));
    setConfirmNoteId(null);
    notify("Note removed");
  };

  const addWalletEntry = () => {
    if (!client) return;
    const amount = walletDraft.amount.trim() === "" ? Number.NaN : Number(walletDraft.amount);
    if (!Number.isInteger(amount) || amount <= 0) {
      setWalletError("Enter a whole amount above zero.");
      return;
    }
    if (walletDraft.type === "redeem" && amount > client.walletBalance) {
      setWalletError("Redemption is above the available wallet balance.");
      return;
    }
    const entry: WalletEntry = {
      id: `wallet-${Date.now()}`,
      label: walletDraft.label.trim() || (walletDraft.type === "credit" ? "Wallet top-up" : "Wallet redemption"),
      amount,
      type: walletDraft.type,
      date: "Today",
    };
    updateClient(client.id, (current) => ({
      ...current,
      walletBalance: walletDraft.type === "credit"
        ? current.walletBalance + amount
        : current.walletBalance - amount,
      wallet: [entry, ...current.wallet],
    }));
    setWalletDraft({ type: "credit", amount: "", label: "" });
    setWalletError("");
    notify(walletDraft.type === "credit" ? "Wallet credited" : "Wallet redeemed");
  };

  const feedback = (
    <>
      <DemoToast toast={toast} />
      {confirmDeleteClient && client && (
        <InlineConfirm
          title={`Remove ${client.name}?`}
          description="This removes the client, visit history, notes and wallet activity from this demo session."
          confirmLabel="Remove client"
          onConfirm={deleteClient}
          onCancel={() => setConfirmDeleteClient(false)}
        />
      )}
      {clientFormMode && (
        <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-[var(--aura-heading)]">{clientFormMode === "create" ? "New client" : "Edit client"}</p>
              <p className="text-[9px] text-[var(--aura-muted)]">Keep the profile ready before the next visit.</p>
            </div>
            <button type="button" onClick={() => { setClientFormMode(null); setClientErrors({}); }} className="shrink-0 rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            <div>
              <input value={clientDraft.name} onChange={(e) => setClientDraft({ ...clientDraft, name: e.target.value })} placeholder="Client name" aria-invalid={Boolean(clientErrors.name)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
              <FormError>{clientErrors.name}</FormError>
            </div>
            <div>
              <input value={clientDraft.phone} onChange={(e) => setClientDraft({ ...clientDraft, phone: e.target.value })} placeholder="Phone (optional)" aria-invalid={Boolean(clientErrors.phone)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
              <FormError>{clientErrors.phone}</FormError>
            </div>
            <input value={clientDraft.location} onChange={(e) => setClientDraft({ ...clientDraft, location: e.target.value })} placeholder="Area / location" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
            <input value={clientDraft.preferredStylist} onChange={(e) => setClientDraft({ ...clientDraft, preferredStylist: e.target.value })} placeholder="Preferred stylist" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
            <input value={clientDraft.birthday} onChange={(e) => setClientDraft({ ...clientDraft, birthday: e.target.value })} placeholder="Birthday, e.g. Mar 15" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
            <input value={clientDraft.tags} onChange={(e) => setClientDraft({ ...clientDraft, tags: e.target.value })} placeholder="Tags, comma separated" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
            <button type="button" onClick={saveClient} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-2">{clientFormMode === "create" ? "Create client" : "Save client"}</button>
          </div>
        </div>
      )}
    </>
  );

  const toolbar = (
    <>
      <button type="button" onClick={startClientCreate} aria-label="New client" className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white">
        <Plus className="h-3 w-3" aria-hidden="true" /> <span className="hidden sm:inline">New</span>
      </button>
      <button type="button" onClick={() => startClientEdit()} disabled={!client} aria-label="Edit selected client" className="grid h-6 w-6 place-items-center rounded-md border border-[var(--aura-border)]/70 bg-white text-[var(--aura-heading)] transition hover:border-[var(--aura-purple)]/30 disabled:opacity-40">
        <Pencil className="h-3 w-3" aria-hidden="true" />
      </button>
      <button type="button" onClick={requestDeleteClient} disabled={!client} aria-label="Delete selected client" className="grid h-6 w-6 place-items-center rounded-md border border-red-100 bg-red-50 text-red-700 transition hover:bg-red-100 disabled:opacity-40">
        <Trash2 className="h-3 w-3" aria-hidden="true" />
      </button>
    </>
  );

  if (!client) {
    return (
      <AppFrame title="Clients" breadcrumb="Clients / All clients" activeNav="Clients" toolbar={toolbar}>
        <div className="space-y-2.5">
          {feedback}
          <div className="rounded-xl border border-[var(--aura-border)]/70 bg-white px-4 py-8 text-center">
            <p className="text-sm font-bold text-[var(--aura-heading)]">No clients yet</p>
            <p className="mt-1 text-[10px] text-[var(--aura-muted)]">Create the first profile to start tracking visits, notes and wallet activity.</p>
            <button type="button" onClick={startClientCreate} className="mt-3 rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white">Add first client</button>
          </div>
        </div>
      </AppFrame>
    );
  }

  if (panel) {
    return (
      <AppFrame title="Clients" breadcrumb={`Clients / ${panel.title}`} activeNav="Clients" toolbar={toolbar}>
        <div className="space-y-2.5">
          {feedback}
          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--aura-purple)]/12 bg-[var(--aura-lavender)]/40 p-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/10">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">{panel.meta} · Smart insight</p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--aura-heading)]">{panel.summary}</p>
              <p className="truncate text-[10px] text-[var(--aura-muted)]">{client.name} · {client.id}</p>
            </div>
            <span className="ml-auto shrink-0 rounded-md bg-white px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/10">Auto</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
            <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
              <span>Attribute</span>
              <span>Value</span>
            </div>
            {panel.rows.map(([label, value, detail]) => (
              <div key={`${label}-${value}`} className="flex items-center justify-between gap-3 border-b border-[var(--aura-border)]/40 px-3 py-2.5 last:border-0">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{label}</p>
                  <p className="truncate text-[10px] text-[var(--aura-muted)]">{detail}</p>
                </div>
                <span className="shrink-0 text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">{value}</span>
              </div>
            ))}
          </div>

          {onFeatureChange && (
            <button type="button" onClick={() => onFeatureChange("Visit history")} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-white px-3 py-2 text-[11px] font-bold text-[var(--aura-purple)] transition hover:border-[var(--aura-purple)]/30 hover:bg-[var(--aura-lavender)]/30">
              Open full profile
            </button>
          )}

          <p className="flex items-start gap-1.5 rounded-lg bg-[#FBFAFF] px-2.5 py-2 text-[10px] leading-relaxed text-[var(--aura-muted)]">
            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--aura-purple)]/50" aria-hidden="true" />
            {panel.footer}
          </p>
        </div>
      </AppFrame>
    );
  }

  const averageSpend = client.totalVisits > 0 ? Math.round(client.lifetimeSpend / client.totalVisits) : 0;
  const lastVisit = client.lastVisitDays === 0 ? "Today" : `${client.lastVisitDays} days`;

  return (
    <AppFrame title="Client Profile" breadcrumb={`Clients / ${client.name}`} activeNav="Clients" toolbar={toolbar}>
      <div className="space-y-2">
        {feedback}

        <div ref={clientTrackRef} onScroll={handleClientScroll} className="flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {clients.map((item, index) => (
            <div key={item.id} className="w-full shrink-0 snap-center">
              <div className={`flex items-start gap-2.5 rounded-xl border bg-white p-3 transition-colors ${index === currentIndex ? "border-[var(--aura-purple)]/25" : "border-[var(--aura-border)]/70"}`}>
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--aura-purple)] to-[#9B7BFF] text-[11px] font-bold text-white">
                  {item.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-[var(--aura-heading)]">{item.name}</p>
                    <span className="shrink-0 rounded bg-[var(--aura-lavender)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-purple)]">ID {item.id}</span>
                  </div>
                  <p className="truncate text-[10px] text-[var(--aura-muted)]">Member since {item.memberSince} · {item.location}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {clientTagsFor(item).map((tag) => (
                      <span key={`${item.id}-${tag}`} className="rounded border border-[var(--aura-border)]/60 bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-medium text-[var(--aura-body)]">{tag}</span>
                    ))}
                  </div>
                </div>
                <button type="button" onClick={() => { setActiveClientIndex(index); startClientEdit(item); }} aria-label={`Edit ${item.name}`} className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-[var(--aura-border)]/70 bg-white text-[var(--aura-muted)] transition hover:border-[var(--aura-purple)]/30 hover:text-[var(--aura-purple)]">
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            [`${client.totalVisits}`, "Total Visits"],
            [`₹${averageSpend.toLocaleString("en-IN")}`, "Avg. Spend"],
            [lastVisit, "Since Last"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
              <p className="truncate text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">{label}</p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--aura-heading)] tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1 border-b border-[var(--aura-border)]/60 px-1">
          {(["Overview", "Visits", "Notes", "Wallet"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`-mb-px border-b-2 px-2 pb-1.5 text-[10px] font-semibold transition-colors ${activeTab === tab ? "border-[var(--aura-purple)] text-[var(--aura-purple)]" : "border-transparent text-[var(--aura-muted)] hover:text-[var(--aura-heading)]"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Overview" && (
          <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
            <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Recent visits</span>
              <button type="button" onClick={() => setActiveTab("Visits")} className="text-[9px] font-semibold text-[var(--aura-purple)]">View all</button>
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-1 text-[9px] font-semibold uppercase tracking-wide text-[var(--aura-muted)]">
              <span className="flex-1">Service</span>
              <span className="w-12 text-right">Date</span>
              <span className="w-14 text-right">Amount</span>
            </div>
            {client.visits.length === 0 && (
              <p className="border-t border-[var(--aura-border)]/40 px-3 py-5 text-center text-[10px] text-[var(--aura-muted)]">No visits recorded yet.</p>
            )}
            {client.visits.slice(0, 3).map((visit) => (
              <div key={visit.id} className="flex items-center justify-between gap-2 border-t border-[var(--aura-border)]/40 px-3 py-2">
                <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[var(--aura-heading)]">{visit.service}</span>
                <span className="w-12 shrink-0 text-right text-[10px] text-[var(--aura-muted)]">{visit.date}</span>
                <span className="w-14 shrink-0 text-right text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">₹{visit.amount.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Visits" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Visit history · {client.visits.length}</p>
              <button type="button" onClick={startVisitCreate} className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white"><Plus className="h-3 w-3" aria-hidden="true" /> Add visit</button>
            </div>

            {visitFormMode && (
              <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold text-[var(--aura-heading)]">{visitFormMode === "create" ? "Add visit" : "Edit visit"}</p>
                  <button type="button" onClick={() => { setVisitFormMode(null); setVisitErrors({}); }} className="rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
                </div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  <div>
                    <input value={visitDraft.service} onChange={(e) => setVisitDraft({ ...visitDraft, service: e.target.value })} placeholder="Service" aria-invalid={Boolean(visitErrors.service)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                    <FormError>{visitErrors.service}</FormError>
                  </div>
                  <div>
                    <input value={visitDraft.date} onChange={(e) => setVisitDraft({ ...visitDraft, date: e.target.value })} placeholder="Date, e.g. Aug 5" aria-invalid={Boolean(visitErrors.date)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                    <FormError>{visitErrors.date}</FormError>
                  </div>
                  <input value={visitDraft.stylist} onChange={(e) => setVisitDraft({ ...visitDraft, stylist: e.target.value })} placeholder="Stylist" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
                  <div>
                    <input type="number" min="1" step="1" value={visitDraft.amount} onChange={(e) => setVisitDraft({ ...visitDraft, amount: e.target.value })} placeholder="Amount (₹)" aria-invalid={Boolean(visitErrors.amount)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                    <FormError>{visitErrors.amount}</FormError>
                  </div>
                  <button type="button" onClick={saveVisit} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-2">{visitFormMode === "create" ? "Save visit" : "Update visit"}</button>
                </div>
              </div>
            )}

            {confirmVisitId && (
              <InlineConfirm
                title="Remove this visit?"
                description="The visit amount and count will be updated in the profile."
                confirmLabel="Remove visit"
                onConfirm={() => deleteVisit(confirmVisitId)}
                onCancel={() => setConfirmVisitId(null)}
              />
            )}

            <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
              {client.visits.length === 0 && <p className="px-3 py-6 text-center text-[10px] text-[var(--aura-muted)]">No visits recorded yet.</p>}
              {client.visits.map((visit) => (
                <div key={visit.id} className="flex items-center gap-2 border-b border-[var(--aura-border)]/40 px-3 py-2 last:border-0">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{visit.service}</p>
                    <p className="truncate text-[9px] text-[var(--aura-muted)]">{visit.date} · {visit.stylist}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">₹{visit.amount.toLocaleString("en-IN")}</span>
                  <button type="button" onClick={() => startVisitEdit(visit)} aria-label={`Edit ${visit.service}`} className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-[var(--aura-border)]/70 text-[var(--aura-muted)] hover:text-[var(--aura-purple)]"><Pencil className="h-3 w-3" aria-hidden="true" /></button>
                  <button type="button" onClick={() => setConfirmVisitId(visit.id)} aria-label={`Delete ${visit.service}`} className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-red-100 bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="h-3 w-3" aria-hidden="true" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Notes" && (
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--aura-border)]/70 bg-white p-2.5">
              <div className="flex items-center gap-1.5">
                <input value={noteDraft} onChange={(e) => { setNoteDraft(e.target.value); setNoteError(""); }} onKeyDown={(e) => { if (e.key === "Enter") addNote(); }} placeholder="Add a preference or service note" className="min-w-0 flex-1 rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
                <button type="button" onClick={addNote} className="shrink-0 rounded-lg bg-[var(--aura-purple)] px-2.5 py-1.5 text-[10px] font-bold text-white">Add note</button>
              </div>
              <FormError>{noteError}</FormError>
            </div>

            {client.notes.length === 0 && <p className="rounded-xl border border-[var(--aura-border)]/70 bg-white px-3 py-6 text-center text-[10px] text-[var(--aura-muted)]">No notes saved yet.</p>}
            {client.notes.map((note) => (
              <div key={note.id}>
                {confirmNoteId === note.id ? (
                  <InlineConfirm
                    title="Remove this note?"
                    description="It will no longer appear for staff before service."
                    confirmLabel="Remove note"
                    onConfirm={() => deleteNote(note.id)}
                    onCancel={() => setConfirmNoteId(null)}
                  />
                ) : (
                  <div className="flex items-start gap-2 rounded-xl border border-[var(--aura-border)]/70 bg-white px-3 py-2">
                    <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--aura-purple)]" aria-hidden="true" />
                    <p className="min-w-0 flex-1 text-[11px] leading-relaxed text-[var(--aura-heading)]">{note.text}</p>
                    <button type="button" onClick={() => setConfirmNoteId(note.id)} className="shrink-0 text-[9px] font-semibold text-red-600">Remove</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "Wallet" && (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
                <p className="text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">Wallet</p>
                <p className="mt-0.5 text-sm font-bold text-[var(--aura-heading)] tabular-nums">₹{client.walletBalance.toLocaleString("en-IN")}</p>
              </div>
              <div className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
                <p className="text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">Points</p>
                <p className="mt-0.5 text-sm font-bold text-[var(--aura-heading)] tabular-nums">{client.points.toLocaleString("en-IN")}</p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--aura-border)]/70 bg-white p-2.5">
              <div className="grid gap-1.5 sm:grid-cols-[0.8fr_1fr_1.4fr_auto]">
                <select value={walletDraft.type} onChange={(e) => setWalletDraft({ ...walletDraft, type: e.target.value as "credit" | "redeem" })} aria-label="Wallet action" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]">
                  <option value="credit">Credit</option>
                  <option value="redeem">Redeem</option>
                </select>
                <input type="number" min="1" step="1" value={walletDraft.amount} onChange={(e) => { setWalletDraft({ ...walletDraft, amount: e.target.value }); setWalletError(""); }} placeholder="Amount (₹)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
                <input value={walletDraft.label} onChange={(e) => setWalletDraft({ ...walletDraft, label: e.target.value })} placeholder="Note (optional)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
                <button type="button" onClick={addWalletEntry} className="rounded-lg bg-[var(--aura-purple)] px-2.5 py-1.5 text-[10px] font-bold text-white">{walletDraft.type === "credit" ? "Add" : "Redeem"}</button>
              </div>
              <FormError>{walletError}</FormError>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
              {client.wallet.length === 0 && <p className="px-3 py-6 text-center text-[10px] text-[var(--aura-muted)]">No wallet activity yet.</p>}
              {client.wallet.map((entry) => (
                <div key={entry.id} className="flex items-center gap-2 border-b border-[var(--aura-border)]/40 px-3 py-2 last:border-0">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{entry.label}</p>
                    <p className="text-[9px] text-[var(--aura-muted)]">{entry.date}</p>
                  </div>
                  <span className={`shrink-0 text-[11px] font-bold tabular-nums ${entry.type === "credit" ? "text-emerald-700" : "text-[var(--aura-heading)]"}`}>{entry.type === "credit" ? "+" : "−"}₹{entry.amount.toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-[10px] text-[var(--aura-muted)]">Client {currentIndex + 1} of {clients.length}</span>
          <div className="flex items-center gap-1.5">
            {clients.map((item, index) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToClient(index)}
                aria-current={index === currentIndex ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all ${index === currentIndex ? "w-4 bg-[var(--aura-purple)]" : "w-1.5 bg-[var(--aura-border)]"}`}
                aria-label={`Show ${item.name}`}
              />
            ))}
            <span className="mx-1 h-3.5 w-px bg-[var(--aura-border)]" aria-hidden="true" />
            <button type="button" onClick={() => scrollToClient(currentIndex - 1)} className="grid h-6 w-6 place-items-center rounded-md border border-[var(--aura-border)]/70 bg-white text-sm font-bold leading-none text-[var(--aura-purple)] transition hover:border-[var(--aura-purple)]/30 hover:bg-[var(--aura-lavender)]/40" aria-label="Previous client">‹</button>
            <button type="button" onClick={() => scrollToClient(currentIndex + 1)} className="grid h-6 w-6 place-items-center rounded-md border border-[var(--aura-border)]/70 bg-white text-sm font-bold leading-none text-[var(--aura-purple)] transition hover:border-[var(--aura-purple)]/30 hover:bg-[var(--aura-lavender)]/40" aria-label="Next client">›</button>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

type StaffRow = {
  id: string;
  name: string;
  role: string;
  status: string;
  detail: string;
  value: number;
  target: number;
  suffix?: string;
  money?: boolean;
};

type StaffDraft = {
  name: string;
  role: string;
  status: string;
  detail: string;
  value: string;
  target: string;
  suffix: string;
  money: boolean;
};

function StaffMockup({ activeFeature = "Attendance tracking" }: { activeFeature?: string }) {
  const dashboards = {
    "Attendance tracking": {
      label: "Attendance",
      summary: "20 hrs logged today",
      accent: "from-violet-500 to-indigo-500",
      footer: "Late arrivals, breaks and floor time stay visible before payroll.",
      rows: [
        { name: "Ananya K.", role: "Senior Stylist", status: "On Floor", detail: "Check-in 09:54", value: 8, target: 9, suffix: "hrs" },
        { name: "Vikram S.", role: "Stylist", status: "On Break", detail: "Break ends 15:10", value: 5, target: 9, suffix: "hrs" },
        { name: "Riya P.", role: "Therapist", status: "On Floor", detail: "No gaps today", value: 7, target: 8, suffix: "hrs" },
      ],
    },
    "Shift scheduling": {
      label: "Shift Coverage",
      summary: "92% chairs covered",
      accent: "from-sky-500 to-blue-600",
      footer: "Coverage gaps are highlighted before they affect bookings.",
      rows: [
        { name: "Ananya K.", role: "Morning Shift", status: "Covered", detail: "10:00 to 16:00", value: 6, target: 6, suffix: "slots" },
        { name: "Vikram S.", role: "Split Shift", status: "Gap 1h", detail: "Needs 14:00 cover", value: 4, target: 6, suffix: "slots" },
        { name: "Riya P.", role: "Evening Shift", status: "Covered", detail: "15:00 to close", value: 5, target: 6, suffix: "slots" },
      ],
    },
    "Targets & goals": {
      label: "Revenue Goals",
      summary: "₹74k achieved today",
      accent: "from-emerald-500 to-teal-500",
      footer: "Targets convert into clear daily action for every staff member.",
      rows: [
        { name: "Ananya K.", role: "Senior Stylist", status: "On Track", detail: "2 premium services left", value: 32000, target: 50000, money: true },
        { name: "Vikram S.", role: "Stylist", status: "Needs Push", detail: "Retail attach suggested", value: 18000, target: 40000, money: true },
        { name: "Riya P.", role: "Therapist", status: "Ahead", detail: "Spa package converting", value: 24000, target: 30000, money: true },
      ],
    },
    Commissions: {
      label: "Commissions",
      summary: "₹7,400 payable",
      accent: "from-amber-500 to-orange-500",
      footer: "Commission slabs are calculated live from completed bills.",
      rows: [
        { name: "Ananya K.", role: "12% slab", status: "Payable", detail: "Keratin bonus included", value: 3200, target: 5000, money: true },
        { name: "Vikram S.", role: "10% slab", status: "Pending", detail: "1 refund under review", value: 1800, target: 4000, money: true },
        { name: "Riya P.", role: "Therapy slab", status: "Payable", detail: "Package sale counted", value: 2400, target: 3000, money: true },
      ],
    },
    Payroll: {
      label: "Payroll Ready",
      summary: "2 ready, 1 review",
      accent: "from-slate-700 to-slate-500",
      footer: "Attendance, overtime, tips and incentives roll into one payroll view.",
      rows: [
        { name: "Ananya K.", role: "Salary + Incentive", status: "Ready", detail: "No exceptions", value: 38200, target: 45000, money: true },
        { name: "Vikram S.", role: "Salary + OT", status: "Review", detail: "OT approval pending", value: 29600, target: 35000, money: true },
        { name: "Riya P.", role: "Salary + Bonus", status: "Ready", detail: "Tips reconciled", value: 33400, target: 38000, money: true },
      ],
    },
    "Performance metrics": {
      label: "Performance",
      summary: "Top metric: 94 rating",
      accent: "from-fuchsia-500 to-pink-500",
      footer: "Rebook rate, retail attach and ratings expose coaching opportunities.",
      rows: [
        { name: "Ananya K.", role: "Rebook rate", status: "Excellent", detail: "18 clients rebooked", value: 82, target: 100, suffix: "%" },
        { name: "Vikram S.", role: "Retail attach", status: "Good", detail: "Push beard kits", value: 58, target: 100, suffix: "%" },
        { name: "Riya P.", role: "Client rating", status: "Top Rated", detail: "4.9 avg rating", value: 94, target: 100, suffix: "%" },
      ],
    },
    "Service turns": {
      label: "Service Turns",
      summary: "34 turns completed",
      accent: "from-cyan-500 to-sky-500",
      footer: "Service turns reveal who needs more bookings and who is overloaded.",
      rows: [
        { name: "Ananya K.", role: "Hair services", status: "Fast", detail: "Avg 42 min", value: 14, target: 18, suffix: "turns" },
        { name: "Vikram S.", role: "Grooming", status: "Steady", detail: "2 walk-ins added", value: 11, target: 16, suffix: "turns" },
        { name: "Riya P.", role: "Therapy", status: "Booked", detail: "1 slot left", value: 9, target: 10, suffix: "turns" },
      ],
    },
    "Role permissions": {
      label: "Access Control",
      summary: "6 sensitive actions locked",
      accent: "from-indigo-500 to-violet-500",
      footer: "Role controls keep discounts, refunds and reports protected.",
      rows: [
        { name: "Ananya K.", role: "Manager access", status: "Allowed", detail: "Refund approval enabled", value: 5, target: 6, suffix: "roles" },
        { name: "Vikram S.", role: "Staff access", status: "Limited", detail: "No report export", value: 3, target: 6, suffix: "roles" },
        { name: "Riya P.", role: "Therapist access", status: "Allowed", detail: "Client notes only", value: 4, target: 6, suffix: "roles" },
      ],
    },
  };
  const dashboard = dashboards[activeFeature as keyof typeof dashboards] ?? dashboards["Attendance tracking"];
  const [rowsByFeature, setRowsByFeature] = useState<Record<string, StaffRow[]>>(() =>
    Object.fromEntries(
      Object.entries(dashboards).map(([feature, data]) => [
        feature,
        data.rows.map((row, index) => ({ ...row, id: `${feature}-${index}` })),
      ])
    )
  );
  const [selectedRowId, setSelectedRowId] = useState("");
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [draft, setDraft] = useState<StaffDraft>({
    name: "",
    role: "",
    status: "Pending",
    detail: "",
    value: "",
    target: "",
    suffix: "",
    money: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { toast, notify } = useDemoToast();
  const rows = rowsByFeature[activeFeature] ?? rowsByFeature["Attendance tracking"] ?? [];
  const selectedRow = rows.find((row) => row.id === selectedRowId) ?? rows[0] ?? null;
  const progressValues = rows.map((row) => Math.round((row.value / Math.max(row.target, 1)) * 100));
  const avgProgress = rows.length > 0
    ? Math.round(progressValues.reduce((sum, value) => sum + value, 0) / rows.length)
    : 0;
  const exceptions = rows.filter((row) =>
    ["Review", "Pending", "Limited", "Needs Push", "Gap 1h", "On Break"].includes(row.status)
  ).length;
  const kpis = [
    { label: "Staff on duty", value: `${rows.length}` },
    { label: "Avg completion", value: `${avgProgress}%` },
    { label: "Exceptions", value: `${exceptions}` },
  ];

  const defaultSuffix = (feature: string) => {
    if (feature === "Attendance tracking") return "hrs";
    if (feature === "Shift scheduling") return "slots";
    if (feature === "Performance metrics") return "%";
    if (feature === "Service turns") return "turns";
    if (feature === "Role permissions") return "roles";
    return "";
  };
  const defaultMoney = ["Targets & goals", "Commissions", "Payroll"].includes(activeFeature);

  /* eslint-disable react-hooks/set-state-in-effect -- reset transient demo form state when the active team feature changes */
  useEffect(() => {
    setFormMode(null);
    setErrors({});
    setConfirmDelete(false);
    setSelectedRowId("");
  }, [activeFeature]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const startCreate = () => {
    setDraft({
      name: "",
      role: "",
      status: "Pending",
      detail: "",
      value: "",
      target: "",
      suffix: defaultSuffix(activeFeature),
      money: defaultMoney,
    });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("create");
  };

  const startEdit = () => {
    if (!selectedRow) return;
    setDraft({
      name: selectedRow.name,
      role: selectedRow.role,
      status: selectedRow.status,
      detail: selectedRow.detail,
      value: String(selectedRow.value),
      target: String(selectedRow.target),
      suffix: selectedRow.suffix ?? "",
      money: selectedRow.money ?? false,
    });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("edit");
  };

  const saveDraft = () => {
    const nextErrors: Record<string, string> = {};
    const value = draft.value.trim() === "" ? Number.NaN : Number(draft.value);
    const target = draft.target.trim() === "" ? Number.NaN : Number(draft.target);
    if (!draft.name.trim()) nextErrors.name = "Name is required.";
    if (!draft.role.trim()) nextErrors.role = "Role is required.";
    if (!draft.status.trim()) nextErrors.status = "Status is required.";
    if (!Number.isInteger(value) || value < 0) nextErrors.value = "Enter a whole number.";
    if (!Number.isInteger(target) || target <= 0) nextErrors.target = "Target must be above zero.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const id = formMode === "edit" && selectedRow
      ? selectedRow.id
      : `staff-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const row: StaffRow = {
      id,
      name: draft.name.trim(),
      role: draft.role.trim(),
      status: draft.status.trim(),
      detail: draft.detail.trim() || "No extra detail",
      value,
      target,
      suffix: draft.suffix.trim() || undefined,
      money: draft.money,
    };

    setRowsByFeature((current) => {
      const currentRows = current[activeFeature] ?? [];
      const nextRows = formMode === "edit"
        ? currentRows.map((existing) => (existing.id === id ? row : existing))
        : [...currentRows, row];
      return { ...current, [activeFeature]: nextRows };
    });
    setSelectedRowId(id);
    setFormMode(null);
    setErrors({});
    notify(formMode === "edit" ? "Team record updated" : "Team record created");
  };

  const requestDelete = () => {
    if (!selectedRow) return;
    setFormMode(null);
    setErrors({});
    setConfirmDelete(true);
  };

  const deleteRow = () => {
    if (!selectedRow) return;
    const deletedName = selectedRow.name;
    const nextRows = rows.filter((row) => row.id !== selectedRow.id);
    setRowsByFeature((current) => ({ ...current, [activeFeature]: nextRows }));
    setSelectedRowId(nextRows[0]?.id ?? "");
    setConfirmDelete(false);
    notify(`${deletedName} removed`);
  };

  return (
    <AppFrame title="Team" breadcrumb={`Team / ${dashboard.label}`} activeNav="Team" toolbar={
      <>
        <span className="hidden items-center gap-1 rounded-lg border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-body)] sm:flex">
          Today
        </span>
        <button type="button" onClick={startCreate} aria-label="Add team record" className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white">
          <Plus className="h-3 w-3" aria-hidden="true" /> <span className="hidden sm:inline">Add</span>
        </button>
      </>
    }>
      <div className="space-y-2">
        <DemoToast toast={toast} />
        {confirmDelete && selectedRow && (
          <InlineConfirm
            title={`Remove ${selectedRow.name}?`}
            description={`This row will be removed from ${activeFeature} for this demo session.`}
            confirmLabel="Remove"
            onConfirm={deleteRow}
            onCancel={() => setConfirmDelete(false)}
          />
        )}
        {formMode && (
          <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[var(--aura-heading)]">{formMode === "create" ? "Add team record" : "Edit team record"}</p>
                <p className="text-[9px] text-[var(--aura-muted)]">Update the role, status and progress for this feature.</p>
              </div>
              <button type="button" onClick={() => { setFormMode(null); setErrors({}); }} className="shrink-0 rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              <div>
                <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Team member" aria-invalid={Boolean(errors.name)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.name}</FormError>
              </div>
              <div>
                <input value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} placeholder="Role / shift" aria-invalid={Boolean(errors.role)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.role}</FormError>
              </div>
              <div>
                <input value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })} placeholder="Status" aria-invalid={Boolean(errors.status)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.status}</FormError>
              </div>
              <input value={draft.detail} onChange={(e) => setDraft({ ...draft, detail: e.target.value })} placeholder="Detail (optional)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
              <div>
                <input type="number" min="0" step="1" value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} placeholder="Value" aria-invalid={Boolean(errors.value)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.value}</FormError>
              </div>
              <div>
                <input type="number" min="1" step="1" value={draft.target} onChange={(e) => setDraft({ ...draft, target: e.target.value })} placeholder="Target" aria-invalid={Boolean(errors.target)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.target}</FormError>
              </div>
              <input value={draft.suffix} onChange={(e) => setDraft({ ...draft, suffix: e.target.value })} placeholder="Unit: hrs / slots / %" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
              <button type="button" onClick={saveDraft} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-2">{formMode === "create" ? "Add record" : "Save changes"}</button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">Team snapshot</p>
            <p className="truncate text-sm font-bold text-[var(--aura-heading)]">{dashboard.summary}</p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 ring-1 ring-emerald-600/15">Live</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
              <p className="truncate text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">{kpi.label}</p>
              <p className="mt-0.5 text-sm font-bold text-[var(--aura-heading)] tabular-nums">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Team records</p>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={startEdit} disabled={!selectedRow} className="rounded-md border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-heading)] transition hover:border-[var(--aura-purple)]/30 disabled:opacity-40">Edit</button>
            <button type="button" onClick={requestDelete} disabled={!selectedRow} className="rounded-md border border-red-100 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-40">Delete</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
          <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
            <span>Team member</span>
            <span>Progress</span>
          </div>
          {rows.length === 0 && (
            <div className="px-3 py-6 text-center">
              <p className="text-[11px] font-semibold text-[var(--aura-heading)]">No team records yet</p>
              <p className="mt-0.5 text-[10px] text-[var(--aura-muted)]">Add a member to start tracking this view.</p>
            </div>
          )}
          {rows.map((row) => {
            const percent = Math.round((row.value / Math.max(row.target, 1)) * 100);
            const isMoney = row.money === true;
            const suffix = row.suffix ?? "";
            const current = isMoney ? `₹${row.value.toLocaleString("en-IN")}` : `${row.value}${suffix ? ` ${suffix}` : ""}`;
            const target = isMoney ? `₹${row.target.toLocaleString("en-IN")}` : `${row.target}${suffix ? ` ${suffix}` : ""}`;
            const positive = ["On Floor", "Covered", "On Track", "Ahead", "Payable", "Ready", "Excellent", "Good", "Top Rated", "Fast", "Booked", "Allowed"].includes(row.status);
            const warning = ["Review", "Pending", "Needs Push", "Gap 1h", "On Break"].includes(row.status);
            const statusTone = positive
              ? "bg-emerald-50 text-emerald-700"
              : warning
                ? "bg-amber-50 text-amber-700"
                : "bg-[var(--aura-lavender)] text-[var(--aura-purple)]";
            const selected = selectedRow?.id === row.id;

            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedRowId(row.id)}
                aria-pressed={selected}
                className={`block w-full border-b border-[var(--aura-border)]/40 px-3 py-2 text-left transition-colors last:border-0 ${selected ? "bg-[var(--aura-lavender)]/45" : "hover:bg-[#FBFAFF]"}`}
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--aura-lavender)] text-[9px] font-bold text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/10">
                    {row.name.split(" ").map((word) => word[0]).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{row.name}</p>
                    <p className="truncate text-[10px] text-[var(--aura-muted)]">{row.role} · {row.detail}</p>
                  </div>
                  <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold ${statusTone}`}>
                    {row.status}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--aura-lavender)]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${dashboard.accent}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-[9px] font-semibold text-[var(--aura-body)] tabular-nums">{current}/{target}</span>
                  <span className="w-7 shrink-0 text-right text-[9px] font-bold text-emerald-600 tabular-nums">{percent}%</span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="flex items-start gap-1.5 rounded-lg bg-[#FBFAFF] px-2.5 py-2 text-[10px] leading-relaxed text-[var(--aura-muted)]">
          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--aura-purple)]/50" aria-hidden="true" />
          {dashboard.footer}
        </p>
      </div>
    </AppFrame>
  );
}

/* ── Section Data ── */
const SECTIONS = [
  {
    id: "appointments",
    badge: "Appointments",
    headline: "Keep every chair productive.",
    body: "Manage your schedule, team availability and customer bookings without chaos. One calendar that your whole team trusts.",
    features: [
      { icon: Calendar, label: "Real-time calendar" },
      { icon: Users, label: "Staff availability" },
      { icon: UserPlus, label: "Walk-in management" },
      { icon: RefreshCw, label: "Easy rescheduling" },
      { icon: ListChecks, label: "Waitlist" },
      { icon: Globe, label: "Online booking" },
      { icon: Bell, label: "Appointment reminders" },
    ],
    Mockup: CalendarMockup,
  },
  {
    id: "billing",
    badge: "POS & Billing",
    headline: "Checkout in seconds. Know every rupee.",
    body: "Fast, accurate billing with GST compliance built in. Every payment method, every discount rule, every receipt — handled.",
    features: [
      { icon: Receipt, label: "GST invoices" },
      { icon: Percent, label: "Discounts & packages" },
      { icon: Gift, label: "Memberships" },
      { icon: CreditCard, label: "Multiple payment methods" },
      { icon: ArrowLeftRight, label: "Split payments" },
      { icon: BadgeDollarSign, label: "Tips" },
      { icon: History, label: "Refunds & payment history" },
    ],
    Mockup: POSMockup,
  },
  {
    id: "crm",
    badge: "Client CRM",
    headline: "Know your clients better than they expect.",
    body: "Every visit, every preference, every detail — always at your fingertips. Build relationships that bring clients back.",
    features: [
      { icon: User, label: "Visit history" },
      { icon: Heart, label: "Favourite services" },
      { icon: Star, label: "Preferred stylist" },
      { icon: StickyNote, label: "Notes & preferences" },
      { icon: Cake, label: "Birthdays" },
      { icon: Wallet, label: "Wallet & points" },
      { icon: ShoppingBag, label: "Average spend" },
    ],
    Mockup: ClientMockup,
  },
  {
    id: "staff",
    badge: "Staff Management",
    headline: "A happier team starts with a clearer system.",
    body: "Track attendance, manage commissions, set targets and run payroll — all transparent, all automatic.",
    features: [
      { icon: Fingerprint, label: "Attendance tracking" },
      { icon: CalendarDays, label: "Shift scheduling" },
      { icon: Target, label: "Targets & goals" },
      { icon: Coins, label: "Commissions" },
      { icon: FileText, label: "Payroll" },
      { icon: BarChart3, label: "Performance metrics" },
      { icon: Repeat, label: "Service turns" },
      { icon: Shield, label: "Role permissions" },
    ],
    Mockup: StaffMockup,
  },
];

/* ── Main Export ── */
export function ProductFeatures() {
  return (
    <>
      {SECTIONS.map((section, idx) => {
        const reversed = idx % 2 !== 0;
        return (
          <ProductSection key={section.id} section={section} reversed={reversed} index={idx} />
        );
      })}
    </>
  );
}

function ProductSection({
  section,
  reversed,
  index,
}: {
  section: (typeof SECTIONS)[number];
  reversed: boolean;
  index: number;
}) {
  const { ref, visible } = useReveal();
  const { Mockup } = section;
  const [activeFeature, setActiveFeature] = useState(section.features[0]?.label ?? "");
  const isAppointmentSection = section.id === "appointments";
  const isBillingSection = section.id === "billing";
  const isCrmSection = section.id === "crm";
  const isStaffSection = section.id === "staff";
  const hasInteractiveFeatures = isAppointmentSection || isBillingSection || isCrmSection || isStaffSection;

  return (
    <section
      ref={ref}
      className={`relative overflow-visible border-t border-white/70 pt-20 pb-12 md:pt-28 md:pb-20 ${index % 2 === 0 ? "bg-gradient-to-br from-[#FBF8FF] via-[#F6F1FF] to-[#EFE7FF]" : "bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF]"}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(243,240,255,0.95),transparent_34%),radial-gradient(circle_at_82%_52%,rgba(111,79,216,0.10),transparent_30%)]" />
      </div>
      <LandingDecor variant={index % 2 === 0 ? "soft" : "warm"} />
      <div className="extreme-split-shell">
        <div className={`extreme-split ${reversed ? "extreme-split-reversed" : ""}`}>
          {/* Text */}
          <div
            className="extreme-split-text relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.55s ease-out, transform 0.55s ease-out",
            }}
          >
            {/* Person holding the text card */}
            <div className="pointer-events-none absolute -top-20 sm:-top-24 md:-top-28 lg:-top-32 left-4 sm:left-6 z-20 w-52 sm:w-64 md:w-76 lg:w-[22rem] drop-shadow-[0_20px_35px_rgba(45,23,111,0.22)] select-none">
              <Image
                src="/images/people/smiling-woman-pointing.png"
                alt="Aura Salon Expert"
                width={600}
                height={360}
                className="w-full h-auto object-contain transform translate-y-3"
                priority={false}
              />
            </div>

            {/* White frosted card container held by the expert */}
            <div className="relative z-10 rounded-[1.75rem] border border-white/70 bg-white/45 p-6 sm:p-8 md:p-10 shadow-[0_22px_70px_rgba(82,58,138,0.10)] backdrop-blur-xl ring-1 ring-white/50">
              <span className="inline-flex rounded-full border border-[var(--aura-purple)]/15 bg-white/55 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 shadow-sm shadow-[var(--aura-purple)]/5">
                {section.badge}
              </span>
              <h2 className="max-w-full text-[clamp(2rem,4.8vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.055em] text-[var(--aura-heading)] md:max-w-xl">
                {section.headline}
              </h2>
              <p className="mt-5 max-w-lg text-[1.02rem] leading-[1.8] text-[var(--aura-body)]">
                {section.body}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-semibold text-[var(--aura-purple)] lg:justify-start">
                <span className="rounded-full bg-white/60 px-3 py-1 ring-1 ring-white/70">Live preview</span>
                <span className="rounded-full bg-[var(--aura-lavender)]/75 px-3 py-1 ring-1 ring-[var(--aura-purple)]/10">Front desk ready</span>
              </div>
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {section.features.map(({ icon, label }) => (
                  <FeaturePill
                    key={label}
                    icon={icon}
                    label={label}
                    active={hasInteractiveFeatures && activeFeature === label}
                    onClick={hasInteractiveFeatures ? () => setActiveFeature(label) : undefined}
                  />
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--aura-purple)] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[var(--aura-purple-hover)] hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div
            className="extreme-split-visual relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease-out 0.12s, transform 0.6s ease-out 0.12s",
            }}
          >
            {/* Person holding / pointing to the visual/mockup (Male Expert - Prominent Half Card Size) */}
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

            <div className="pointer-events-none absolute -top-4 left-4 z-10 hidden rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--aura-heading)] shadow-[0_12px_40px_rgba(82,58,138,0.10)] backdrop-blur-md sm:block">
              {activeFeature}
            </div>
            {isAppointmentSection || isBillingSection ? <ScreenshotGallery activeFeature={activeFeature} features={section.features} /> : isCrmSection ? <ClientMockup activeFeature={activeFeature} onFeatureChange={setActiveFeature} /> : isStaffSection ? <StaffMockup activeFeature={activeFeature} /> : <Mockup />}
          </div>
        </div>
      </div>
    </section>
  );
}
