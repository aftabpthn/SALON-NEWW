"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  HeartHandshake,
  Eye,
  Dumbbell,
  Zap,
  Home,
  Syringe,
  Palette,
  Heart,
  Stethoscope,
  Dog,
  Compass,
  User,
  Users,
  Building2,
  MapPin,
  Mail,
  Phone,
  Lock,
  EyeOff,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Clock,
  ShieldCheck,
  Copy,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import {
  SUPPORTED_COUNTRIES,
  validateTrialEmail,
  validateTrialPhone,
  checkPasswordCriteria,
} from "@/lib/trial-validation";
import { ReCaptchaBox } from "@/components/ui/ReCaptchaBox";

// Service categories matching Screenshot 2
const SERVICE_CATEGORIES = [
  { id: "barbershop", label: "Barbershop", icon: Scissors },
  { id: "body_treatments", label: "Body Treatments", icon: Sparkles },
  { id: "counselling", label: "Counselling & Holistic", icon: HeartHandshake },
  { id: "eyebrows", label: "Eyebrows & Eyelashes", icon: Eye },
  { id: "facial", label: "Facial & Skincare", icon: Sparkles },
  { id: "fitness", label: "Fitness Center", icon: Dumbbell },
  { id: "hair_removal", label: "Hair Removal", icon: Zap },
  { id: "hair_styling", label: "Hair & Styling", icon: Scissors },
  { id: "home_salon", label: "Home Salon Services", icon: Home },
  { id: "injectable", label: "Injectable & Fillers", icon: Syringe },
  { id: "makeup", label: "Makeup Artist", icon: Palette },
  { id: "massage", label: "Massage", icon: Heart },
  { id: "medical_dental", label: "Medical & Dental", icon: Stethoscope },
  { id: "nails", label: "Nails Salon", icon: Sparkles },
  { id: "pet_grooming", label: "Pet Grooming", icon: Dog },
  { id: "tattoo", label: "Tattoo & Piercing", icon: Compass },
];

// Bookable staff counts matching Screenshot 3
const STAFF_OPTIONS = [
  { id: "just_me", label: "Just me", icon: User },
  { id: "2_7", label: "2 - 7 staff", icon: Users },
  { id: "8_20", label: "8 - 20 staff", icon: Users },
  { id: "over_20", label: "Over 20 staff", icon: Building2 },
];

