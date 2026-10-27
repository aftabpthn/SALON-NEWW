import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { DemoToastState } from "@/hooks/useDemoToast";

export function DemoToast({ toast }: { toast: DemoToastState | null }) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3"
      role="status"
      aria-live="polite"
    >
      {toast && (
        <div
          className={`flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold shadow-lg ring-1 ${
            toast.tone === "error"
              ? "bg-red-600 text-white ring-red-500/30"
              : "bg-[#2D176F] text-white ring-[var(--aura-purple)]/30"
          }`}
        >
          {toast.tone === "error" ? (
            <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
          )}
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export function InlineConfirm({
  title,
  description,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: {
  title: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="rounded-xl border border-red-200/80 bg-red-50/80 p-2.5"
      role="group"
      aria-label={title}
    >
      <p className="text-[11px] font-bold text-red-800">{title}</p>
      {description && <p className="mt-0.5 text-[10px] leading-relaxed text-red-700/80">{description}</p>}
      <div className="mt-2 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-red-600 px-2.5 py-1 text-[10px] font-bold text-white transition-colors hover:bg-red-700"
        >
          {confirmLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-red-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-red-700 transition-colors hover:bg-red-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export function FormError({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="mt-0.5 text-[9px] font-semibold leading-tight text-red-600">{children}</p>;
}
