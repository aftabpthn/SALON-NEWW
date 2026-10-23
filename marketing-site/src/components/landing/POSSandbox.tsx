"use client";

import { useState } from "react";
import { Trash2, CheckCircle2, Printer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AppFrame } from "./AppFrame";
import { LandingDecor } from "./LandingDecor";

type ServiceItem = {
  id: string;
  name: string;
  category: string;
  price: number;
};

const AVAILABLE_SERVICES: ServiceItem[] = [
  { id: "s1", name: "Stylist Haircut & Blowdry", category: "Hair", price: 1200 },
  { id: "s2", name: "Keratin Gloss Spa Treatment", category: "Hair", price: 2800 },
  { id: "s3", name: "Olaplex Hair Repair Add-on", category: "Add-on", price: 1500 },
  { id: "s4", name: "Radiance Facial Spa", category: "Skin", price: 2200 },
  { id: "s5", name: "Beard Trim & Hot Towel", category: "Grooming", price: 600 },
];

export function POSSandbox() {
  const [cart, setCart] = useState<ServiceItem[]>([AVAILABLE_SERVICES[0], AVAILABLE_SERVICES[1]]);
  const [gstEnabled, setGstEnabled] = useState(true);
  const [printed, setPrinted] = useState(false);
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [discount, setDiscount] = useState(0);
  const [showReceipt, setShowReceipt] = useState(false);

  const addItem = (item: ServiceItem) => {
    setCart((prev) => [...prev, item]);
    setPrinted(false);
  };

  const removeItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
    setPrinted(false);
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discountAmount = Math.round(subtotal * (discount / 100));
  const taxableTotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = gstEnabled ? Math.round(taxableTotal * 0.18) : 0;
  const total = taxableTotal + gstAmount;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FBF8FF] via-[#F6F1FF] to-[#EFE7FF] py-24 md:py-32">
      <LandingDecor variant="soft" />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[.45fr_.55fr] lg:items-center">
          {/* Left Info */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--aura-purple)]/15 bg-white/65 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 backdrop-blur-sm shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Interactive Sandbox
            </span>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--aura-heading)] text-balance">
              Test express billing live right now.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--aura-body)]">
              Designed for fast-moving front desks. Add services, toggle GST calculation, and simulate instant digital receipt generation.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => { setPrinted(true); setShowReceipt(true); }}
                className={`w-full rounded-xl border p-4 flex items-center gap-3 text-left shadow-xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-md ${showReceipt ? "border-[var(--aura-purple)]/25 bg-white/65 ring-1 ring-white/45" : "border-white/65 bg-white/35 hover:bg-white/60"}`}
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--aura-lavender)] text-[var(--aura-purple)] font-bold text-xs">
                  ⚡
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--aura-heading)]">Instant WhatsApp + Print Receipt</p>
                  <p className="text-[11px] text-[var(--aura-body)]">Auto-sends digital bills to client WhatsApp while printing thermal paper receipts.</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => { setPaymentMode("Split"); setPrinted(false); }}
                className={`w-full rounded-xl border p-4 flex items-center gap-3 text-left shadow-xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-md ${paymentMode === "Split" ? "border-emerald-200 bg-emerald-50/80" : "border-white/65 bg-white/35 hover:bg-white/60"}`}
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700 font-bold text-xs">
                  ₹
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--aura-heading)]">Split Payments &amp; Dual QR Code</p>
                  <p className="text-[11px] text-[var(--aura-body)]">Accept Cash, UPI, Credit Cards, and Loyalty Points in a single bill transaction.</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Live Clickable POS Sandbox UI */}
          <AppFrame
            title="Express billing"
            breadcrumb="Billing / Walk-in checkout"
            activeNav="Billing"
            toolbar={
              <button
                type="button"
                onClick={() => setGstEnabled((value) => !value)}
                aria-pressed={gstEnabled}
                className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold transition-colors ${gstEnabled ? "border-[var(--aura-purple)]/25 bg-[var(--aura-lavender)]/60 text-[var(--aura-purple)]" : "border-[var(--aura-border)]/70 bg-white text-[var(--aura-muted)]"}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${gstEnabled ? "bg-[var(--aura-purple)]" : "bg-[var(--aura-muted)]/40"}`} />
                GST 18%
              </button>
            }
          >
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Tap to add</span>
                  <span className="rounded-full bg-[var(--aura-lavender)]/60 px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-purple)]">Gold member</span>
                </div>
                <div className="space-y-1">
                  {AVAILABLE_SERVICES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => addItem(item)}
                      className="flex w-full items-center justify-between gap-1.5 rounded-md bg-[#FBFAFF] px-1.5 py-1.5 text-left transition-colors hover:bg-[var(--aura-lavender)]/40"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[10px] font-semibold text-[var(--aura-heading)]">{item.name}</span>
                        <span className="block text-[9px] text-[var(--aura-muted)]">{item.category}</span>
                      </span>
                      <span className="shrink-0 text-[10px] font-bold text-[var(--aura-purple)]">+₹{item.price}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-2 border-t border-[var(--aura-border)]/60 pt-2">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Payment</span>
                    <span className="text-[9px] text-[var(--aura-muted)]">Walk-in</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {["UPI", "Cash", "Card", "Split"].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => { setPaymentMode(mode); setPrinted(false); }}
                        className={`rounded-md border px-1 py-1 text-[9px] font-bold transition-colors ${paymentMode === mode ? "border-[var(--aura-purple)] bg-[var(--aura-purple)] text-white" : "border-[var(--aura-border)]/70 bg-[#FBFAFF] text-[var(--aura-body)] hover:bg-[var(--aura-lavender)]/40"}`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
                <div className="mb-1.5 flex items-center justify-between border-b border-[var(--aura-border)]/60 pb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Current bill</span>
                  <span className="text-[9px] font-semibold text-[var(--aura-muted)]">{cart.length} items</span>
                </div>
                <div className="max-h-[118px] space-y-1 overflow-y-auto pr-0.5">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex items-center justify-between gap-1.5 text-[10px]">
                      <span className="truncate text-[var(--aura-heading)]">{item.name}</span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <span className="font-bold text-[var(--aura-heading)]">₹{item.price}</span>
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-[var(--aura-muted)] transition-colors hover:text-red-500"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto space-y-1 border-t border-[var(--aura-border)]/60 pt-1.5 text-[10px]">
                  <div className="flex flex-wrap gap-1">
                    {[0, 10, 15].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => { setDiscount(value); setPrinted(false); }}
                        className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${discount === value ? "bg-[var(--aura-purple)] text-white" : "bg-[#FBFAFF] text-[var(--aura-purple)] ring-1 ring-[var(--aura-border)]/70"}`}
                      >
                        {value === 0 ? "No discount" : `${value}% off`}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-[var(--aura-body)]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[var(--aura-heading)]">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount ({discount}%)</span>
                      <span className="font-semibold">-₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  {gstEnabled && (
                    <div className="flex justify-between text-[var(--aura-body)]">
                      <span>GST (18%)</span>
                      <span className="font-semibold text-[var(--aura-heading)]">₹{gstAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-[var(--aura-border)]/60 pt-1 text-xs font-bold text-[var(--aura-heading)]">
                    <span>Total</span>
                    <span className="text-[var(--aura-purple)]">₹{total.toLocaleString("en-IN")}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => { setPrinted(true); setShowReceipt(true); }}
                    className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--aura-purple)] py-1.5 text-[10px] font-semibold text-white shadow-xs transition-all hover:bg-[var(--aura-purple-hover)]"
                  >
                    <Printer className="h-3 w-3" />
                    <span>{printed ? "Invoice sent to WhatsApp!" : "Complete bill"}</span>
                  </button>

                  {printed && (
                    <p className="flex items-center justify-center gap-1 text-center text-[9px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-2.5 w-2.5" /> {paymentMode} captured · invoice queued
                    </p>
                  )}
                </div>
              </div>
            </div>

            {showReceipt && (
              <div className="mt-2 rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-[var(--aura-heading)]">Receipt preview</p>
                    <p className="text-[9px] text-[var(--aura-muted)]">INV-AUR-2084 · {paymentMode} · WhatsApp queued</p>
                  </div>
                  <button type="button" onClick={() => setShowReceipt(false)} className="rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-muted)]">Close</button>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="rounded-md bg-[#FBFAFF] p-1.5">
                    <p className="text-[9px] text-[var(--aura-muted)]">Paid</p>
                    <p className="text-[10px] font-bold text-[var(--aura-heading)]">₹{total.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="rounded-md bg-[#FBFAFF] p-1.5">
                    <p className="text-[9px] text-[var(--aura-muted)]">GST</p>
                    <p className="text-[10px] font-bold text-[var(--aura-heading)]">₹{gstAmount.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="rounded-md bg-[#FBFAFF] p-1.5">
                    <p className="text-[9px] text-[var(--aura-muted)]">Discount</p>
                    <p className="text-[10px] font-bold text-[var(--aura-heading)]">₹{discountAmount.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </div>
            )}
          </AppFrame>
        </div>
      </Container>
    </section>
  );
}