export default function TrialSignupWizard() {
  // Step state: 1 to 7
  // 1: Services, 2: Staff, 3: Business Info, 4: Account Details, 5: Loading Modal, 6: OTP, 7: Active Trial
  const [step, setStep] = useState<number>(1);

  // Form State
  const [services, setServices] = useState<string[]>([]);
  const [staffCount, setStaffCount] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [fullNameTouched, setFullNameTouched] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [addressTouched, setAddressTouched] = useState<boolean>(false);
  const [branchesCount, setBranchesCount] = useState<string>("1 branch");

  const isFullNameValid =
    fullName.trim().length >= 2 && /^[a-zA-Z\s.'-]{2,50}$/.test(fullName.trim());
  const isAddressValid = address.trim().length >= 5;
  const isStep3Valid = isFullNameValid && isAddressValid;

  const [businessName, setBusinessName] = useState<string>("");
  const [businessNameError, setBusinessNameError] = useState<string>("");
  const [isCheckingBusiness, setIsCheckingBusiness] = useState<boolean>(false);

  // Email with Strict Validation
  const [email, setEmail] = useState<string>("");
  const [emailTouched, setEmailTouched] = useState<boolean>(false);
  const [isCheckingMx, setIsCheckingMx] = useState<boolean>(false);
  const [emailMxError, setEmailMxError] = useState<string>("");
  const [isMxVerified, setIsMxVerified] = useState<boolean>(false);

  // Phone with Country Code
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>("IN");
  const [phone, setPhone] = useState<string>("");
  const [phoneTouched, setPhoneTouched] = useState<boolean>(false);

  // Password with Strength Criteria
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [passwordTouched, setPasswordTouched] = useState<boolean>(false);
  const [captchaChecked, setCaptchaChecked] = useState<boolean>(false);

  // OTP Verification State
  const [otpValues, setOtpValues] = useState<string[]>(["", "", "", "", "", ""]);
  const [timerSeconds, setTimerSeconds] = useState<number>(120);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<string>("");
  const [maskedEmail, setMaskedEmail] = useState<string>("");
  const [maskedPhone, setMaskedPhone] = useState<string>("");
  const [demoOtp, setDemoOtp] = useState<string>("123456");

  // Post Verification Credentials State
  const [credentials, setCredentials] = useState<{
    tenantId?: string;
    username: string;
    password: string;
    loginUrl: string;
    validUntil: string;
    trialDays: number;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string>("");

  // Loading States
  const [provisioningStatus, setProvisioningStatus] = useState<string>("Configuring your salon workspace...");
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [resendStatus, setResendStatus] = useState<string>("");

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Real-time Validations
  const selectedCountry =
    SUPPORTED_COUNTRIES.find((c) => c.code === selectedCountryCode) || SUPPORTED_COUNTRIES[0];
  const emailValidation = validateTrialEmail(email);
  const phoneValidation = validateTrialPhone(phone, selectedCountryCode);
  const passwordCriteria = checkPasswordCriteria(password);

  // Timer Effect for Step 6 OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  // Real-time check for duplicate business name
  useEffect(() => {
    if (!businessName.trim()) {
      setBusinessNameError("");
      return;
    }
    const timer = setTimeout(async () => {
      setIsCheckingBusiness(true);
      try {
        const res = await fetch("/api/trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "check-business", businessName: businessName.trim() }),
        });
        const data = await res.json();
        if (!data.available) {
          setBusinessNameError(data.error || "Business name already exists");
        } else {
          setBusinessNameError("");
        }
      } catch {
        setBusinessNameError("");
      } finally {
        setIsCheckingBusiness(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [businessName]);

  // Real-time DNS MX check for email domain existence & mail servers
  useEffect(() => {
    if (!email.trim() || !emailValidation.valid) {
      setEmailMxError("");
      setIsMxVerified(false);
      setIsCheckingMx(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsCheckingMx(true);
      setEmailMxError("");
      try {
        const res = await fetch("/api/trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify-email", email: email.trim() }),
        });
        const data = await res.json();
        if (!data.valid) {
          setEmailMxError(data.error || "Email domain does not exist or has no active mail server");
          setIsMxVerified(false);
        } else {
          setEmailMxError("");
          setIsMxVerified(true);
        }
      } catch {
        setIsMxVerified(true);
      } finally {
        setIsCheckingMx(false);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [email, emailValidation.valid]);

  const toggleService = (id: string) => {
    if (services.includes(id)) {
      setServices(services.filter((s) => s !== id));
    } else {
      setServices([...services, id]);
    }
  };

  // Submit Account -> Provisioning Loader (Step 4 -> 5 -> 6)
  const handleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setPhoneTouched(true);
    setPasswordTouched(true);

    if (!businessName.trim() || businessNameError) return;
    if (!emailValidation.valid || emailMxError) return;
    if (!phoneValidation.valid) return;
    if (!passwordCriteria.allValid) return;
    if (!captchaChecked) {
      alert("Please confirm you are not a robot.");
      return;
    }

    // Move to Step 5 (Provisioning Loader modal)
    setStep(5);
    setProvisioningStatus("Setting up your salon database...");

    const statusUpdates = [
      "Configuring salon services & category catalog...",
      "Generating 7-day trial license...",
      "Provisioning CRM owner credentials...",
      "Dispatching verification code...",
    ];

    let updateIndex = 0;
    const interval = setInterval(() => {
      if (updateIndex < statusUpdates.length) {
        setProvisioningStatus(statusUpdates[updateIndex]);
        updateIndex++;
      }
    }, 600);

    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send-otp",
          businessName: businessName.trim(),
          email: email.trim(),
          phone: phoneValidation.cleanDigits,
          countryCode: selectedCountryCode,
          password: password.trim(),
          services,
          staffCount,
          fullName: fullName.trim() || businessName.trim(),
          address: address.trim(),
          branchesCount,
        }),
      });

      const data = await res.json();
      clearInterval(interval);

      if (!res.ok) {
        setStep(4);
        if (data.field === "businessName" || data.error?.includes("Business name")) {
          setBusinessNameError(data.error);
        } else {
          alert(data.error || "Failed to initiate signup. Please check your details.");
        }
        return;
      }

      setMaskedEmail(data.maskedEmail || email);
      setMaskedPhone(data.maskedPhone || phone);
      if (data.demoOtp) setDemoOtp(data.demoOtp);

      // Transition to Step 6 (OTP Verification)
      setStep(6);
      setTimerSeconds(120);
      setIsTimerRunning(true);
      setOtpValues(["", "", "", "", "", ""]);
      setTimeout(() => otpInputRefs.current[0]?.focus(), 200);
    } catch {
      clearInterval(interval);
      setStep(4);
      alert("Network error. Please try again.");
    }
  };

  // Handle OTP Inputs
  const handleOtpChange = (index: number, val: string) => {
    const char = val.slice(-1);
    const newOtp = [...otpValues];
    newOtp[index] = char;
    setOtpValues(newOtp);

    if (char && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim().slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otpValues];
      for (let i = 0; i < pastedData.length; i++) {
        newOtp[i] = pastedData[i];
      }
      setOtpValues(newOtp);
      const nextIndex = Math.min(pastedData.length, 5);
      otpInputRefs.current[nextIndex]?.focus();
    }
  };

  // Verify OTP (Step 6 -> Step 7)
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpValues.join("");
    if (code.length < 6) {
      setOtpError("Please enter all 6 digits of your verification code.");
      return;
    }

    setOtpError("");
    setIsVerifying(true);

    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify-otp",
          email: email.trim(),
          otp: code,
          fallbackData: {
            businessName,
            email,
            phone: phoneValidation.cleanDigits,
            countryCode: selectedCountryCode,
            password,
            fullName,
            address,
            services,
            staffCount,
            branchesCount,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setOtpError(data.error || "Invalid code. Please try again or click resend.");
        setIsVerifying(false);
        return;
      }

      setCredentials(data.credentials);
      setStep(7); // Active Trial screen!
    } catch {
      setOtpError("Connection error. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setResendStatus("Resending code...");
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send-otp",
          businessName,
          email,
          phone: phoneValidation.cleanDigits,
          countryCode: selectedCountryCode,
          password,
          services,
          staffCount,
          fullName,
          address,
          branchesCount,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.demoOtp) setDemoOtp(data.demoOtp);
        setTimerSeconds(120);
        setIsTimerRunning(true);
        setResendStatus("Code resent successfully!");
        setOtpError("");
      } else {
        setResendStatus("Failed to resend. Please try again.");
      }
    } catch {
      setResendStatus("Error resending code.");
    }
    setTimeout(() => setResendStatus(""), 4000);
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2500);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="relative min-h-screen bg-[#FDFBF9] text-[#1E1535] selection:bg-[#5D3FC2] selection:text-white pb-20 pt-8 sm:pt-14">
      {/* Background Glow Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[50rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(111,79,216,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/2 -right-32 h-80 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,184,0,0.05)_0%,transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {/* TOP BRAND HEADER & TRIAL VALUE PROPOSITION */}
        <div className="mb-8 text-center sm:mb-12">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#5D3FC2_0%,#8D6DF2_100%)] text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              A
            </span>
            <span className="text-2xl font-black tracking-tight text-[#1E1535]">Aura</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1535]">
            Enjoy your free <span className="bg-gradient-to-r from-[#5D3FC2] to-[#B02A6A] bg-clip-text text-transparent">7-day trial</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#6A607F]">
            Unlimited staff, one price &bull; No credit card required &bull; No obligations or contracts
          </p>

          {/* Stepper Dots (Steps 1 to 4) */}
          {step <= 4 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === step
                      ? "w-8 bg-[#5D3FC2]"
                      : i < step
                      ? "w-2 bg-[#A38BE3]"
                      : "w-2 bg-[#E6DEFA]"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ================= STEP 1: WHAT SERVICES DO YOU OFFER? ================= */}
        {step === 1 && (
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
                    onClick={() => toggleService(cat.id)}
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
                onClick={() => setStep(2)}
                disabled={services.length === 0}
                className="inline-flex min-h-[3rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue{services.length > 0 ? ` (${services.length})` : ""}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: HOW MANY BOOKABLE STAFF? ================= */}
        {step === 2 && (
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
                    onClick={() => setStaffCount(opt.label)}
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
                onClick={() => setStep(1)}
                className="inline-flex min-h-[3rem] items-center justify-center gap-1.5 rounded-2xl border border-[#ECE5F6] bg-white px-6 text-sm font-semibold text-[#5A4F73] hover:bg-[#FAF7FF]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!staffCount}
                className="inline-flex min-h-[3rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: TELL US ABOUT YOUR BUSINESS ================= */}
        {step === 3 && (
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
                if (isStep3Valid) setStep(4);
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
                    className="w-full rounded-2xl border border-[#E5DBF4] bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-[#1E1535] focus:border-[#5D3FC2] focus:outline-none focus:ring-4 focus:ring-[#5D3FC2]/12"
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
                  onClick={() => setStep(2)}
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
        )}

        {/* ================= STEP 4: CREATE YOUR ACCOUNT (WITH STRICT CRITERIA) ================= */}
        {step === 4 && (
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

            <form onSubmit={handleAccountSubmit} className="space-y-4">
              {/* Business Name with Uniqueness Validation (Matching Screenshot 5) */}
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
                      setIsMxVerified(false);
                      setEmailMxError("");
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

              {/* Password with Strict Criteria (8+ chars, 1 Upper, 1 Lower, 1 Number, 1 Special) */}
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8F84A8] hover:text-[#5D3FC2]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {/* Password Criteria Checklist (Turns Green in Real Time) */}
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

              {/* Authentic Google reCAPTCHA v2 ("I'm not a robot") */}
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
                  onClick={() => setStep(3)}
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-1.5 rounded-2xl border border-[#ECE5F6] bg-white px-6 text-sm font-semibold text-[#5A4F73] hover:bg-[#FAF7FF]"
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
                  className="inline-flex min-h-[3.25rem] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all duration-200 hover:bg-[#4E34A7] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sign Up for Free
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= STEP 5: PROVISIONING MODAL OVERLAY (Screenshot 6) ================= */}
        {step === 5 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="animate-in zoom-in-95 duration-200 w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl border border-[#ECE5F6]">
              {/* Spinner Ring */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#ECE5F6] border-t-[#5D3FC2]" />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-[#1E1535]">
                We are setting up your account!
              </h3>
              <p className="mt-2 text-sm text-[#7B7291]">
                {provisioningStatus}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#5D3FC2]">
                Please wait...
              </p>
            </div>
          </div>
        )}

        {/* ================= STEP 6: OTP VERIFICATION PAGE (Screenshot 7) ================= */}
        {step === 6 && (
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
                        className="text-[11px] font-semibold text-[#8F84A8] hover:text-[#5D3FC2] underline"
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
                    className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-[#1E1535] px-6 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#2F2252] disabled:opacity-50"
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
                    If you haven't received it, please check your inbox or spam folder, or{" "}
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={timerSeconds > 0}
                      className="font-bold text-[#5D3FC2] hover:underline disabled:opacity-50 disabled:no-underline"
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
        )}

        {/* ================= STEP 7: TRIAL ACTIVE & CRM LOGIN CREDENTIALS ================= */}
        {step === 7 && credentials && (
          <div className="mx-auto max-w-xl animate-in zoom-in-95 duration-300">
            <div className="overflow-hidden rounded-[2.5rem] border border-[#ECE5F6] bg-white p-6 sm:p-10 text-center shadow-[0_24px_80px_rgba(93,63,194,0.14)]">
              {/* Success Badge */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 ring-8 ring-emerald-500/5">
                <CheckCircle2 className="h-10 w-10 text-emerald-500" />
              </div>

              <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
                🎉 Trial Successfully Activated in CRM
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1535]">
                Your 7-Day Free Trial is Live!
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#6A607F] leading-relaxed">
                An automated email with your login credentials and instant access link has been sent to{" "}
                <strong className="text-[#1E1535]">{email}</strong>.
              </p>

              {/* Credentials Highlight Card */}
              <div className="mt-6 text-left rounded-2xl bg-gradient-to-br from-[#2D176F] to-[#5D3FC2] p-5 sm:p-6 text-white shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/15">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FFD56B]">
                    Aura CRM Login Details
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    7 Days Active
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  {credentials.tenantId && (
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Tenant Workspace ID:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-purple-200">{credentials.tenantId}</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(credentials.tenantId || "", "tenant")}
                          className="text-white/70 hover:text-white"
                          title="Copy tenant ID"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Login Portal:</span>
                    <a
                      href={credentials.loginUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#FFD56B] underline flex items-center gap-1 hover:text-white"
                    >
                      salon-aura.aurashinecrm.com
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Username / Email:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white">{credentials.username}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(credentials.username, "user")}
                        className="text-white/70 hover:text-white"
                        title="Copy username"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Password:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white">{credentials.password}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(credentials.password, "pass")}
                        className="text-white/70 hover:text-white"
                        title="Copy password"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                    <span className="text-white/70">Valid Through:</span>
                    <span className="font-bold text-emerald-300">{credentials.validUntil}</span>
                  </div>
                </div>

                {copiedKey && (
                  <div className="mt-3 text-center text-xs text-[#52FFA8] font-bold">
                    ✓ Copied {copiedKey} to clipboard!
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <a
                  href={credentials.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.3)] transition-all hover:bg-[#4E34A7] hover:-translate-y-0.5"
                >
                  Launch Aura CRM Dashboard
                  <ExternalLink className="h-4 w-4" />
                </a>

                <Link
                  href="/"
                  className="inline-flex min-h-[2.75rem] w-full items-center justify-center text-xs font-bold text-[#5D3FC2] hover:underline"
                >
                  ← Return to Home Page
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
