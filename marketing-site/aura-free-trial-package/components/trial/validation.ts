import {
  SUPPORTED_COUNTRIES,
  CountryInfo,
  PasswordRequirements,
  validateTrialEmail,
  validateTrialPhone,
  checkPasswordCriteria,
} from "@/lib/trial-validation";

export {
  SUPPORTED_COUNTRIES,
  validateTrialEmail,
  validateTrialPhone,
  checkPasswordCriteria,
};

export type { CountryInfo, PasswordRequirements };

export type EmailValidationResult = {
  valid: boolean;
  error?: string;
};

export type PhoneValidationResult = {
  valid: boolean;
  error?: string;
  cleanDigits: string;
};
