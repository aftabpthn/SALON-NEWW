import { LucideIcon } from "lucide-react";

export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface ServiceCategory {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface StaffOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface TrialCredentials {
  tenantId?: string;
  username: string;
  password: string;
  loginUrl: string;
  validUntil: string;
  trialDays: number;
}

export interface TrialFormData {
  services: string[];
  staffCount: string;
  fullName: string;
  address: string;
  branchesCount: string;
  businessName: string;
  email: string;
  phone: string;
  countryCode: string;
  password: string;
  trialDays?: number;
}
