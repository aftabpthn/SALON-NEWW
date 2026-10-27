"use client";

import { useState } from "react";
import { Trash2, CheckCircle2, Printer, Minus, Plus } from "lucide-react";
import { AppFrame } from "./AppFrame";
import { LandingDecor } from "./LandingDecor";
import { DemoToast, FormError, InlineConfirm } from "./DemoFeedback";
import { useDemoToast } from "@/hooks/useDemoToast";

type ServiceItem = {
  id: string;
  name: string;
  category: string;
  price: number;
};

type CartLine = ServiceItem & { qty: number };

const AVAILABLE_SERVICES: ServiceItem[] = [
  { id: "s1", name: "Stylist Haircut & Blowdry", category: "Hair", price: 1200 },
  { id: "s2", name: "Keratin Gloss Spa Treatment", category: "Hair", price: 2800 },
  { id: "s3", name: "Olaplex Hair Repair Add-on", category: "Add-on", price: 1500 },
  { id: "s4", name: "Radiance Facial Spa", category: "Skin", price: 2200 },
  { id: "s5", name: "Beard Trim & Hot Towel", category: "Grooming", price: 600 },
];

export function POSSandbox() {
  const [cart, setCart] = useState<CartLine[]>([
    { ...AVAILABLE_SERVICES[0], qty: 1 },
    { ...AVAILABLE_SERVICES[1], qty: 1 },
  ]);
  const [customer, setCustomer] = useState("Walk-in guest");
  const [gstEnabled, setGstEnabled] = useState(true);
  const [printed, setPrinted] = useState(false);
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [discount, setDiscount] = useState(0);
  const [showReceipt, setShowReceipt] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [customError, setCustomError] = useState("");
  const { toast, notify } = useDemoToast();

  const resetReceipt = () => {
    setPrinted(false);
    setShowReceipt(false);
  };

  const addItem = (item: ServiceItem) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.id === item.id);
      if (existing) {
        return prev.map((line) => (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setConfirmClear(false);
    resetReceipt();
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((line) => {
        if (line.id !== id) return [line];
        const nextQty = line.qty + delta;
        return nextQty > 0 ? [{ ...line, qty: nextQty }] : [];
      })
    );
    setConfirmClear(false);
    resetReceipt();
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
    setConfirmClear(false);
    resetReceipt();
  };

  const clearBill = () => {
    setCart([]);
    setDiscount(0);
    setConfirmClear(false);
    resetReceipt();
    notify("Bill cleared");
  };

  const addCustomService = () => {
    const price = customPrice.trim() === "" ? Number.NaN : Number(customPrice);
    if (!customName.trim()) {
      setCustomError("Service name is required.");
      return;
    }
    if (!Number.isInteger(price) || price <= 0) {
      setCustomError("Enter a whole price above zero.");
      return;
    }
    addItem({
      id: `custom-${Date.now()}`,
      name: customName.trim(),
      category: "Custom",
      price,
    });
    setCustomName("");
    setCustomPrice("");
    setCustomError("");
    notify("Custom service added");
  };

  const completeBill = () => {
    if (cart.length === 0) {
      notify("Add a service before billing", "error");
      return;
    }
    setPrinted(true);
    setShowReceipt(true);
    notify(`${paymentMode} payment captured`);
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const itemCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const discountAmount = Math.round(subtotal * (discount / 100));
  const taxableTotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = gstEnabled ? Math.round(taxableTotal * 0.18) : 0;
  const total = taxableTotal + gstAmount;
  const customerName = customer.trim() || "Walk-in guest";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FBF8FF] via-[#F6F1FF] to-[#EFE7FF] py-24 md:py-32">
      <LandingDecor variant="soft" />
      <div className="extreme-split-shell">
        <div className="extreme-split">
          {/* Left Info */}
          <div className="extreme-split-text">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--aura-purple)]/15 bg-white/65 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 backdrop-blur-sm shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Interactive Sandbox
            </span>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--aura-heading)] text-balance">
              Test express billing live right now.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--aura-body)]">
              Designed for fast-moving front desks. Add services, change quantities, add a custom charge, and simulate instant digital receipt generation.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={completeBill}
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
                onClick={() => { setPaymentMode("Split"); resetReceipt(); }}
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
          <div className="extreme-split-visual">
            <AppFrame
            title="Express billing"
            breadcrumb={`Billing / ${customerName} checkout`}
            activeNav="Billing"
            toolbar={
              <button
                type="button"
                onClick={() => { setGstEnabled((value) => !value); resetReceipt(); }}
                aria-pressed={gstEnabled}
                className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold transition-colors ${gstEnabled ? "border-[var(--aura-purple)]/25 bg-[var(--aura-lavender)]/60 text-[var(--aura-purple)]" : "border-[var(--aura-border)]/70 bg-white text-[var(--aura-muted)]"}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${gstEnabled ? "bg-[var(--aura-purple)]" : "bg-[var(--aura-muted)]/40"}`} />
                GST 18%
              </button>
            }
          >
            <DemoToast toast={toast} />
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Tap to add</span>
                  <span className="rounded-full bg-[var(--aura-lavender)]/60 px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-purple)]">Gold member</span>
                </div>
                <div className="space-y-1">
                  {AVAILABLE_SERVICES.map((item) => {
                    const inCart = cart.find((line) => line.id === item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => addItem(item)}
                        className="flex w-full items-center justify-between gap-1.5 rounded-md bg-[#FBFAFF] px-1.5 py-1.5 text-left transition-colors hover:bg-[var(--aura-lavender)]/40"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[10px] font-semibold text-[var(--aura-heading)]">{item.name}</span>
                          <span className="block text-[9px] text-[var(--aura-muted)]">{item.category}{inCart ? ` · ${inCart.qty} in bill` : ""}</span>
                        </span>
                        <span className="shrink-0 text-[10px] font-bold text-[var(--aura-purple)]">+₹{item.price}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2 border-t border-[var(--aura-border)]/60 pt-2">
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Custom service</p>
                  <div className="flex items-center gap-1">
                    <input
                      value={customName}
                      onChange={(e) => { setCustomName(e.target.value); setCustomError(""); }}
                      placeholder="Service name"
                      aria-label="Custom service name"
                      className="min-w-0 flex-1 rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-1 text-[10px] outline-none focus:border-[var(--aura-purple)]"
                    />
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={customPrice}
                      onChange={(e) => { setCustomPrice(e.target.value); setCustomError(""); }}
                      placeholder="₹"
                      aria-label="Custom service price"
                      className="w-12 rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1 py-1 text-[10px] outline-none focus:border-[var(--aura-purple)]"
                    />
                    <button type="button" onClick={addCustomService} aria-label="Add custom service" className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--aura-purple)] text-white">
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                  <FormError>{customError}</FormError>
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
                        onClick={() => { setPaymentMode(mode); resetReceipt(); }}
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
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-semibold text-[var(--aura-muted)]">{itemCount} items</span>
                    <button type="button" onClick={() => setConfirmClear(true)} disabled={cart.length === 0} className="rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-muted)] disabled:opacity-40">Clear</button>
                  </div>
                </div>

                <input
                  value={customer}
                  onChange={(e) => { setCustomer(e.target.value); resetReceipt(); }}
                  aria-label="Customer name"
                  placeholder="Customer name"
                  className="mb-1.5 w-full rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-1 text-[10px] outline-none focus:border-[var(--aura-purple)]"
                />

                {confirmClear && (
                  <div className="mb-1.5">
                    <InlineConfirm
                      title="Clear this bill?"
                      description="All services and custom charges will be removed."
                      confirmLabel="Clear bill"
                      onConfirm={clearBill}
                      onCancel={() => setConfirmClear(false)}
                    />
                  </div>
                )}

                <div className="max-h-[118px] space-y-1 overflow-y-auto pr-0.5">
                  {cart.length === 0 && (
                    <p className="py-5 text-center text-[10px] text-[var(--aura-muted)]">Add a service to start the bill.</p>
                  )}
                  {cart.map((line) => (
                    <div key={line.id} className="flex items-center gap-1.5 border-b border-[var(--aura-border)]/30 pb-1 text-[10px] last:border-0">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[var(--aura-heading)]">{line.name}</p>
                        <p className="text-[9px] text-[var(--aura-muted)]">₹{line.price} each</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button type="button" onClick={() => changeQty(line.id, -1)} aria-label={`Decrease ${line.name}`} className="grid h-5 w-5 place-items-center rounded border border-[var(--aura-border)]/70 bg-[#FBFAFF] text-[var(--aura-muted)] hover:text-[var(--aura-heading)]">
                          <Minus className="h-2.5 w-2.5" aria-hidden="true" />
                        </button>
                        <span className="w-4 text-center font-bold tabular-nums text-[var(--aura-heading)]">{line.qty}</span>
                        <button type="button" onClick={() => changeQty(line.id, 1)} aria-label={`Increase ${line.name}`} className="grid h-5 w-5 place-items-center rounded border border-[var(--aura-border)]/70 bg-[#FBFAFF] text-[var(--aura-muted)] hover:text-[var(--aura-heading)]">
                          <Plus className="h-2.5 w-2.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="w-12 shrink-0 text-right font-bold text-[var(--aura-heading)] tabular-nums">₹{(line.price * line.qty).toLocaleString("en-IN")}</span>
                      <button type="button" onClick={() => removeItem(line.id)} className="shrink-0 text-[var(--aura-muted)] transition-colors hover:text-red-500" aria-label={`Remove ${line.name}`}>
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-auto space-y-1 border-t border-[var(--aura-border)]/60 pt-1.5 text-[10px]">
                  <div className="flex flex-wrap gap-1">
                    {[0, 10, 15].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => { setDiscount(value); resetReceipt(); }}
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
                    onClick={completeBill}
                    disabled={cart.length === 0}
                    className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--aura-purple)] py-1.5 text-[10px] font-semibold text-white shadow-xs transition-all hover:bg-[var(--aura-purple-hover)] disabled:opacity-40"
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

            {showReceipt && cart.length > 0 && (
              <div className="mt-2 rounded-lg border border-[var(--aura-border)]/60 bg-white p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-[var(--aura-heading)]">Receipt preview · {customerName}</p>
                    <p className="text-[9px] text-[var(--aura-muted)]">INV-AUR-2084 · {paymentMode} · WhatsApp queued</p>
                  </div>
                  <button type="button" onClick={() => setShowReceipt(false)} className="rounded-md border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-muted)]">Close</button>
                </div>
                <div className="mb-1.5 max-h-16 space-y-0.5 overflow-y-auto border-t border-[var(--aura-border)]/40 pt-1">
                  {cart.map((line) => (
                    <div key={line.id} className="flex justify-between gap-2 text-[9px] text-[var(--aura-muted)]">
                      <span className="min-w-0 truncate">{line.qty} × {line.name}</span>
                      <span className="shrink-0 font-semibold text-[var(--aura-heading)]">₹{(line.price * line.qty).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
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
        </div>
      </div>
    </section>
  );
}
