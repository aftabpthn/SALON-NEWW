"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LandingDecor } from "./LandingDecor";
import { AppFrame } from "./AppFrame";
import { DemoToast, FormError, InlineConfirm } from "./DemoFeedback";
import { useDemoToast } from "@/hooks/useDemoToast";
import {
  Boxes,
  AlertTriangle,
  ShoppingCart,
  TrendingDown,
  Truck,
  History,
  Crown,
  Sparkles,
  Wallet,
  Coins,
  Gift,
  CreditCard,
  Clock,
  MessageSquare,
  Plus,
  Cake,
  UserCheck,
  Star,
  Tag,
  Users,
  BarChart2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

/* ── Scroll Reveal Hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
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
  comingSoon = false,
  active,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  comingSoon?: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <>
      <div className="flex items-center gap-2.5 min-w-0">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-[var(--aura-purple)] text-white" : "bg-white/70 text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/10"}`}>
          {active ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
        </span>
        <span className={`truncate text-xs font-medium ${active ? "text-[var(--aura-purple)]" : "text-[var(--aura-heading)]"}`}>{label}</span>
      </div>
      {comingSoon && (
        <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 uppercase tracking-wider shrink-0">
          Coming Soon
        </span>
      )}
    </>
  );

  return (
    <li className={`flex items-center justify-between gap-2 rounded-full border px-3 py-2 shadow-[var(--aura-shadow-xs)] backdrop-blur-md transition-all duration-300 ${active ? "border-[var(--aura-purple)]/20 bg-white/75 shadow-[0_10px_30px_rgba(109,63,209,0.08)] ring-1 ring-white/50" : "border-white/55 bg-white/35 hover:border-[var(--aura-purple)]/18 hover:bg-white/60"}`}>
      {onClick ? (
        <button type="button" onClick={onClick} className="flex w-full items-center justify-between gap-2 text-left">
          {content}
        </button>
      ) : content}
    </li>
  );
}

/* ── Inventory UI Showcase ── */
function InventoryMockup({ activeFeature = "Live stock tracking" }: { activeFeature?: string }) {
  const [stockItems, setStockItems] = useState([
    {
      name: "L'Oréal Serie Expert Shampoo 500ml",
      sku: "LOR-SH-500",
      category: "Retail",
      inStock: 18,
      minStock: 5,
      status: "In Stock",
      cost: "₹1,450",
      unit: "bottle",
    },
    {
      name: "Olaplex No. 1 Bond Multiplier 525ml",
      sku: "OLA-B1-525",
      category: "In-Salon",
      inStock: 2,
      minStock: 4,
      status: "Low Stock",
      cost: "₹6,200",
      unit: "bottle",
    },
    {
      name: "Wella Koleston Perfect 60g #5/0",
      sku: "WEL-KP-50",
      category: "In-Salon",
      inStock: 24,
      minStock: 10,
      status: "In Stock",
      cost: "₹580",
      unit: "tube",
    },
    {
      name: "Moroccanoil Treatment Original 100ml",
      sku: "MOR-TR-100",
      category: "Retail",
      inStock: 0,
      minStock: 6,
      status: "Out of Stock",
      cost: "₹3,150",
      unit: "bottle",
    },
  ]);
  const [selectedSku, setSelectedSku] = useState("OLA-B1-525");
  const emptyDraft = {
    name: "",
    sku: "",
    category: "Retail",
    inStock: "",
    minStock: "",
    cost: "",
    unit: "unit",
  };
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState<"stock" | "panel" | null>(null);
  const [customRows, setCustomRows] = useState<Record<string, string[][]>>({});
  const [selectedPanelRow, setSelectedPanelRow] = useState(0);
  const [recordDraft, setRecordDraft] = useState({ label: "", value: "", detail: "" });
  const { toast, notify } = useDemoToast();
  const selectedItem = stockItems.find((item) => item.sku === selectedSku) ?? null;
  const lowStockCount = stockItems.filter((item) => item.inStock <= item.minStock).length;
  const isStockLedger = activeFeature === "Live stock tracking";
  const getStatus = (inStock: number, minStock: number) => {
    if (inStock <= 0) return "Out of Stock";
    if (inStock <= minStock) return "Low Stock";
    return "In Stock";
  };

  /* eslint-disable react-hooks/set-state-in-effect -- reset transient demo form state when the active inventory feature changes */
  useEffect(() => {
    setFormMode(null);
    setErrors({});
    setConfirmDelete(null);
    setSelectedPanelRow(0);
    setRecordDraft({ label: "", value: "", detail: "" });
  }, [activeFeature]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const startCreate = () => {
    setErrors({});
    setConfirmDelete(null);
    if (!isStockLedger) {
      setRecordDraft({ label: "", value: "", detail: "" });
      setFormMode("create");
      return;
    }

    setDraft(emptyDraft);
    setFormMode("create");
  };

  const startEdit = () => {
    setErrors({});
    setConfirmDelete(null);
    if (!isStockLedger) {
      const row = panelRows[selectedPanelRow] ?? panelRows[0];
      if (!row) return;
      setRecordDraft({ label: row[0], value: row[1], detail: row[2] });
      setFormMode("edit");
      return;
    }

    if (!selectedItem) return;
    setDraft({
      name: selectedItem.name,
      sku: selectedItem.sku,
      category: selectedItem.category,
      inStock: String(selectedItem.inStock),
      minStock: String(selectedItem.minStock),
      cost: selectedItem.cost,
      unit: selectedItem.unit,
    });
    setFormMode("edit");
  };

  const saveDraft = () => {
    if (!isStockLedger) {
      const nextErrors: Record<string, string> = {};
      if (!recordDraft.label.trim()) nextErrors.label = "Record name is required.";
      if (!recordDraft.value.trim()) nextErrors.value = "Value is required.";
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      const row = [
        recordDraft.label.trim(),
        recordDraft.value.trim(),
        recordDraft.detail.trim() || "No extra detail",
      ];

      setCustomRows((rowsByFeature) => {
        const rows = rowsByFeature[activeFeature] ?? panelRows;
        const nextRows = formMode === "edit"
          ? rows.map((existing, index) => (index === selectedPanelRow ? row : existing))
          : [...rows, row];
        setSelectedPanelRow(formMode === "edit" ? selectedPanelRow : nextRows.length - 1);
        return { ...rowsByFeature, [activeFeature]: nextRows };
      });
      setFormMode(null);
      setErrors({});
      notify(formMode === "edit" ? "Record updated" : "Record created");
      return;
    }

    const nextErrors: Record<string, string> = {};
    const name = draft.name.trim();
    const sku = draft.sku.trim();
    const unit = draft.unit.trim();
    const costValue = Number(draft.cost.replace(/[^\d.]/g, ""));
    const inStock = draft.inStock.trim() === "" ? Number.NaN : Number(draft.inStock);
    const minStock = draft.minStock.trim() === "" ? Number.NaN : Number(draft.minStock);

    if (!name) nextErrors.name = "Product name is required.";
    if (!sku) {
      nextErrors.sku = "SKU is required.";
    } else if (stockItems.some((item) => item.sku.toLowerCase() === sku.toLowerCase() && !(formMode === "edit" && item.sku === selectedSku))) {
      nextErrors.sku = "This SKU already exists.";
    }
    if (!unit) nextErrors.unit = "Unit is required.";
    if (draft.cost.trim() === "" || !Number.isFinite(costValue) || costValue < 0) {
      nextErrors.cost = "Enter a valid price.";
    }
    if (!Number.isInteger(inStock) || inStock < 0) {
      nextErrors.inStock = "Enter a whole number.";
    }
    if (!Number.isInteger(minStock) || minStock < 0) {
      nextErrors.minStock = "Enter a whole number.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const item = {
      name,
      sku,
      category: draft.category,
      inStock,
      minStock,
      status: getStatus(inStock, minStock),
      cost: `₹${Math.round(costValue).toLocaleString("en-IN")}`,
      unit,
    };

    setStockItems((items) => (
      formMode === "edit"
        ? items.map((existing) => (existing.sku === selectedSku ? item : existing))
        : [...items, item]
    ));
    setSelectedSku(sku);
    setFormMode(null);
    setErrors({});
    notify(formMode === "edit" ? "Inventory item updated" : "Inventory item created");
  };

  const requestDelete = () => {
    if (isStockLedger ? !selectedItem : panelRows.length === 0) return;
    setFormMode(null);
    setErrors({});
    setConfirmDelete(isStockLedger ? "stock" : "panel");
  };

  const deleteStockItem = () => {
    if (!selectedItem) return;
    const deletedName = selectedItem.name;
    setStockItems((items) => {
      const remaining = items.filter((item) => item.sku !== selectedSku);
      setSelectedSku(remaining[0]?.sku ?? "");
      return remaining;
    });
    setConfirmDelete(null);
    notify(`${deletedName} deleted`);
  };

  const deletePanelRow = () => {
    const deletedName = panelRows[selectedPanelRow]?.[0] ?? "Record";
    setCustomRows((rowsByFeature) => {
      const rows = rowsByFeature[activeFeature] ?? panelRows;
      const nextRows = rows.filter((_, index) => index !== selectedPanelRow);
      setSelectedPanelRow(Math.max(0, Math.min(selectedPanelRow, nextRows.length - 1)));
      return { ...rowsByFeature, [activeFeature]: nextRows };
    });
    setConfirmDelete(null);
    notify(`${deletedName} deleted`);
  };

  const panels = {
    "Service consumption": {
      title: "Service Consumption",
      meta: "Auto deducted",
      summary: "Keratin service used 3 items",
      rows: [["Shampoo", "-20ml", "Deducted after checkout"], ["Bond multiplier", "-12ml", "Mapped to keratin recipe"], ["Treatment mask", "-35g", "Cost added to service margin"]],
      accent: "from-sky-500 to-blue-600",
      footer: "Consumption recipes convert every service into accurate stock movement.",
    },
    "Purchase orders (PO)": {
      title: "Purchase Order Desk",
      meta: "Draft ready",
      summary: "PO #1085 to Wella",
      rows: [["Low items", `${lowStockCount} SKUs`, "Added automatically"], ["Supplier", "Wella Professional", "Best last price"], ["Expected", "Tomorrow", "Based on lead time"]],
      accent: "from-violet-500 to-indigo-500",
      footer: "POs can be created before stock-outs block appointments.",
    },
    "Low-stock alerts": {
      title: "Low-Stock Alert Center",
      meta: `${lowStockCount} alerts`,
      summary: "Moroccanoil needs reorder",
      rows: [["Critical", "0 / 6 min", "Retail sale blocked"], ["Warning", "2 / 4 min", "Olaplex reorder suggested"], ["Safe", "2 days", "Before weekend rush"]],
      accent: "from-amber-500 to-orange-500",
      footer: "Alerts are prioritized by service impact and supplier lead time.",
    },
    "Retail product sales": {
      title: "Retail Sales Shelf",
      meta: "Attach rate",
      summary: "₹18,400 retail this week",
      rows: [["Top seller", "Shampoo 500ml", "12 units sold"], ["Recommended", "Hair serum", "After color service"], ["Margin", "48%", "Visible before discount"]],
      accent: "from-emerald-500 to-teal-500",
      footer: "Front desk can sell retail products from the same stock ledger.",
    },
    "Supplier records": {
      title: "Supplier Records",
      meta: "3 vendors",
      summary: "Best price matched",
      rows: [["Wella", "1 day lead", "Color inventory"], ["Olaplex", "3 day lead", "Bond treatments"], ["L'Oréal", "2 day lead", "Retail shampoo"]],
      accent: "from-cyan-500 to-sky-500",
      footer: "Supplier price, lead time and SKU mapping stay connected to PO creation.",
    },
    "Stock audit history": {
      title: "Stock Audit History",
      meta: "Traceable",
      summary: "Last audit variance: -₹820",
      rows: [["Aug 19", "Stock +3", "Manual correction"], ["Aug 18", "Service -12ml", "Keratin recipe"], ["Aug 17", "PO received", "Invoice matched"]],
      accent: "from-slate-700 to-slate-500",
      footer: "Every create, update, delete and stock movement is visible in the audit trail.",
    },
  };
  const panel = panels[activeFeature as keyof typeof panels];
  const panelRows = panel ? (customRows[activeFeature] ?? panel.rows) : [];

  const totalUnits = stockItems.reduce((sum, item) => sum + item.inStock, 0);
  const kpis = [
    { label: "SKUs", value: `${stockItems.length}` },
    { label: "Low / out", value: `${lowStockCount}` },
    { label: "Units", value: `${totalUnits}` },
  ];
  const actionButtons = (
    <>
      <button type="button" onClick={startEdit} disabled={isStockLedger ? !selectedItem : panelRows.length === 0} className="rounded-md border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-heading)] transition hover:border-[var(--aura-purple)]/30 disabled:opacity-40">Edit</button>
      <button type="button" onClick={requestDelete} disabled={isStockLedger ? !selectedItem : panelRows.length === 0} className="rounded-md border border-red-100 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-40">Delete</button>
    </>
  );

  return (
    <AppFrame title="Inventory" breadcrumb={`Inventory / ${activeFeature}`} activeNav="Inventory" toolbar={
      <button type="button" onClick={startCreate} aria-label={isStockLedger ? "Add inventory item" : `Create ${activeFeature}`} className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white">
        <Plus className="h-3 w-3" aria-hidden="true" /> <span className="hidden sm:inline">{isStockLedger ? "Add item" : "Create"}</span>
      </button>
    }>
      <div className="space-y-2">
        <DemoToast toast={toast} />
        {confirmDelete === "stock" && selectedItem && (
          <InlineConfirm
            title={`Delete ${selectedItem.name}?`}
            description="This item will be removed from the stock ledger for this demo session."
            onConfirm={deleteStockItem}
            onCancel={() => setConfirmDelete(null)}
          />
        )}
        {confirmDelete === "panel" && panelRows[selectedPanelRow] && (
          <InlineConfirm
            title={`Delete ${panelRows[selectedPanelRow][0]}?`}
            description={`This record will be removed from ${activeFeature}.`}
            onConfirm={deletePanelRow}
            onCancel={() => setConfirmDelete(null)}
          />
        )}
        {formMode && (
          <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[var(--aura-heading)]">{isStockLedger ? (formMode === "create" ? "Create inventory item" : "Edit selected stock") : `${formMode === "create" ? "Create" : "Edit"} ${activeFeature}`}</p>
                <p className="text-[9px] text-[var(--aura-muted)]">{isStockLedger ? "Update stock, price, SKU, category and unit." : `Update this record under ${activeFeature}.`}</p>
              </div>
              <button type="button" onClick={() => { setFormMode(null); setErrors({}); }} className="shrink-0 rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
            </div>
            {isStockLedger ? (
              <div className="grid gap-1.5 sm:grid-cols-2">
                <div>
                  <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Product name" aria-invalid={Boolean(errors.name)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.name}</FormError>
                </div>
                <div>
                  <input value={draft.sku} onChange={(e) => setDraft({ ...draft, sku: e.target.value })} placeholder="SKU" aria-invalid={Boolean(errors.sku)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.sku}</FormError>
                </div>
                <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} aria-label="Category" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]">
                  <option>Retail</option>
                  <option>In-Salon</option>
                </select>
                <div>
                  <input value={draft.cost} onChange={(e) => setDraft({ ...draft, cost: e.target.value })} inputMode="decimal" placeholder="Price / cost" aria-invalid={Boolean(errors.cost)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.cost}</FormError>
                </div>
                <div>
                  <input type="number" min="0" step="1" value={draft.inStock} onChange={(e) => setDraft({ ...draft, inStock: e.target.value })} placeholder="Current stock" aria-invalid={Boolean(errors.inStock)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.inStock}</FormError>
                </div>
                <div>
                  <input type="number" min="0" step="1" value={draft.minStock} onChange={(e) => setDraft({ ...draft, minStock: e.target.value })} placeholder="Minimum stock" aria-invalid={Boolean(errors.minStock)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.minStock}</FormError>
                </div>
                <div>
                  <input value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value })} placeholder="Unit: bottle / tube / ml" aria-invalid={Boolean(errors.unit)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.unit}</FormError>
                </div>
                <button type="button" onClick={saveDraft} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm">{formMode === "create" ? "Create item" : "Save changes"}</button>
              </div>
            ) : (
              <div className="grid gap-1.5 sm:grid-cols-2">
                <div>
                  <input value={recordDraft.label} onChange={(e) => setRecordDraft({ ...recordDraft, label: e.target.value })} placeholder="Record name" aria-invalid={Boolean(errors.label)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.label}</FormError>
                </div>
                <div>
                  <input value={recordDraft.value} onChange={(e) => setRecordDraft({ ...recordDraft, value: e.target.value })} placeholder="Value" aria-invalid={Boolean(errors.value)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                  <FormError>{errors.value}</FormError>
                </div>
                <input value={recordDraft.detail} onChange={(e) => setRecordDraft({ ...recordDraft, detail: e.target.value })} placeholder="Detail (optional)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] sm:col-span-2" />
                <button type="button" onClick={saveDraft} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-2">{formMode === "create" ? `Create ${activeFeature}` : "Save changes"}</button>
              </div>
            )}
          </div>
        )}

        {panel ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">{panel.title} · {panel.meta}</p>
                <p className="truncate text-sm font-bold text-[var(--aura-heading)]">{panel.summary}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">{actionButtons}</div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
              <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
                <span>Record</span>
                <span>Value</span>
              </div>
              {panelRows.map(([label, value, detail], index) => (
                <div
                  key={`${label}-${index}`}
                  onClick={() => setSelectedPanelRow(index)}
                  className={`flex cursor-pointer items-center justify-between gap-2 border-b border-[var(--aura-border)]/40 px-3 py-2 last:border-0 transition-colors ${selectedPanelRow === index ? "bg-[var(--aura-lavender)]/45" : "hover:bg-[#FBFAFF]"}`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{label}</p>
                    <p className="truncate text-[10px] text-[var(--aura-muted)]">{detail}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">{value}</p>
                    <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-700">
                      <span className="h-1 w-1 rounded-full bg-emerald-500" aria-hidden="true" /> Active
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="flex items-start gap-1.5 rounded-lg bg-[#FBFAFF] px-2.5 py-2 text-[10px] leading-relaxed text-[var(--aura-muted)]">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--aura-purple)]/50" aria-hidden="true" />
              {panel.footer}
            </p>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">Real-time stock ledger</p>
                <p className="truncate text-sm font-bold text-[var(--aura-heading)]">Auto consumption on checkout</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">{actionButtons}</div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
                  <p className="truncate text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">{kpi.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--aura-heading)] tabular-nums">{kpi.value}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
              <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
                <span>Product</span>
                <span>Stock</span>
              </div>
              {stockItems.map((item) => (
                <div
                  key={item.sku}
                  onClick={() => setSelectedSku(item.sku)}
                  className={`flex cursor-pointer items-center justify-between gap-2 border-b border-[var(--aura-border)]/40 px-3 py-2 last:border-0 transition-colors ${selectedSku === item.sku ? "bg-[var(--aura-lavender)]/45" : "hover:bg-[#FBFAFF]"}`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{item.name}</p>
                    <p className="flex items-center gap-1.5 truncate text-[9px] text-[var(--aura-muted)]">
                      <span className="shrink-0 rounded bg-[var(--aura-lavender)]/70 px-1 py-0.5 font-semibold text-[var(--aura-purple)]">{item.category}</span>
                      {item.sku} · {item.cost}/{item.unit}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-right text-[10px] text-[var(--aura-muted)] tabular-nums">
                      <span className="text-[11px] font-bold text-[var(--aura-heading)]">{item.inStock}</span>/{item.minStock}
                    </span>
                    {item.status === "In Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700">
                        <span className="h-1 w-1 rounded-full bg-emerald-500" aria-hidden="true" /> In stock
                      </span>
                    )}
                    {item.status === "Low Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-700">
                        <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" /> Low
                      </span>
                    )}
                    {item.status === "Out of Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-red-700">
                        <TrendingDown className="h-2.5 w-2.5" aria-hidden="true" /> Reorder
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="flex items-start gap-1.5 rounded-lg bg-[#FBFAFF] px-2.5 py-2 text-[10px] leading-relaxed text-[var(--aura-muted)]">
              <Truck className="mt-0.5 h-3 w-3 shrink-0 text-[var(--aura-purple)]" aria-hidden="true" />
              Selected {selectedItem?.sku ?? "no item"} · Saved for this demo session · Expected tomorrow
            </p>
          </>
        )}
      </div>
    </AppFrame>
  );
}

/* ── Memberships & Loyalty Dashboard ── */
function MembershipDashboard({ activeFeature = "Tiered memberships" }: { activeFeature?: string }) {
  const seedRows: Record<string, string[][]> = {
    "Tiered memberships": [["Gold Privilege", "₹9,999/yr", "15% off + monthly scalp spa"], ["Platinum Elite", "₹18,999/yr", "20% off + priority booking"], ["Family Club", "₹24,999/yr", "Shared benefits for 4 members"]],
    "Custom prepaid packages": [["Bridal Glow Series", "₹18,500", "6 sessions tracked automatically"], ["Hair Revival Pack", "₹8,999", "4 spas + 2 trims"], ["Grooming Pass", "₹4,500", "6 beard/hair services"]],
    "Wallet recharge bonus": [["Recharge ₹10,000", "+15%", "Customer gets ₹11,500 credit"], ["Recharge ₹5,000", "+8%", "Customer gets ₹5,400 credit"], ["Family Wallet", "Shared", "Can be used by linked members"]],
    "Points-per-rupee reward": [["Service spend", "1 pt / ₹10", "Standard earning rule"], ["Retail spend", "2 pt / ₹10", "Pushes product sales"], ["Redemption", "100 pts = ₹50", "Applied at POS"]],
    "Digital gift cards": [["Birthday Card", "₹2,000", "WhatsApp delivery"], ["Festive Voucher", "₹5,000", "Limited validity"], ["Corporate Pack", "₹25,000", "Bulk issue ready"]],
    "Prepaid service balance": [["Hair Spa", "3 left", "Expires in 42 days"], ["Facial Cleanup", "2 left", "OTP redemption enabled"], ["Blowdry", "5 left", "Transferable to family"]],
    "Flexible OTP redemption": [["Priya Sharma", "Verified", "OTP used at POS"], ["Naina Kapoor", "Pending", "OTP expires in 8 min"], ["Family member", "Allowed", "Shared wallet redemption"]],
    "WhatsApp expiry alerts": [["Wallet expiry", "18 days", "Reminder scheduled"], ["Package expiry", "7 days", "Offer follow-up ready"], ["Points expiry", "30 days", "Win-back message queued"]],
  };
  const [rowsByFeature, setRowsByFeature] = useState(seedRows);
  const [selectedRow, setSelectedRow] = useState(0);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [draft, setDraft] = useState({ name: "", value: "", detail: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { toast, notify } = useDemoToast();
  const rows = rowsByFeature[activeFeature] ?? seedRows["Tiered memberships"];

  /* eslint-disable react-hooks/set-state-in-effect -- reset transient demo form state when the active membership feature changes */
  useEffect(() => {
    setSelectedRow(0);
    setFormMode(null);
    setErrors({});
    setConfirmDelete(false);
  }, [activeFeature]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const startCreate = () => {
    setDraft({ name: "", value: "", detail: "" });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("create");
  };
  const startEdit = () => {
    const row = rows[selectedRow] ?? rows[0];
    if (!row) return;
    setDraft({ name: row[0], value: row[1], detail: row[2] });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("edit");
  };
  const saveDraft = () => {
    const nextErrors: Record<string, string> = {};
    if (!draft.name.trim()) nextErrors.name = "Plan name is required.";
    if (!draft.value.trim()) nextErrors.value = "Price or value is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const row = [draft.name.trim(), draft.value.trim(), draft.detail.trim() || "No extra benefit detail"];
    setRowsByFeature((current) => {
      const currentRows = current[activeFeature] ?? rows;
      const nextRows = formMode === "edit" ? currentRows.map((item, index) => (index === selectedRow ? row : item)) : [...currentRows, row];
      setSelectedRow(formMode === "edit" ? selectedRow : nextRows.length - 1);
      return { ...current, [activeFeature]: nextRows };
    });
    setFormMode(null);
    setErrors({});
    notify(formMode === "edit" ? "Plan updated" : "Plan created");
  };
  const requestDelete = () => {
    if (rows.length === 0) return;
    setFormMode(null);
    setErrors({});
    setConfirmDelete(true);
  };
  const deleteRow = () => {
    const deletedName = rows[selectedRow]?.[0] ?? "Plan";
    setRowsByFeature((current) => {
      const currentRows = current[activeFeature] ?? rows;
      const nextRows = currentRows.filter((_, index) => index !== selectedRow);
      setSelectedRow(Math.max(0, Math.min(selectedRow, nextRows.length - 1)));
      return { ...current, [activeFeature]: nextRows };
    });
    setConfirmDelete(false);
    notify(`${deletedName} deleted`);
  };

  const kpis = [
    { label: "Active members", value: "482" },
    { label: "Wallet reserves", value: "₹14.2L" },
    { label: "Plans", value: `${rows.length}` },
  ];

  return (
    <AppFrame title="Memberships" breadcrumb={`Memberships / ${activeFeature}`} activeNav="Memberships" toolbar={
      <button type="button" onClick={startCreate} aria-label="Create membership plan" className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white">
        <Plus className="h-3 w-3" aria-hidden="true" /> <span className="hidden sm:inline">New plan</span>
      </button>
    }>
      <div className="space-y-2">
        <DemoToast toast={toast} />
        {confirmDelete && rows[selectedRow] && (
          <InlineConfirm
            title={`Delete ${rows[selectedRow][0]}?`}
            description={`This plan will be removed from ${activeFeature}.`}
            onConfirm={deleteRow}
            onCancel={() => setConfirmDelete(false)}
          />
        )}
        {formMode && (
          <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[var(--aura-heading)]">{formMode === "create" ? "Create" : "Edit"} {activeFeature}</p>
                <p className="text-[9px] text-[var(--aura-muted)]">Update the plan name, value and benefit.</p>
              </div>
              <button type="button" onClick={() => { setFormMode(null); setErrors({}); }} className="shrink-0 rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-3">
              <div>
                <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Plan name" aria-invalid={Boolean(errors.name)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.name}</FormError>
              </div>
              <div>
                <input value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} placeholder="Price / value" aria-invalid={Boolean(errors.value)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.value}</FormError>
              </div>
              <input value={draft.detail} onChange={(e) => setDraft({ ...draft, detail: e.target.value })} placeholder="Benefit / detail (optional)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
              <button type="button" onClick={saveDraft} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-3">{formMode === "create" ? "Create plan" : "Save changes"}</button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">Loyalty program</p>
            <p className="truncate text-sm font-bold text-[var(--aura-heading)]">{activeFeature}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={startEdit} disabled={rows.length === 0} className="rounded-md border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-heading)] transition hover:border-[var(--aura-purple)]/30 disabled:opacity-40">Edit</button>
            <button type="button" onClick={requestDelete} disabled={rows.length === 0} className="rounded-md border border-red-100 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-40">Delete</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
              <p className="truncate text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">{kpi.label}</p>
              <p className="mt-0.5 text-sm font-bold text-[var(--aura-heading)] tabular-nums">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
          <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
            <span>Plan</span>
            <span>Value</span>
          </div>
          {rows.map(([name, value, detail], index) => (
            <div
              key={`${name}-${index}`}
              onClick={() => setSelectedRow(index)}
              className={`flex cursor-pointer items-center justify-between gap-2 border-b border-[var(--aura-border)]/40 px-3 py-2 last:border-0 transition-colors ${selectedRow === index ? "bg-[var(--aura-lavender)]/45" : "hover:bg-[#FBFAFF]"}`}
            >
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{name}</p>
                <p className="truncate text-[10px] text-[var(--aura-muted)]">{detail}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">{value}</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" /> Active
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="flex items-start gap-1.5 rounded-lg bg-[#FBFAFF] px-2.5 py-2 text-[10px] leading-relaxed text-[var(--aura-muted)]">
          <Gift className="mt-0.5 h-3 w-3 shrink-0 text-[var(--aura-purple)]" aria-hidden="true" />
          Selected {rows[selectedRow]?.[0] ?? "no plan"} · Saved for this demo session · Auto renewals on
        </p>
      </div>
    </AppFrame>
  );
}

/* ── Marketing Automation Flow Showcase ── */
function MarketingAutomationMockup({ activeFeature = "WhatsApp campaigns" }: { activeFeature?: string }) {
  const dashboards = {
    "WhatsApp campaigns": {
      title: "WhatsApp Campaign Cockpit",
      summary: "8 flows running today",
      metric: "42% reply rate",
      footer: "Broadcasts, follow-ups and offer reminders stay automated without staff chasing manually.",
      campaigns: [
        { title: "Weekend Slots Push", trigger: "Friday 11 AM", audience: "318 clients", channel: "WhatsApp", roi: "41 bookings (₹72,800 rev)", badge: "Live" },
        { title: "Hair Spa Upsell", trigger: "After haircut bill", audience: "126 clients", channel: "WhatsApp", roi: "19 add-ons booked", badge: "Upsell" },
        { title: "Festival Glow Offer", trigger: "Manual segment launch", audience: "540 clients", channel: "WhatsApp", roi: "₹1.2L pipeline", badge: "Promo" },
      ],
    },
    "Birthday greeting offers": {
      title: "Birthday Offer Engine",
      summary: "18 birthdays this week",
      metric: "72% claim rate",
      footer: "Birthday greetings are converted into timed offers, not generic messages.",
      campaigns: [
        { title: "Birthday Celebration Treat", trigger: "Birthday in next 7 days", audience: "18 clients", channel: "WhatsApp + SMS", roi: "13 vouchers claimed", badge: "Automated" },
        { title: "VIP Birthday Upgrade", trigger: "Gold member birthday", audience: "5 clients", channel: "WhatsApp", roi: "₹28,400 booked", badge: "VIP" },
        { title: "Family Birthday Nudge", trigger: "Linked member birthday", audience: "11 families", channel: "WhatsApp", roi: "8 group visits", badge: "Family" },
      ],
    },
    "Inactive client win-back": {
      title: "Win-Back Automation",
      summary: "142 clients targeted",
      metric: "34 bookings recovered",
      footer: "Inactive clients get the right offer based on last service and spend history.",
      campaigns: [
        { title: "45-Day No Visit", trigger: "No visit in 45 days", audience: "142 clients", channel: "WhatsApp", roi: "34 bookings (₹58,400 rev)", badge: "High ROI" },
        { title: "Lost Keratin Client", trigger: "No keratin in 90 days", audience: "38 clients", channel: "WhatsApp", roi: "9 premium bookings", badge: "Premium" },
        { title: "Dormant VIP Recovery", trigger: "VIP inactive 60 days", audience: "24 clients", channel: "Call + WhatsApp", roi: "₹44,000 recovered", badge: "VIP" },
      ],
    },
    "Appointment reminders": {
      title: "Reminder Timeline",
      summary: "96 reminders queued",
      metric: "28% fewer no-shows",
      footer: "Clients receive reminders at the right time with confirm/reschedule actions.",
      campaigns: [
        { title: "T-24 Hour Reminder", trigger: "One day before visit", audience: "56 appointments", channel: "WhatsApp", roi: "48 confirmed", badge: "Confirm" },
        { title: "T-3 Hour Reminder", trigger: "Same-day visit", audience: "31 appointments", channel: "WhatsApp", roi: "6 rescheduled early", badge: "Smart" },
        { title: "Late Arrival Alert", trigger: "10 min overdue", audience: "9 clients", channel: "WhatsApp", roi: "5 arrivals recovered", badge: "Live" },
      ],
    },
    "Google review requests": {
      title: "Review Growth Engine",
      summary: "4.9 rating protected",
      metric: "180+ reviews",
      footer: "Happy clients are asked for reviews while poor experiences route to service recovery.",
      campaigns: [
        { title: "Post-Service Review Collector", trigger: "2 hours after bill", audience: "All completed visits", channel: "WhatsApp", roi: "4.9 ★ (180+ reviews)", badge: "Reputation" },
        { title: "5-Star Fast Link", trigger: "Positive feedback", audience: "64 clients", channel: "WhatsApp", roi: "37 new reviews", badge: "Growth" },
        { title: "Recovery Follow-Up", trigger: "Low rating", audience: "7 clients", channel: "Manager call", roi: "5 issues closed", badge: "Care" },
      ],
    },
    "Targeted discount coupons": {
      title: "Coupon Targeting Desk",
      summary: "₹86k coupon pipeline",
      metric: "31% conversion",
      footer: "Discounts go only to the right segment so revenue grows without margin leakage.",
      campaigns: [
        { title: "Color Client Upgrade", trigger: "Root touch-up due", audience: "88 clients", channel: "WhatsApp", roi: "₹42,000 pipeline", badge: "Targeted" },
        { title: "Retail Bundle Coupon", trigger: "Product stock high", audience: "120 clients", channel: "WhatsApp", roi: "28 bundles sold", badge: "Retail" },
        { title: "First-Time Second Visit", trigger: "New client + 21 days", audience: "54 clients", channel: "SMS + WhatsApp", roi: "22 repeat visits", badge: "Repeat" },
      ],
    },
    "Smart customer segments": {
      title: "AI Segment Builder",
      summary: "9 live segments",
      metric: "642 clients classified",
      footer: "Segments are built from visits, spend, service preference and inactivity windows.",
      campaigns: [
        { title: "High Value Hair Clients", trigger: "Avg spend above ₹2,500", audience: "96 clients", channel: "WhatsApp", roi: "₹1.8L segment value", badge: "Premium" },
        { title: "Retail Buyers", trigger: "Bought product twice", audience: "118 clients", channel: "WhatsApp", roi: "44% attach rate", badge: "Retail" },
        { title: "At-Risk Regulars", trigger: "Visit gap increasing", audience: "73 clients", channel: "WhatsApp", roi: "21 saved clients", badge: "Risk" },
      ],
    },
    "Campaign ROI analytics": {
      title: "Campaign ROI Analytics",
      summary: "₹3.4L attributed revenue",
      metric: "6.8x ROI",
      footer: "Every flow shows bookings, revenue, claims and conversion so owners know what works.",
      campaigns: [
        { title: "Win-Back Revenue", trigger: "45-day inactive", audience: "142 clients", channel: "WhatsApp", roi: "6.8x ROI", badge: "Winner" },
        { title: "Birthday Claims", trigger: "Birthday offer", audience: "18 clients", channel: "WhatsApp + SMS", roi: "72% claim rate", badge: "Claims" },
        { title: "Review Conversion", trigger: "Post-service", audience: "240 visits", channel: "WhatsApp", roi: "37 reviews added", badge: "Brand" },
      ],
    },
  };
  type Campaign = {
    id: string;
    title: string;
    trigger: string;
    audience: string;
    channel: string;
    roi: string;
    badge: string;
  };
  type CampaignDraft = Omit<Campaign, "id">;

  const dashboard = dashboards[activeFeature as keyof typeof dashboards] ?? dashboards["WhatsApp campaigns"];
  const [campaignsByFeature, setCampaignsByFeature] = useState<Record<string, Campaign[]>>(() =>
    Object.fromEntries(
      Object.entries(dashboards).map(([feature, data]) => [
        feature,
        data.campaigns.map((campaign, index) => ({ ...campaign, id: `${feature}-${index}` })),
      ])
    )
  );
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [draft, setDraft] = useState<CampaignDraft>({
    title: "",
    trigger: "",
    audience: "",
    channel: "WhatsApp",
    roi: "",
    badge: "Draft",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { toast, notify } = useDemoToast();
  const campaigns = campaignsByFeature[activeFeature] ?? campaignsByFeature["WhatsApp campaigns"] ?? [];
  const selectedCampaign = campaigns.find((campaign) => campaign.id === selectedCampaignId) ?? campaigns[0] ?? null;
  const channels = new Set(campaigns.flatMap((camp) => camp.channel.split(" + "))).size;
  const kpis = [
    { label: "Active journeys", value: `${campaigns.length}` },
    { label: "Performance", value: dashboard.metric },
    { label: "Channels", value: `${channels}` },
  ];

  /* eslint-disable react-hooks/set-state-in-effect -- reset transient demo form state when the active campaign feature changes */
  useEffect(() => {
    setFormMode(null);
    setErrors({});
    setConfirmDelete(false);
    setSelectedCampaignId("");
  }, [activeFeature]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const startCreate = () => {
    setDraft({ title: "", trigger: "", audience: "", channel: "WhatsApp", roi: "", badge: "Draft" });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("create");
  };

  const startEdit = () => {
    if (!selectedCampaign) return;
    setDraft({
      title: selectedCampaign.title,
      trigger: selectedCampaign.trigger,
      audience: selectedCampaign.audience,
      channel: selectedCampaign.channel,
      roi: selectedCampaign.roi,
      badge: selectedCampaign.badge,
    });
    setErrors({});
    setConfirmDelete(false);
    setFormMode("edit");
  };

  const saveDraft = () => {
    const nextErrors: Record<string, string> = {};
    if (!draft.title.trim()) nextErrors.title = "Campaign name is required.";
    if (!draft.trigger.trim()) nextErrors.trigger = "Trigger is required.";
    if (!draft.audience.trim()) nextErrors.audience = "Audience is required.";
    if (!draft.channel.trim()) nextErrors.channel = "Channel is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const id = formMode === "edit" && selectedCampaign
      ? selectedCampaign.id
      : `campaign-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const campaign: Campaign = {
      id,
      title: draft.title.trim(),
      trigger: draft.trigger.trim(),
      audience: draft.audience.trim(),
      channel: draft.channel.trim(),
      roi: draft.roi.trim() || "Tracking started",
      badge: draft.badge.trim() || "Draft",
    };

    setCampaignsByFeature((current) => {
      const currentCampaigns = current[activeFeature] ?? [];
      const nextCampaigns = formMode === "edit"
        ? currentCampaigns.map((existing) => (existing.id === id ? campaign : existing))
        : [...currentCampaigns, campaign];
      return { ...current, [activeFeature]: nextCampaigns };
    });
    setSelectedCampaignId(id);
    setFormMode(null);
    setErrors({});
    notify(formMode === "edit" ? "Campaign updated" : "Campaign created");
  };

  const requestDelete = () => {
    if (!selectedCampaign) return;
    setFormMode(null);
    setErrors({});
    setConfirmDelete(true);
  };

  const deleteCampaign = () => {
    if (!selectedCampaign) return;
    const deletedTitle = selectedCampaign.title;
    setCampaignsByFeature((current) => {
      const currentCampaigns = current[activeFeature] ?? [];
      const nextCampaigns = currentCampaigns.filter((campaign) => campaign.id !== selectedCampaign.id);
      setSelectedCampaignId(nextCampaigns[0]?.id ?? "");
      return { ...current, [activeFeature]: nextCampaigns };
    });
    setConfirmDelete(false);
    notify(`${deletedTitle} deleted`);
  };

  return (
    <AppFrame title="Marketing" breadcrumb={`Marketing / ${dashboard.title}`} activeNav="Marketing" toolbar={
      <>
        <span className="hidden items-center gap-1 rounded-lg border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-body)] sm:flex">
          This week
        </span>
        <button type="button" onClick={startCreate} aria-label="Create campaign" className="flex items-center gap-1 rounded-lg bg-[var(--aura-purple)] px-2 py-1 text-[10px] font-bold text-white">
          <Plus className="h-3 w-3" aria-hidden="true" /> <span className="hidden sm:inline">New</span>
        </button>
      </>
    }>
      <div className="space-y-2">
        <DemoToast toast={toast} />
        {confirmDelete && selectedCampaign && (
          <InlineConfirm
            title={`Delete ${selectedCampaign.title}?`}
            description={`This automation will be removed from ${activeFeature}.`}
            onConfirm={deleteCampaign}
            onCancel={() => setConfirmDelete(false)}
          />
        )}
        {formMode && (
          <div className="rounded-xl border border-[var(--aura-purple)]/15 bg-white p-2.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[var(--aura-heading)]">{formMode === "create" ? "Create campaign" : "Edit campaign"}</p>
                <p className="text-[9px] text-[var(--aura-muted)]">Update the trigger, audience, channel and result.</p>
              </div>
              <button type="button" onClick={() => { setFormMode(null); setErrors({}); }} className="shrink-0 rounded-md border border-[var(--aura-border)]/70 px-2 py-1 text-[10px] font-semibold text-[var(--aura-muted)]">Cancel</button>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              <div>
                <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Campaign name" aria-invalid={Boolean(errors.title)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.title}</FormError>
              </div>
              <div>
                <input value={draft.trigger} onChange={(e) => setDraft({ ...draft, trigger: e.target.value })} placeholder="Trigger" aria-invalid={Boolean(errors.trigger)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.trigger}</FormError>
              </div>
              <div>
                <input value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value })} placeholder="Audience" aria-invalid={Boolean(errors.audience)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.audience}</FormError>
              </div>
              <div>
                <input value={draft.channel} onChange={(e) => setDraft({ ...draft, channel: e.target.value })} placeholder="Channel" aria-invalid={Boolean(errors.channel)} className="w-full rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)] aria-[invalid=true]:border-red-300" />
                <FormError>{errors.channel}</FormError>
              </div>
              <input value={draft.roi} onChange={(e) => setDraft({ ...draft, roi: e.target.value })} placeholder="Result / ROI (optional)" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
              <input value={draft.badge} onChange={(e) => setDraft({ ...draft, badge: e.target.value })} placeholder="Badge" className="rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2.5 py-1.5 text-[11px] outline-none focus:border-[var(--aura-purple)]" />
              <button type="button" onClick={saveDraft} className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm sm:col-span-2">{formMode === "create" ? "Create campaign" : "Save changes"}</button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--aura-purple)]">Automation snapshot</p>
            <p className="truncate text-sm font-bold text-[var(--aura-heading)]">{dashboard.summary}</p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 ring-1 ring-emerald-600/15">AI running</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-lg border border-[var(--aura-border)]/60 bg-white px-2 py-1.5">
              <p className="truncate text-[9px] uppercase tracking-wide text-[var(--aura-muted)]">{kpi.label}</p>
              <p className="mt-0.5 truncate text-[11px] font-bold text-[var(--aura-heading)] tabular-nums">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">Automations</p>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={startEdit} disabled={!selectedCampaign} className="rounded-md border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-heading)] transition hover:border-[var(--aura-purple)]/30 disabled:opacity-40">Edit</button>
            <button type="button" onClick={requestDelete} disabled={!selectedCampaign} className="rounded-md border border-red-100 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-40">Delete</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--aura-border)]/70 bg-white">
          <div className="flex items-center justify-between border-b border-[var(--aura-border)]/60 bg-[#FBFAFF] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-muted)]">
            <span>Automation</span>
            <span>Result</span>
          </div>
          {campaigns.length === 0 && (
            <div className="px-3 py-6 text-center">
              <p className="text-[11px] font-semibold text-[var(--aura-heading)]">No automations yet</p>
              <p className="mt-0.5 text-[10px] text-[var(--aura-muted)]">Create one to start tracking results.</p>
            </div>
          )}
          {campaigns.map((camp) => {
            const selected = selectedCampaign?.id === camp.id;
            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => setSelectedCampaignId(camp.id)}
                className={`block w-full border-b border-[var(--aura-border)]/40 px-3 py-2 text-left transition-colors last:border-0 ${selected ? "bg-[var(--aura-lavender)]/45" : "hover:bg-[#FBFAFF]"}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-start gap-2">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--aura-lavender)] text-[var(--aura-purple)]">
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">{camp.title}</p>
                        <span className="shrink-0 rounded bg-[#FBFAFF] px-1.5 py-0.5 text-[9px] font-bold text-[var(--aura-purple)] ring-1 ring-[var(--aura-border)]/70">{camp.badge}</span>
                      </div>
                      <p className="truncate text-[10px] text-[var(--aura-muted)]">{camp.trigger} · {camp.audience}</p>
                    </div>
                  </div>
                  <div className="w-[132px] shrink-0 text-right">
                    <p className="truncate text-[10px] font-bold text-emerald-700">{camp.roi}</p>
                    <p className="truncate text-[9px] text-[var(--aura-muted)]">{camp.channel}</p>
                  </div>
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

export function AdvancedFeatures() {
  const { ref: inventoryRef, visible: inventoryVisible } = useReveal();
  const { ref: membershipRef, visible: membershipVisible } = useReveal();
  const { ref: marketingRef, visible: marketingVisible } = useReveal();
  const [activeInventoryFeature, setActiveInventoryFeature] = useState("Live stock tracking");
  const [activeMembershipFeature, setActiveMembershipFeature] = useState("Tiered memberships");
  const [activeMarketingFeature, setActiveMarketingFeature] = useState("WhatsApp campaigns");
  const inventoryFeatures = [
    { icon: Boxes, label: "Live stock tracking" },
    { icon: TrendingDown, label: "Service consumption" },
    { icon: ShoppingCart, label: "Purchase orders (PO)" },
    { icon: AlertTriangle, label: "Low-stock alerts" },
    { icon: Tag, label: "Retail product sales" },
    { icon: Truck, label: "Supplier records" },
    { icon: History, label: "Stock audit history" },
  ];
  const membershipFeatures = [
    { icon: Crown, label: "Tiered memberships" },
    { icon: Sparkles, label: "Custom prepaid packages" },
    { icon: Wallet, label: "Wallet recharge bonus" },
    { icon: Coins, label: "Points-per-rupee reward" },
    { icon: Gift, label: "Digital gift cards" },
    { icon: CreditCard, label: "Prepaid service balance" },
    { icon: CheckCircle2, label: "Flexible OTP redemption" },
    { icon: Clock, label: "WhatsApp expiry alerts" },
  ];
  const marketingFeatures = [
    { icon: MessageSquare, label: "WhatsApp campaigns" },
    { icon: Cake, label: "Birthday greeting offers" },
    { icon: UserCheck, label: "Inactive client win-back" },
    { icon: Clock, label: "Appointment reminders" },
    { icon: Star, label: "Google review requests" },
    { icon: Tag, label: "Targeted discount coupons" },
    { icon: Users, label: "Smart customer segments" },
    { icon: BarChart2, label: "Campaign ROI analytics" },
  ];

  return (
    <>
      {/* ── SECTION 1: INVENTORY ── */}
      <section ref={inventoryRef} className="relative overflow-visible border-t border-white/70 bg-gradient-to-br from-[#FBF8FF] via-[#F6F1FF] to-[#EFE7FF] pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(243,240,255,0.95),transparent_34%),radial-gradient(circle_at_84%_42%,rgba(111,79,216,0.11),transparent_31%)]" />
        </div>
        <LandingDecor variant="soft" />
        <div className="extreme-split-shell">
          <div className="extreme-split">
            {/* Text column */}
            <div
              className="extreme-split-text relative"
              style={{
                opacity: inventoryVisible ? 1 : 0,
                transform: inventoryVisible ? "translateY(0)" : "translateY(20px)",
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

              <span className="inline-flex rounded-full border border-[var(--aura-purple)]/15 bg-white/55 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 shadow-sm shadow-[var(--aura-purple)]/5">
                Inventory &amp; Consumption
              </span>
              <h2 className="max-w-full text-[clamp(2rem,4.8vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.055em] text-[var(--aura-heading)] md:max-w-xl">
                Never discover you&apos;re out of stock during a service.
              </h2>
              <p className="mt-5 max-w-lg text-[1.02rem] leading-[1.8] text-[var(--aura-body)]">
                Eliminate pilferage, track real consumption for every hair wash, color tube or facial kit, and reorder automatically before you run out.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-semibold text-[var(--aura-purple)] lg:justify-start">
                <span className="rounded-full bg-white/60 px-3 py-1 ring-1 ring-white/70">Barcode-to-reorder flow</span>
                <span className="rounded-full bg-[var(--aura-lavender)]/75 px-3 py-1 ring-1 ring-[var(--aura-purple)]/10">Low-stock clarity</span>
              </div>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {inventoryFeatures.map(({ icon, label }) => (
                  <FeaturePill
                    key={label}
                    icon={icon}
                    label={label}
                    active={activeInventoryFeature === label}
                    onClick={() => setActiveInventoryFeature(label)}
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

            {/* Mockup column */}
            <div
              className="extreme-split-visual relative"
              style={{
                opacity: inventoryVisible ? 1 : 0,
                transform: inventoryVisible ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease-out 0.12s, transform 0.6s ease-out 0.12s",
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

              <div className="pointer-events-none absolute -top-4 left-4 z-10 hidden rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--aura-heading)] shadow-[0_12px_40px_rgba(82,58,138,0.10)] backdrop-blur-md sm:block">
                {activeInventoryFeature}
              </div>
              <InventoryMockup key={activeInventoryFeature} activeFeature={activeInventoryFeature} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: MEMBERSHIPS & LOYALTY (HIGH IMPACT SHOWCASE) ── */}
      <section
        ref={membershipRef}
        className="relative scroll-mt-24 overflow-visible border-t border-white/70 bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF] pt-24 pb-16 md:pt-32 md:pb-24"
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
                opacity: membershipVisible ? 1 : 0,
                transform: membershipVisible ? "translateY(0)" : "translateY(20px)",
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

              <span className="inline-flex rounded-full border border-[var(--aura-purple)]/15 bg-white/55 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-3 shadow-sm shadow-[var(--aura-purple)]/5">
                Memberships &amp; Loyalty
              </span>
               <h2 className="max-w-full text-[clamp(2.15rem,4.2vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.055em] text-[var(--aura-heading)] text-balance md:max-w-xl">
                Turn occasional visits into lasting relationships.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--aura-body)] md:text-base text-pretty">
                Lock in predictable recurring revenue with memberships, prepaid packages, wallet bonuses, and loyalty rewards that keep chairs booked year-round.
              </p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {membershipFeatures.map(({ icon, label }) => (
                  <FeaturePill
                    key={label}
                    icon={icon}
                    label={label}
                    active={activeMembershipFeature === label}
                    onClick={() => setActiveMembershipFeature(label)}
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

            <div
              className="extreme-split-visual relative"
              style={{
                opacity: membershipVisible ? 1 : 0,
                transform: membershipVisible ? "translateY(0)" : "translateY(24px)",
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

              <MembershipDashboard key={activeMembershipFeature} activeFeature={activeMembershipFeature} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: MARKETING AUTOMATION (SOFT LAVENDER BACKGROUND) ── */}
      <section
        ref={marketingRef}
        className="relative overflow-hidden border-t border-white/70 bg-gradient-to-br from-[#FBF8FF] via-[#F6F1FF] to-[#EFE7FF] py-12 md:py-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(243,240,255,0.95),transparent_34%),radial-gradient(circle_at_86%_70%,rgba(111,79,216,0.10),transparent_32%)]" aria-hidden="true" />
        <LandingDecor variant="soft" />
        <div className="extreme-split-shell">
          <div className="extreme-split">
            {/* Text column */}
            <div
              className="extreme-split-text relative pt-12 sm:pt-14 md:pt-16"
              style={{
                opacity: marketingVisible ? 1 : 0,
                transform: marketingVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.55s ease-out, transform 0.55s ease-out",
              }}
            >
              {/* Person pointing to text content (Female Expert) */}
              <div className="pointer-events-none absolute -top-4 sm:-top-6 md:-top-8 right-2 sm:right-6 md:right-8 z-20 w-32 sm:w-40 md:w-52 drop-shadow-[0_16px_24px_rgba(45,23,111,0.20)] select-none">
                <Image
                  src="/images/people/smiling-woman-pointing.png"
                  alt="Aura Salon Expert"
                  width={400}
                  height={240}
                  className="w-full h-auto object-contain"
                  priority={false}
                />
              </div>

              <span className="inline-flex rounded-full border border-[var(--aura-purple)]/15 bg-white/55 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 shadow-sm shadow-[var(--aura-purple)]/5">
                Marketing &amp; Retention
              </span>
              <h2 className="max-w-full text-[clamp(2rem,4.8vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.055em] text-[var(--aura-heading)] md:max-w-xl">
                Bring clients back automatically.
              </h2>
              <p className="mt-5 max-w-lg text-[1.02rem] leading-[1.8] text-[var(--aura-body)]">
                Set up automated triggers that send personalised WhatsApp &amp; SMS messages based on customer visit history, birthdays, and inactivity windows.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-semibold text-[var(--aura-purple)] lg:justify-start">
                <span className="rounded-full bg-white/60 px-3 py-1 ring-1 ring-white/70">Trigger-based journeys</span>
                <span className="rounded-full bg-[var(--aura-lavender)]/75 px-3 py-1 ring-1 ring-[var(--aura-purple)]/10">WhatsApp follow-ups</span>
              </div>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {marketingFeatures.map(({ icon, label }) => (
                  <FeaturePill
                    key={label}
                    icon={icon}
                    label={label}
                    active={activeMarketingFeature === label}
                    onClick={() => setActiveMarketingFeature(label)}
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

            {/* Automation flow mockup */}
            <div
              className="extreme-split-visual relative"
              style={{
                opacity: marketingVisible ? 1 : 0,
                transform: marketingVisible ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease-out 0.12s, transform 0.6s ease-out 0.12s",
              }}
            >
              {/* Person pointing to visual mockup (Male Expert) */}
              <div className="pointer-events-none absolute -top-24 sm:-top-28 md:-top-32 right-2 sm:right-6 md:right-10 z-20 w-36 sm:w-44 md:w-56 drop-shadow-[0_16px_24px_rgba(45,23,111,0.22)] select-none">
                <Image
                  src="/images/people/smiling-man-pointing.png"
                  alt="Aura Salon Expert"
                  width={400}
                  height={240}
                  className="w-full h-auto object-contain transform translate-y-3"
                  priority={false}
                />
              </div>

              <div className="pointer-events-none absolute -top-4 left-4 z-10 hidden rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--aura-heading)] shadow-[0_12px_40px_rgba(82,58,138,0.10)] backdrop-blur-md sm:block">
                {activeMarketingFeature}
              </div>
              <MarketingAutomationMockup key={activeMarketingFeature} activeFeature={activeMarketingFeature} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
