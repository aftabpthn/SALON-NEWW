import React from "react";
import {
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Check,
  RefreshCw,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import {
  SUPPORTED_COUNTRIES,
  CountryInfo,
  PasswordRequirements,
  EmailValidationResult,
  PhoneValidationResult,
} from "../validation";
import { ReCaptchaBox } from "@/components/ui/ReCaptchaBox";

interface Step4AccountProps {
  businessName: string;
  setBusinessName: (val: string) => void;
  businessNameError: string;
  isCheckingBusiness: boolean;
  email: string;
  setEmail: (val: string) => void;
  emailTouched: boolean;
  setEmailTouched: (touched: boolean) => void;
  emailValidation: EmailValidationResult;
  isCheckingMx: boolean;
  emailMxError: string;
  isMxVerified: boolean;
  setIsMxVerified: (val: boolean) => void;
  setEmailMxError: (err: string) => void;
  selectedCountryCode: string;
  setSelectedCountryCode: (code: string) => void;
  selectedCountry: CountryInfo;
  phone: string;
  setPhone: (val: string) => void;
  phoneTouched: boolean;
  setPhoneTouched: (touched: boolean) => void;
  phoneValidation: PhoneValidationResult;
  password: string;
  setPassword: (val: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  passwordTouched: boolean;
  setPasswordTouched: (touched: boolean) => void;
  passwordCriteria: PasswordRequirements;
  captchaChecked: boolean;
  setCaptchaChecked: (checked: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}

export function Step4Account({
  businessName,
  setBusinessName,
  businessNameError,
  isCheckingBusiness,
  email,
  setEmail,
  emailTouched,
  setEmailTouched,
  emailValidation,
  isCheckingMx,
  emailMxError,
  isMxVerified,
  selectedCountryCode,
  setSelectedCountryCode,
  selectedCountry,
  phone,
  setPhone,
  phoneTouched,
  setPhoneTouched,
  phoneValidation,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  setPasswordTouched,
  passwordCriteria,
  captchaChecked,
  setCaptchaChecked,
  onSubmit,
  onBack,
}: Step4AccountProps) {
  return (
    <div className="mx-auto max-w-md animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold tracking-widest uppercase text-[#5D3FC2]">
          Step 4 of 4
        </span>
        <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1E1535]">
          CREATE YOUR ACCOUNT
        </h2>
        <p className="mt-1 text-xs text-[#7B7291]">
          Final step: Set up your salon credentials for the 7-day trial
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Business Name with Uniqueness Validation */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
              Business Name *
            </label>
            {businessNameError && (
              <span className="animate-in fade-in flex items-center gap-1 rounded bg-[#FF3B30] px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <AlertCircle className="h-3 w-3" />
                {businessNameError}
              </span>
            )}
            {!businessNameError && businessName.length >= 3 && !isCheckingBusiness && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <Check className="h-3 w-3 stroke-[3]" /> Available
              </span>
            )}
          </div>
          <input
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Aura Luxury Salon"
            className={`w-full rounded-2xl border py-3.5 px-4 text-sm font-medium transition-all focus:outline-none ${
              businessNameError
                ? "border-[#FF3B30] bg-[#FFF5F5] text-[#FF3B30] ring-2 ring-[#FF3B30]/20"
                : "border-[#E5DBF4] bg-white text-[#1E1535] placeholder:text-[#AAA0C3] focus:border-[#5D3FC2] focus:ring-4 focus:ring-[#5D3FC2]/12"
            }`}
          />
        </div>

        {/* Email with Strict Validation & DNS MX Verification */}
        <div>
          <div className="flex items-center justify-between mb-1.5 flex-wrap gap-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
              Email Address *
            </label>
            {emailTouched && !emailValidation.valid && email && (
              <span className="text-[11px] font-bold text-[#FF3B30]">
                {emailValidation.error}
              </span>
            )}
            {emailMxError && (
              <span className="animate-in fade-in flex items-center gap-1 rounded bg-[#FF3B30] px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <AlertCircle className="h-3 w-3" />
                {emailMxError}
              </span>
            )}
            {isCheckingMx && (
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5D3FC2]">
                <RefreshCw className="h-3 w-3 animate-spin" /> Verifying mail server...
              </span>
            )}
            {email && emailValidation.valid && isMxVerified && !emailMxError && !isCheckingMx && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <Check className="h-3 w-3 stroke-[3]" /> Mail server verified (active MX)
              </span>
            )}
          </div>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F84A8]" />
            <input
              type="email"
              required
              value={email}
              onBlur={() => setEmailTouched(true)}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="e.g. garvkataria123@gmail.com"
              className={`w-full rounded-2xl border py-3.5 pl-11 pr-4 text-sm font-medium transition-all focus:outline-none ${
                (emailTouched && !emailValidation.valid && email) || emailMxError
                  ? "border-[#FF3B30] bg-[#FFF5F5] text-[#FF3B30] ring-2 ring-[#FF3B30]/20"
                  : "border-[#E5DBF4] bg-white text-[#1E1535] placeholder:text-[#AAA0C3] focus:border-[#5D3FC2] focus:ring-4 focus:ring-[#5D3FC2]/12"
              }`}
            />
          </div>
        </div>

        {/* Phone with Country Code Dropdown & Strict Format Rules */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
              Mobile Phone *
            </label>
            {phoneTouched && !phoneValidation.valid && phone && (
              <span className="text-[11px] font-bold text-[#FF3B30]">
                {phoneValidation.error}
              </span>
            )}
            {phone && phoneValidation.valid && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <Check className="h-3 w-3 stroke-[3]" /> Valid {selectedCountry.name}
              </span>
            )}
          </div>

          <div className="relative flex rounded-2xl border border-[#E5DBF4] bg-white overflow-hidden focus-within:border-[#5D3FC2] focus-within:ring-4 focus-within:ring-[#5D3FC2]/12">
            {/* Country Selector */}
            <div className="relative flex items-center bg-[#FAF7FF] border-r border-[#E5DBF4]">
              <select
                value={selectedCountryCode}
                onChange={(e) => setSelectedCountryCode(e.target.value)}
                className="appearance-none bg-transparent py-3.5 pl-3 pr-7 text-xs font-bold text-[#4A4062] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.dialCode} ({c.name})
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8F84A8]" />
            </div>

            <input
              type="tel"
              required
              value={phone}
              onBlur={() => setPhoneTouched(true)}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={selectedCountry.placeholder}
              className="w-full py-3.5 px-4 text-sm font-medium text-[#1E1535] placeholder:text-[#AAA0C3] focus:outline-none"
            />
          </div>
          <p className="mt-1 text-[11px] text-[#8F84A8]">
            Format: {selectedCountry.hint}
          </p>
        </div>

        {/* Password with Strict Criteria */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4A4062]">
            Set Account Password *
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F84A8]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onFocus={() => setPasswordTouched(true)}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="e.g. AuraSalon#2026"
              className="w-full rounded-2xl border border-[#E5DBF4] bg-white py-3.5 pl-11 pr-11 text-sm font-medium text-[#1E1535] placeholder:text-[#AAA0C3] focus:border-[#5D3FC2] focus:outline-none focus:ring-4 focus:ring-[#5D3FC2]/12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8F84A8] hover:text-[#5D3FC2] cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {/* Password Criteria Checklist */}
          <div className="mt-2.5 rounded-2xl border border-[#E7DFF3] bg-[#FAF8FE] p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between font-bold text-[11px] text-[#4A4062] mb-1">
              <span>Password Requirements:</span>
              <span
                className={`text-[10px] uppercase tracking-wider ${
                  passwordCriteria.allValid
                    ? "text-emerald-600 font-extrabold"
                    : passwordCriteria.score >= 3
                    ? "text-amber-600"
                    : "text-[#8F84A8]"
                }`}
              >
                {passwordCriteria.allValid
                  ? "Strong & Valid ✓"
                  : `${passwordCriteria.score} of 5 met`}
              </span>
            </div>

            {/* Checklist Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
              <div
                className={`flex items-center gap-1.5 transition-colors ${
                  passwordCriteria.minLength ? "text-emerald-700 font-semibold" : "text-[#7B7291]"
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[9px] ${
                    passwordCriteria.minLength ? "bg-emerald-500 text-white" : "border border-[#C2B7D6]"
                  }`}
                >
                  {passwordCriteria.minLength && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
                <span>At least 8 characters</span>
              </div>

              <div
                className={`flex items-center gap-1.5 transition-colors ${
                  passwordCriteria.hasUppercase ? "text-emerald-700 font-semibold" : "text-[#7B7291]"
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[9px] ${
                    passwordCriteria.hasUppercase ? "bg-emerald-500 text-white" : "border border-[#C2B7D6]"
                  }`}
                >
                  {passwordCriteria.hasUppercase && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
                <span>1 Uppercase letter (A-Z)</span>
              </div>

              <div
                className={`flex items-center gap-1.5 transition-colors ${
                  passwordCriteria.hasLowercase ? "text-emerald-700 font-semibold" : "text-[#7B7291]"
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[9px] ${
                    passwordCriteria.hasLowercase ? "bg-emerald-500 text-white" : "border border-[#C2B7D6]"
                  }`}
                >
                  {passwordCriteria.hasLowercase && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
                <span>1 Lowercase letter (a-z)</span>
              </div>

              <div
                className={`flex items-center gap-1.5 transition-colors ${
                  passwordCriteria.hasNumber ? "text-emerald-700 font-semibold" : "text-[#7B7291]"
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[9px] ${
                    passwordCriteria.hasNumber ? "bg-emerald-500 text-white" : "border border-[#C2B7D6]"
                  }`}
                >
                  {passwordCriteria.hasNumber && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
                <span>1 Number (0-9)</span>
              </div>

              <div
                className={`flex items-center gap-1.5 transition-colors sm:col-span-2 ${
                  passwordCriteria.hasSpecial ? "text-emerald-700 font-semibold" : "text-[#7B7291]"
                }`}
              >
                <div
                  className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[9px] ${
                    passwordCriteria.hasSpecial ? "bg-emerald-500 text-white" : "border border-[#C2B7D6]"
                  }`}
                >
                  {passwordCriteria.hasSpecial && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </div>
                <span>1 Special symbol (!@#$%^&*...)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Google reCAPTCHA v2 */}
        <ReCaptchaBox
          onVerify={() => {
            setCaptchaChecked(true);
          }}
          onExpire={() => {
            setCaptchaChecked(false);
          }}
        />

        {/* Bottom Actions */}
        <div className="pt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-1.5 rounded-2xl border border-[#ECE5F6] bg-white px-6 text-sm font-semibold text-[#5A4F73] hover:bg-[#FAF7FF] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <button
            type="submit"
            disabled={
              !businessName.trim() ||
              !!businessNameError ||
              !emailValidation.valid ||
              !!emailMxError ||
              isCheckingMx ||
              !phoneValidation.valid ||
              !passwordCriteria.allValid ||
              !captchaChecked
            }
            className="inline-flex min-h-[3.25rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Sign Up for Free
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
