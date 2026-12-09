import React from "react";
import { Sparkles, ShieldCheck, Clock, AlertCircle } from "lucide-react";

interface Step6OtpProps {
  maskedEmail: string;
  maskedPhone: string;
  demoOtp: string;
  otpValues: string[];
  otpInputRefs: React.MutableRefObject<(HTMLInputElement | null)[]>;
  handleOtpChange: (index: number, val: string) => void;
  handleOtpKeyDown: (index: number, e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleOtpPaste: (e: React.ClipboardEvent) => void;
  timerSeconds: number;
  formatTimer: (seconds: number) => string;
  otpError: string;
  isVerifying: boolean;
  handleVerifyOtp: (e: React.FormEvent) => void;
  handleResendOtp: () => void;
  resendStatus: string;
  setOtpValues: (values: string[]) => void;
}

export function Step6Otp({
  maskedEmail,
  maskedPhone,
  demoOtp,
  otpValues,
  otpInputRefs,
  handleOtpChange,
  handleOtpKeyDown,
  handleOtpPaste,
  timerSeconds,
  formatTimer,
  otpError,
  isVerifying,
  handleVerifyOtp,
  handleResendOtp,
  resendStatus,
  setOtpValues,
}: Step6OtpProps) {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-[#ECE5F6] bg-white shadow-[0_24px_80px_rgba(93,63,194,0.12)]">
      <div className="grid lg:grid-cols-2">
        {/* Left Column: Salon Interior Photo Visual */}
        <div className="relative hidden lg:block bg-[#1B112B] overflow-hidden min-h-[560px]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{
              backgroundImage: `url('/images/why-aura/salon-first.jpg')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B112B] via-[#1B112B]/40 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD56B]" />
              Trusted by 15,000+ Salons
            </div>
            <h3 className="text-2xl font-extrabold tracking-tight">
              The Modern Operating System for Indian Salons
            </h3>
            <p className="mt-2 text-xs text-white/80 leading-relaxed">
              Fast bookings, WhatsApp automated client flows, POS billing & seamless team management.
            </p>
          </div>
        </div>

        {/* Right Column: OTP Input & Verification */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="text-center sm:text-left">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FAF7FF] text-[#5D3FC2] mb-3">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1535]">
              Check your inbox or SMS
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6A607F] leading-relaxed">
              We have sent a verification code to your email{" "}
              <strong className="text-[#1E1535]">{maskedEmail}</strong>
              {maskedPhone && (
                <>
                  {" "}or SMS <strong className="text-[#1E1535]">{maskedPhone}</strong>
                </>
              )}
            </p>
          </div>

          <form onSubmit={handleVerifyOtp} className="mt-8 space-y-6">
            {/* 6 Digit Inputs */}
            <div className="flex justify-between gap-2 sm:gap-3" onPaste={handleOtpPaste}>
              {otpValues.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpInputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  className="h-13 w-11 sm:h-14 sm:w-12 rounded-2xl border-2 border-[#E5DBF4] bg-[#FDFBFF] text-center text-xl font-bold text-[#1E1535] focus:border-[#5D3FC2] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#5D3FC2]/15 transition-all"
                />
              ))}
            </div>

            {/* Countdown Timer */}
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-[#5D3FC2]">
                <Clock className="h-3.5 w-3.5" />
                Code expires in {formatTimer(timerSeconds)}
              </span>

              {/* Developer/Tester Quick Fill Helper */}
              {demoOtp && (
                <button
                  type="button"
                  onClick={() => {
                    const digits = demoOtp.split("").slice(0, 6);
                    setOtpValues(digits);
                  }}
                  className="text-[11px] font-semibold text-[#8F84A8] hover:text-[#5D3FC2] underline cursor-pointer"
                >
                  Auto-fill ({demoOtp})
                </button>
              )}
            </div>

            {otpError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {otpError}
              </div>
            )}

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isVerifying || otpValues.join("").length < 6}
              className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-[#1E1535] px-6 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#2F2252] disabled:opacity-50 cursor-pointer"
            >
              {isVerifying ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Verifying & Activating 7-Day Trial in CRM...
                </>
              ) : (
                "Verify OTP"
              )}
            </button>
          </form>

          {/* Resend Link */}
          <div className="mt-6 text-center text-xs text-[#7B7291]">
            <p>
              If you haven&apos;t received it, please check your inbox or spam folder, or{" "}
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={timerSeconds > 0}
                className="font-bold text-[#5D3FC2] hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer"
              >
                request a new OTP
              </button>
            </p>
            {resendStatus && (
              <p className="mt-2 text-xs font-semibold text-[#5D3FC2]">
                {resendStatus}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
