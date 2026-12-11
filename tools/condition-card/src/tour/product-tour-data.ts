import {
  BookOpen, CalendarDays, Dumbbell, HeartPulse, LayoutDashboard, Pill,
  ShieldAlert, Users, Wallet, Wind, Zap,
} from "lucide-react";

const base = typeof location !== "undefined" && location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "";

export const tourScreens = [
  {
    id: "dashboard", label: "Dashboard", icon: LayoutDashboard, className: "tour-dashboard",
    description: "Your health records, together in one overview.",
    src: base + "/landing/product-tour/dashboard.webp",
  },
  {
    id: "chronic-pain", label: "Chronic Pain", icon: HeartPulse, className: "tour-chronic-pain",
    description: "Pain entries, flares and the details you want to remember.",
    src: base + "/landing/product-tour/chronic-pain.webp",
  },
  {
    id: "asthma", label: "Asthma", icon: Wind, className: "tour-asthma",
    description: "Keep peak flow readings and asthma notes in one place.",
    src: base + "/landing/product-tour/asthma.webp",
  },
  {
    id: "epilepsy", label: "Epilepsy", icon: Zap, className: "tour-epilepsy",
    description: "Seizure events, warning signs, duration and recovery.",
    src: base + "/landing/product-tour/epilepsy.webp",
  },
  {
    id: "medications", label: "Medications", icon: Pill, className: "tour-medications",
    description: "A clearer view of medications, schedules and dose records.",
    src: base + "/landing/product-tour/medications.webp",
  },
  {
    id: "appointments", label: "Appointments", icon: CalendarDays, className: "tour-appointments",
    description: "Keep appointments and the notes that go with them together.",
    src: base + "/landing/product-tour/appointments.webp",
  },
  {
    id: "care-circle", label: "Care Circle", icon: Users, className: "tour-care-circle",
    description: "Keep the people involved in your care close at hand.",
    src: base + "/landing/product-tour/care-circle.webp",
  },
  {
    id: "exercises", label: "Exercises", icon: Dumbbell, className: "tour-exercises",
    description: "A place for your exercise routines and activity records.",
    src: base + "/landing/product-tour/exercises.webp",
  },
  {
    id: "reflection", label: "Reflection", icon: BookOpen, className: "tour-reflection",
    description: "Make space for personal reflections and everyday observations.",
    src: base + "/landing/product-tour/reflection.webp",
  },
  {
    id: "expenses", label: "Expenses", icon: Wallet, className: "tour-expenses",
    description: "Keep health-related expenses organised in one place.",
    src: base + "/landing/product-tour/expenses.webp",
  },
  {
    id: "emergency-plan", label: "Emergency Plan", icon: ShieldAlert, className: "tour-emergency-plan",
    description: "Keep important care instructions and emergency details together.",
    src: base + "/landing/product-tour/emergency-plan.webp",
  },
];

export type TourScreen = (typeof tourScreens)[number];
