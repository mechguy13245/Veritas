// Company details used by the footer and every legal page (Terms, Privacy,
// Refunds, Company). BitPay checks that the registered business name on its
// application matches the name on the website and in the terms, so fill these
// in exactly as they appear on the trade licence.
//
// A production build on Vercel fails while any required field is empty (see
// assertCompanyComplete), so placeholder legal pages can never go live.

import { BRAND } from "./content";

export const COMPANY = {
  /** Registered legal name, exactly as on the trade licence, e.g. "Veritas Labs FZ-LLC". */
  legalName: "Helion Studio LLC",
  /** Name the business trades under on this site. */
  tradingName: BRAND,
  /** Entity type and where it is registered. */
  registration: "Wyoming limited liability company, United States",
  /** Registered office address, one line. */
  address: "30 N Gould St Ste R, Sheridan, WY 82801, United States",
  /** Contact email, ideally on the company's own domain. */
  email: "team@helion.agency",
  /** Optional phone number in international format. */
  phone: "",
  /** Law that governs the terms, e.g. "the laws of the Emirate of Dubai and the federal laws of the UAE". */
  governingLaw: "the laws of the State of Wyoming and applicable United States federal law",
  /** Courts or arbitration seat for disputes, e.g. "the courts of Dubai". */
  disputeForum: "the state and federal courts located in Wyoming, United States",
};

export const LEGAL_UPDATED = "8 December 2026";

export const LEGAL_LINKS = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refunds", label: "Refund & Cancellation Policy" },
  { href: "/company", label: "Company details" },
] as const;

const REQUIRED = ["legalName", "registration", "address", "email", "governingLaw", "disputeForum"] as const;

export function missingCompanyFields(): string[] {
  return REQUIRED.filter((k) => !COMPANY[k].trim());
}

/** Shows a visible marker for a detail that is still missing (preview builds only). */
export function co(key: keyof typeof COMPANY): string {
  const v = COMPANY[key].trim();
  return v || `[${key} to be confirmed]`;
}

export function assertCompanyComplete() {
  const missing = missingCompanyFields();
  if (missing.length && process.env.VERCEL_ENV === "production") {
    throw new Error(`lib/legal.ts: company details missing (${missing.join(", ")}). Fill them in before deploying.`);
  }
}
