// Country list with flags, dial codes, and country-specific validation rules
export type CountryInfo = {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  placeholder: string;
  expectedLength: string;
  hint: string;
  validate: (digits: string) => boolean;
};

export const SUPPORTED_COUNTRIES: CountryInfo[] = [
  {
    code: "IN",
    name: "India",
    dialCode: "+91",
    flag: "🇮🇳",
    placeholder: "98123 45678",
    expectedLength: "10 digits",
    hint: "10-digit mobile number starting with 6, 7, 8, or 9",
    validate: (d) => /^[6-9]\d{9}$/.test(d),
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    dialCode: "+971",
    flag: "🇦🇪",
    placeholder: "50 123 4567",
    expectedLength: "9 digits",
    hint: "9-digit mobile number starting with 5 (e.g. 50, 52, 54, 55)",
    validate: (d) => /^5\d{8}$/.test(d),
  },
  {
    code: "US",
    name: "United States",
    dialCode: "+1",
    flag: "🇺🇸",
    placeholder: "202 555 0123",
    expectedLength: "10 digits",
    hint: "10-digit number with area code starting 2-9",
    validate: (d) => /^[2-9]\d{2}[2-9]\d{6}$/.test(d),
  },
  {
    code: "GB",
    name: "United Kingdom",
    dialCode: "+44",
    flag: "🇬🇧",
    placeholder: "7911 123456",
    expectedLength: "10 digits",
    hint: "10-digit mobile number starting with 7",
    validate: (d) => /^7\d{9}$/.test(d),
  },
  {
    code: "CA",
    name: "Canada",
    dialCode: "+1",
    flag: "🇨🇦",
    placeholder: "416 555 0123",
    expectedLength: "10 digits",
    hint: "10-digit number with valid area code",
    validate: (d) => /^[2-9]\d{2}[2-9]\d{6}$/.test(d),
  },
  {
    code: "AU",
    name: "Australia",
    dialCode: "+61",
    flag: "🇦🇺",
    placeholder: "412 345 678",
    expectedLength: "9 digits",
    hint: "9-digit mobile number starting with 4",
    validate: (d) => /^4\d{8}$/.test(d),
  },
  {
    code: "SG",
    name: "Singapore",
    dialCode: "+65",
    flag: "🇸🇬",
    placeholder: "8123 4567",
    expectedLength: "8 digits",
    hint: "8-digit mobile number starting with 8 or 9",
    validate: (d) => /^[89]\d{7}$/.test(d),
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    dialCode: "+966",
    flag: "🇸🇦",
    placeholder: "50 123 4567",
    expectedLength: "9 digits",
    hint: "9-digit mobile number starting with 5",
    validate: (d) => /^5\d{8}$/.test(d),
  },
  {
    code: "QA",
    name: "Qatar",
    dialCode: "+974",
    flag: "🇶🇦",
    placeholder: "3312 3456",
    expectedLength: "8 digits",
    hint: "8-digit number starting with 3, 5, 6, or 7",
    validate: (d) => /^[3567]\d{7}$/.test(d),
  },
  {
    code: "KW",
    name: "Kuwait",
    dialCode: "+965",
    flag: "🇰🇼",
    placeholder: "5123 4567",
    expectedLength: "8 digits",
    hint: "8-digit number starting with 5, 6, or 9",
    validate: (d) => /^[569]\d{7}$/.test(d),
  },
  {
    code: "OM",
    name: "Oman",
    dialCode: "+968",
    flag: "🇴🇲",
    placeholder: "9123 4567",
    expectedLength: "8 digits",
    hint: "8-digit number starting with 7 or 9",
    validate: (d) => /^[79]\d{7}$/.test(d),
  },
  {
    code: "BH",
    name: "Bahrain",
    dialCode: "+973",
    flag: "🇧🇭",
    placeholder: "3912 3456",
    expectedLength: "8 digits",
    hint: "8-digit number starting with 3, 6, or 7",
    validate: (d) => /^[367]\d{7}$/.test(d),
  },
];

