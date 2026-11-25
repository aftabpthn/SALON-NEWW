import React from "react";
import { User, MapPin, Building2, Check, ArrowRight, ArrowLeft } from "lucide-react";

interface Step3BusinessInfoProps {
  fullName: string;
  setFullName: (val: string) => void;
  fullNameTouched: boolean;
  setFullNameTouched: (touched: boolean) => void;
  isFullNameValid: boolean;
  address: string;
  setAddress: (val: string) => void;
  addressTouched: boolean;
  setAddressTouched: (touched: boolean) => void;
  isAddressValid: boolean;
  branchesCount: string;
  setBranchesCount: (val: string) => void;
  isStep3Valid: boolean;
  onNext: () => void;
  onBack: () => void;
}

export function Step3BusinessInfo({
  fullName,
  setFullName,
  fullNameTouched,
  setFullNameTouched,
  isFullNameValid,
  address,
  setAddress,
  addressTouched,
  setAddressTouched,
  isAddressValid,
  branchesCount,
  setBranchesCount,
  isStep3Valid,
  onNext,
  onBack,
}: Step3BusinessInfoProps) {
  return (
    <div className="mx-auto max-w-md animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold tracking-widest uppercase text-[#5D3FC2]">
          Step 3 of 4
        </span>
        <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1E1535]">
          TELL US ABOUT YOUR BUSINESS
        </h2>
        <p className="mt-1 text-xs text-[#7B7291]">
          Enter your details to generate your tailored salon workspace
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setFullNameTouched(true);
          setAddressTouched(true);
          if (isStep3Valid) onNext();
        }}
        className="space-y-4"
      >
        {/* Full Name */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
            Full Name (Owner / Manager) *
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F84A8]" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => setFullNameTouched(true)}
              placeholder="e.g. Rahul Sharma"
              className={`w-full rounded-2xl border bg-white py-3.5 pl-11 pr-11 text-sm font-medium text-[#1E1535] placeholder:text-[#AAA0C3] focus:outline-none focus:ring-4 ${
                fullNameTouched && !isFullNameValid
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : isFullNameValid
                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-100"
                  : "border-[#E5DBF4] focus:border-[#5D3FC2] focus:ring-[#5D3FC2]/12"
              }`}
            />
            {isFullNameValid && (
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            )}
          </div>
          {fullNameTouched && !isFullNameValid && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              Please enter your full name (minimum 2 letters, letters only).
            </p>
          )}
        </div>

        {/* Address */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
              Salon Location / Address *
            </label>
            <span className="text-[11px] text-[#8F84A8]">City, area, or street</span>
          </div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F84A8]" />
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onBlur={() => setAddressTouched(true)}
              placeholder="e.g. Shop 4, Linking Road, Bandra West, Mumbai"
              className={`w-full rounded-2xl border bg-white py-3.5 pl-11 pr-11 text-sm font-medium text-[#1E1535] placeholder:text-[#AAA0C3] focus:outline-none focus:ring-4 ${
                addressTouched && !isAddressValid
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : isAddressValid
                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-100"
                  : "border-[#E5DBF4] focus:border-[#5D3FC2] focus:ring-[#5D3FC2]/12"
              }`}
            />
            {isAddressValid && (
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            )}
          </div>
          {addressTouched && !isAddressValid ? (
            <p className="mt-1 text-xs text-red-500 font-medium">
              Please enter a valid salon address or locality (minimum 5 characters).
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-[#7B7291]">
              Used for your salon GST invoices, receipts, and Google Maps link for clients.
            </p>
          )}
        </div>

        {/* No. of branches */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
            No. of branches
          </label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F84A8]" />
            <select
              value={branchesCount}
              onChange={(e) => setBranchesCount(e.target.value)}
              className="w-full rounded-2xl border border-[#E5DBF4] bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-[#1E1535] focus:border-[#5D3FC2] focus:outline-none focus:ring-4 focus:ring-[#5D3FC2]/12 cursor-pointer"
            >
              <option value="1 branch">1 branch</option>
              <option value="2 branches">2 branches</option>
              <option value="3 - 5 branches">3 - 5 branches</option>
              <option value="6 - 15 branches">6 - 15 branches</option>
              <option value="15+ branches">15+ multi-city enterprise</option>
            </select>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[3rem] items-center justify-center gap-1.5 rounded-2xl border border-[#ECE5F6] bg-white px-6 text-sm font-semibold text-[#5A4F73] hover:bg-[#FAF7FF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <button
            type="submit"
            disabled={!isStep3Valid}
            className="inline-flex min-h-[3rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
