# Aura Free Trial Package — Setup & CRM Integration Guide

Yeh package Aura Salon CRM ke 7-Day Free Trial system ka complete standalone bundle hai, jise aap apni kisi bhi doosri website (Next.js App Router ya React) mein use kar sakte hain aur **same CRM backend** se connect kar sakte hain.

---

## 📁 Package Directory Structure

```text
aura-free-trial-package/
├── pages/
│   ├── trial/page.tsx               # /trial route entry point
│   └── signup/page.tsx              # /signup route alias
├── components/
│   ├── trial/
│   │   ├── TrialSignupWizard.tsx    # Main multi-step wizard orchestrator
│   │   ├── types.ts                 # TypeScript interfaces & state definitions
│   │   ├── constants.ts             # 16 Service categories & 4 staff options
│   │   ├── validation.ts            # Client-side validation exports
│   │   ├── index.ts                 # Clean barrel export
│   │   └── steps/
│   │       ├── Step1Services.tsx    # Screen 1: Salon category selector
│   │       ├── Step2Staff.tsx       # Screen 2: Staff / team size selector
│   │       ├── Step3BusinessInfo.tsx# Screen 3: Business name, address, branches
│   │       ├── Step4Account.tsx     # Screen 4: Owner name, email, phone, password
│   │       ├── Step5Provisioning.tsx# Screen 5: Account provisioning loading modal
│   │       ├── Step6Otp.tsx         # Screen 6: Mobile/Email OTP verification
│   │       └── Step7ActiveTrial.tsx # Screen 7: Active trial success & CRM credentials
│   └── ui/
│       └── ReCaptchaBox.tsx         # Google reCAPTCHA v2 checkbox component
├── api/
│   └── trial/
│       └── route.ts                 # Next.js API route (/api/trial) backend endpoint
├── lib/
│   └── trial-validation.ts          # Country codes, phone rules, email hygiene, password strength
├── scripts/
│   └── provision-trial.mjs          # Direct CRM SQLite provisioning script (if co-located)
└── INTEGRATION_GUIDE.md             # This guide
```

---

## 🚀 How to Install in Your Other Next.js Website

### Step 1: Copy Files to Your Target Project
1. Copy `pages/trial/` → `src/app/trial/`
2. Copy `pages/signup/` → `src/app/signup/`
3. Copy `api/trial/` → `src/app/api/trial/`
4. Copy `components/trial/` → `src/components/trial/`
5. Copy `components/ui/ReCaptchaBox.tsx` → `src/components/ui/ReCaptchaBox.tsx`
6. Copy `lib/trial-validation.ts` → `src/lib/trial-validation.ts`
7. Copy `scripts/provision-trial.mjs` → `scripts/provision-trial.mjs`

---

### Step 2: Install Required NPM Dependencies
Apne doosre project ke terminal me run karein:
```bash
npm install lucide-react resend
```
*(Note: `better-sqlite3` optional hai agar aap direct REST API mode use karte hain).*

---

### Step 3: Configure Environment Variables (`.env.local`)
Apne doosre project ke `.env.local` me yeh keys daalein:

```env
# 1. Aura CRM Backend URL (same backend jo abhi live hai ya local dev)
# Local: http://127.0.0.1:4000  |  Production: https://srv2150597.hstgr.cloud
AURA_API_URL="https://srv2150597.hstgr.cloud"

# 2. Resend API Key (Trial activation email & OTP delivery ke liye)
RESEND_API_KEY="re_your_api_key_here"
RESEND_FROM="Aura Salon OS <onboarding@resend.dev>"

# 3. Google reCAPTCHA v2 Site Key
NEXT_PUBLIC_RECAPTCHA_SITE_KEY="6LcwyCkuAAAAAIUPyCyqp_2K-7FKrzTOAMAl6toF"
```

---

## 🔗 How it Connects to the Same CRM Backend

Jab koi user Step 6 pe OTP verify karta hai:
1. `/api/trial/route.ts` execute hota hai.
2. Yeh aapke Aura CRM Express backend ko call karta hai:
   ```ts
   POST ${AURA_API_URL}/api/trial-provision
   ```
   **Payload sent to CRM backend:**
   ```json
   {
     "businessName": "Glamour Salon",
     "fullName": "Rahul Sharma",
     "email": "owner@glamoursalon.com",
     "phone": "9812345678",
     "countryCode": "IN",
     "password": "Password#123",
     "services": ["hair_styling", "nails"],
     "staffCount": "2 - 7 staff",
     "address": "Bandra West, Mumbai",
     "branchesCount": "1 branch"
   }
   ```
3. Aura CRM Backend automatically:
   - Naya Tenant workspace create karta hai (`tenantId: tenant_glamour_...`).
   - Default Branch setup karta hai.
   - Owner login user account create karta hai.
   - 7 days ki trial subscription license link karta hai.
4. Response me CRM credentials wapas aate hain aur Step 7 screen par user ko CRM Login URL (`https://srv2150597.hstgr.cloud/login`) ke saath instant access mil jaata hai!
