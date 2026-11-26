import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "../constants";

interface Step1ServicesProps {
  services: string[];
  onToggleService: (id: string) => void;
  onNext: () => void;
}

export function Step1Services({ services, onToggleService, onNext }: Step1ServicesProps) {
  return (
    <div className="mx-auto max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold tracking-widest uppercase text-[#5D3FC2]">
          Step 1 of 4
        </span>
        <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1E1535]">
          WHAT SERVICES DO YOU OFFER?
        </h2>
        <p className="mt-1 text-xs text-[#7B7291]">
          Select all that apply to tailor your catalog, bookings, and staff skills
        </p>
      </div>

      {/* Grid of 16 Services */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {SERVICE_CATEGORIES.map((cat) => {
          const IconComponent = cat.icon;
          const isSelected = services.includes(cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onToggleService(cat.id)}
              className={`group relative flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-[#5D3FC2] bg-[#FAF7FF] text-[#1E1535] shadow-[0_4px_16px_rgba(93,63,194,0.12)] ring-1 ring-[#5D3FC2]"
                  : "border-[#ECE5F6] bg-white text-[#4A4062] hover:border-[#D1C2EE] hover:bg-[#FDFBFF]"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isSelected
                    ? "bg-[#5D3FC2] text-white"
                    : "bg-[#F3EEFC] text-[#5D3FC2] group-hover:bg-[#EBE2FB]"
                }`}
              >
                <IconComponent className="h-4 w-4" />
              </div>
              <span className="text-xs sm:text-[13px] font-semibold leading-snug">
                {cat.label}
              </span>
              {isSelected && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#5D3FC2] text-white text-[10px]">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onNext}
          disabled={services.length === 0}
          className="inline-flex min-h-[3rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue{services.length > 0 ? ` (${services.length})` : ""}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
