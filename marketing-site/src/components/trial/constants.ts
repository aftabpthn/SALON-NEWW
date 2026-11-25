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
} from "lucide-react";
import { ServiceCategory, StaffOption } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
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

export const STAFF_OPTIONS: StaffOption[] = [
  { id: "just_me", label: "Just me", icon: User },
  { id: "2_7", label: "2 - 7 staff", icon: Users },
  { id: "8_20", label: "8 - 20 staff", icon: Users },
  { id: "over_20", label: "Over 20 staff", icon: Building2 },
];