// Disposable & Burner Email Domains Blocklist
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "throwawaymail.com",
  "trashmail.com",
  "yopmail.com",
  "sharklasers.com",
  "getairmail.com",
  "dispostable.com",
  "fakeinbox.com",
  "temp-mail.org",
  "generator.email",
  "emailondeck.com",
  "inboxkitten.com",
  "crazymailing.com",
  "mohmal.com",
  "burnermail.io",
  "maildrop.cc",
  "discard.email",
  "mytemp.email",
  "getnada.com",
  "tempail.com",
]);

// Dummy / Keyboard Mash Emails Blocklist
const DUMMY_EMAILS = new Set([
  "test@test.com",
  "admin@admin.com",
  "asdf@asdf.com",
  "user@user.com",
  "xyz@xyz.com",
  "abc@abc.com",
  "demo@demo.com",
  "sample@sample.com",
  "fake@fake.com",
  "dummy@dummy.com",
  "123@123.com",
  "test@gmail.com",
  "asdf@gmail.com",
  "sample@gmail.com",
  "nobody@gmail.com",
  "qwerty@gmail.com",
]);

/**
 * Strict Email Validator:
 * - Proper RFC format
 * - Blocks disposable/burner domains
 * - Blocks dummy/fake addresses
 * - For Gmail: enforces min 6 alphanumeric characters before @gmail.com
 */
export function validateTrialEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = String(email || "").trim().toLowerCase();
  if (!trimmed) {
    return { valid: false, error: "Email address is required" };
  }

  // Strict email regex with valid TLD of at least 2 chars
  const emailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed) || trimmed.includes("..")) {
    return { valid: false, error: "Please enter a valid email address (e.g. name@salon.com)" };
  }

  const [localPart, domain] = trimmed.split("@");

  if (localPart.length < 3) {
    return { valid: false, error: "Email username must be at least 3 characters" };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, error: "Temporary and disposable email addresses are not permitted" };
  }

  if (DUMMY_EMAILS.has(trimmed)) {
    return { valid: false, error: "Please enter your genuine salon or business email address" };
  }

  // Gmail-specific hygiene (Google requires min 6 alphanumeric characters)
  if (domain === "gmail.com" || domain === "googlemail.com") {
    const cleanLocal = localPart.replace(/\./g, "");
    if (cleanLocal.length < 6) {
      return { valid: false, error: "Gmail addresses must have at least 6 characters before @gmail.com" };
    }
    // Reject obvious keyboard mash / repetitive characters
    if (/^(.)\1+$/.test(cleanLocal) || cleanLocal === "123456" || cleanLocal === "qwerty" || cleanLocal === "asdfgh") {
      return { valid: false, error: "Please enter a genuine, active Gmail address" };
    }
  }

  return { valid: true };
}

/**
 * Phone Number Validator by Country:
 * - Validates digits against selected country's rules
 */
export function validateTrialPhone(phone: string, countryCode: string): { valid: boolean; error?: string; cleanDigits: string } {
  const cleanDigits = String(phone || "").replace(/\D/g, "");
  const country = SUPPORTED_COUNTRIES.find((c) => c.code === countryCode) || SUPPORTED_COUNTRIES[0];

  if (!cleanDigits) {
    return { valid: false, error: "Phone number is required", cleanDigits: "" };
  }

  const isValid = country.validate(cleanDigits);
  if (!isValid) {
    return {
      valid: false,
      error: `Invalid number for ${country.name}. Must be ${country.hint}`,
      cleanDigits,
    };
  }

  return { valid: true, cleanDigits };
}

/**
 * Password Strength & Requirements:
 * - Minimum 8 characters
 * - At least 1 uppercase letter (A-Z)
 * - At least 1 lowercase letter (a-z)
 * - At least 1 number (0-9)
 * - At least 1 special character (!@#$%^&*...)
 */
export type PasswordRequirements = {
  minLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  allValid: boolean;
  score: number; // 0 to 5
};

export function checkPasswordCriteria(password: string): PasswordRequirements {
  const pw = String(password || "");
  const minLength = pw.length >= 8;
  const hasUppercase = /[A-Z]/.test(pw);
  const hasLowercase = /[a-z]/.test(pw);
  const hasNumber = /[0-9]/.test(pw);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(pw);

  const criteria = [minLength, hasUppercase, hasLowercase, hasNumber, hasSpecial];
  const score = criteria.filter(Boolean).length;
  const allValid = criteria.every(Boolean);

  return {
    minLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecial,
    allValid,
    score,
  };
}
