// Planned app subscriptions. Professional engagement quotes stay in content.ts.
export const APP_URL = "https://sealbyte-app.vercel.app";

export const APP_PLANS = [
  { name: "Starter", price: 99, audience: "For your first release review workflows." },
  { name: "Business", price: 499, audience: "For teams reviewing releases regularly." },
  { name: "Enterprise", price: 999, audience: "For organizations coordinating release evidence." },
] as const;

export const APP_FEATURES = [
  "Upload evidence documents or add review notes",
  "Review AI observations alongside their source references",
  "Record lead decisions and invite an independent peer",
  "Export signed reports as PDF and JSON",
] as const;
