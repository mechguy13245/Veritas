import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import { SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"], axes: ["opsz"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const title = "Smart Contract and AI Security Audits | SealByte";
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
      <body>
        {process.env.POSTHOG_PROJECT_TOKEN && (
          <Script
            id="helion-analytics"
            src="/helion-analytics.js"
            strategy="beforeInteractive"
            data-product="sealbyte"
            data-surface="landing"
            data-project-token={process.env.POSTHOG_PROJECT_TOKEN}
          />
        )}
        {children}
      </body>
    </html>
  );
}
