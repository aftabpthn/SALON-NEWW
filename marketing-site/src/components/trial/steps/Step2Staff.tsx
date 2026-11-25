import React from "react";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { STAFF_OPTIONS } from "../constants";

interface Step2StaffProps {
  staffCount: string;
  onSelectStaff: (count: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step2Staff({ staffCount, onSelectStaff, onNext, onBack }: Step2StaffProps) {
  return (
    <div className="mx-auto max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold tracking-widest uppercase text-[#5D3FC2]">
          Step 2 of 4
        </span>
        <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1E1535]">
          AND, HOW MANY BOOKABLE STAFF?
        </h2>
        <p className="mt-1.5 text-xs text-[#7B7291] uppercase tracking-wide">
          Bookable staff are anyone in your business that has appointments with clients
        </p>
      </div>

      {/* 4 Staff Choices */}
      <div className="space-y-3">
        {STAFF_OPTIONS.map((opt) => {
          const IconComponent = opt.icon;
          const isSelected = staffCount === opt.label;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectStaff(opt.label)}
              className={`w-full flex items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-[#5D3FC2] bg-[#FAF7FF] shadow-[0_4px_16px_rgba(93,63,194,0.12)] ring-1 ring-[#5D3FC2]"
                  : "border-[#ECE5F6] bg-white hover:border-[#D1C2EE] hover:bg-[#FDFBFF]"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-[#5D3FC2] text-white"
                      : "bg-[#F3EEFC] text-[#5D3FC2]"
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1535]">
                  {opt.label}
                </span>
              </div>

              <div
                className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                  isSelected
                    ? "border-[#5D3FC2] bg-[#5D3FC2] text-white"
                    : "border-[#D1C2EE]"
                }`}
              >
                {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[3rem] items-center justify-center gap-1.5 rounded-2xl border border-[#ECE5F6] bg-white px-6 text-sm font-semibold text-[#5A4F73] hover:bg-[#FAF7FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!staffCount}
          className="inline-flex min-h-[3rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
