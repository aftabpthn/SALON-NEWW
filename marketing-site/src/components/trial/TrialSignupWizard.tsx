"use client";

import React, { useState, useEffect, useRef } from "react";
import { StepNumber, TrialCredentials } from "./types";
import {
  SUPPORTED_COUNTRIES,
  validateTrialEmail,
  validateTrialPhone,
  checkPasswordCriteria,
} from "./validation";
import { Step1Services } from "./steps/Step1Services";
import { Step2Staff } from "./steps/Step2Staff";
import { Step3BusinessInfo } from "./steps/Step3BusinessInfo";
import { Step4Account } from "./steps/Step4Account";
import { Step5Provisioning } from "./steps/Step5Provisioning";
import { Step6Otp } from "./steps/Step6Otp";
import { Step7ActiveTrial } from "./steps/Step7ActiveTrial";

export default function TrialSignupWizard() {
  // Dynamic Trial Duration: Defaults to 7, can be overridden via ?trial=7 / ?trial=15 / ?trial=30
  const [trialDays, setTrialDays] = useState<number>(7);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const t = Number(params.get("trial"));
    if (t > 0 && !isNaN(t)) {
      const id = window.setTimeout(() => setTrialDays(t), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  // Step state: 1 to 7
  const [step, setStep] = useState<StepNumber>(1);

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
  const [credentials, setCredentials] = useState<TrialCredentials | null>(null);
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
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Real-time check for duplicate business name
  useEffect(() => {
    const trimmed = businessName.trim();
    const timer = setTimeout(async () => {
      if (!trimmed) {
        setBusinessNameError("");
        return;
      }
      setIsCheckingBusiness(true);
      try {
        const res = await fetch("/api/trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "check-business", businessName: trimmed }),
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
    }, trimmed ? 400 : 0);

    return () => clearTimeout(timer);
  }, [businessName]);

  // Real-time DNS MX check for email domain existence & mail servers
  useEffect(() => {
    const trimmed = email.trim();
    const isValidFormat = Boolean(trimmed && emailValidation.valid);

    const timer = setTimeout(async () => {
      if (!isValidFormat) {
        setEmailMxError("");
        setIsMxVerified(false);
        setIsCheckingMx(false);
        return;
      }
      setIsCheckingMx(true);
      setEmailMxError("");
      try {
        const res = await fetch("/api/trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify-email", email: trimmed }),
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
      `Generating ${trialDays}-day trial license...`,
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
          trialDays,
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
            trialDays,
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
      setStep(7); // Active Trial screen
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
          trialDays,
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
    <div className="relative min-h-screen bg-[#FDFBF9] text-[#1E1535] selection:bg-[#5D3FC2] selection:text-white pb-20 pt-8 sm:pt-10 lg:pt-28">
      {/* Background Glow Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[50rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(111,79,216,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/2 -right-32 h-80 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,184,0,0.05)_0%,transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {/* TOP BRAND HEADER & TRIAL VALUE PROPOSITION */}
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1535]">
            Enjoy your free{" "}
            <span className="bg-gradient-to-r from-[#5D3FC2] to-[#B02A6A] bg-clip-text text-transparent">
              {trialDays}-day trial
            </span>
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
          <Step1Services
            services={services}
            onToggleService={toggleService}
            onNext={() => setStep(2)}
          />
        )}

        {/* ================= STEP 2: HOW MANY BOOKABLE STAFF? ================= */}
        {step === 2 && (
          <Step2Staff
            staffCount={staffCount}
            onSelectStaff={(cnt) => setStaffCount(cnt)}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}

        {/* ================= STEP 3: TELL US ABOUT YOUR BUSINESS ================= */}
        {step === 3 && (
          <Step3BusinessInfo
            fullName={fullName}
            setFullName={setFullName}
            fullNameTouched={fullNameTouched}
            setFullNameTouched={setFullNameTouched}
            isFullNameValid={isFullNameValid}
            address={address}
            setAddress={setAddress}
            addressTouched={addressTouched}
            setAddressTouched={setAddressTouched}
            isAddressValid={isAddressValid}
            branchesCount={branchesCount}
            setBranchesCount={setBranchesCount}
            isStep3Valid={isStep3Valid}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}

        {/* ================= STEP 4: CREATE YOUR ACCOUNT ================= */}
        {step === 4 && (
          <Step4Account
            businessName={businessName}
            setBusinessName={setBusinessName}
            businessNameError={businessNameError}
            isCheckingBusiness={isCheckingBusiness}
            email={email}
            setEmail={setEmail}
            emailTouched={emailTouched}
            setEmailTouched={setEmailTouched}
            emailValidation={emailValidation}
            isCheckingMx={isCheckingMx}
            emailMxError={emailMxError}
            isMxVerified={isMxVerified}
            setIsMxVerified={setIsMxVerified}
            setEmailMxError={setEmailMxError}
            selectedCountryCode={selectedCountryCode}
            setSelectedCountryCode={setSelectedCountryCode}
            selectedCountry={selectedCountry}
            phone={phone}
            setPhone={setPhone}
            phoneTouched={phoneTouched}
            setPhoneTouched={setPhoneTouched}
            phoneValidation={phoneValidation}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            passwordTouched={passwordTouched}
            setPasswordTouched={setPasswordTouched}
            passwordCriteria={passwordCriteria}
            captchaChecked={captchaChecked}
            setCaptchaChecked={setCaptchaChecked}
            onSubmit={handleAccountSubmit}
            onBack={() => setStep(3)}
          />
        )}

        {/* ================= STEP 5: PROVISIONING MODAL OVERLAY ================= */}
        {step === 5 && (
          <Step5Provisioning provisioningStatus={provisioningStatus} />
        )}

        {/* ================= STEP 6: OTP VERIFICATION PAGE ================= */}
        {step === 6 && (
          <Step6Otp
            maskedEmail={maskedEmail}
            maskedPhone={maskedPhone}
            demoOtp={demoOtp}
            otpValues={otpValues}
            otpInputRefs={otpInputRefs}
            handleOtpChange={handleOtpChange}
            handleOtpKeyDown={handleOtpKeyDown}
            handleOtpPaste={handleOtpPaste}
            timerSeconds={timerSeconds}
            formatTimer={formatTimer}
            otpError={otpError}
            isVerifying={isVerifying}
            handleVerifyOtp={handleVerifyOtp}
            handleResendOtp={handleResendOtp}
            resendStatus={resendStatus}
            setOtpValues={setOtpValues}
          />
        )}

        {/* ================= STEP 7: TRIAL ACTIVE & CRM LOGIN CREDENTIALS ================= */}
        {step === 7 && credentials && (
          <Step7ActiveTrial
            credentials={credentials}
            email={email}
            copiedKey={copiedKey}
            copyToClipboard={copyToClipboard}
            trialDays={trialDays}
          />
        )}
      </div>
    </div>
  );
}
