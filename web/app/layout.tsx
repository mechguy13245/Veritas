import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import { SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"], axes: ["opsz"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const title = "SealByte · AI-speed audits, signed by senior auditors";
const description =
  "Smart contract, security, AI-system and compliance audits. AI does the evidence work, senior auditors sign every finding. Days, not weeks. Paid in USDC or USDT.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#EAEAE7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
