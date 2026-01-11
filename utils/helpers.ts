import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { SHOCKING_COMPARISONS } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getShockingComparison(totalSpend: number): string {
  for (let i = SHOCKING_COMPARISONS.length - 1; i >= 0; i--) {
    if (totalSpend >= SHOCKING_COMPARISONS[i].threshold) {
      return SHOCKING_COMPARISONS[i].text;
    }
  }
  return "That's a nice shopping spree! 🛍️";
}

export function generateReportId(): string {
  return `rep_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}
