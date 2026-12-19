import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { BRAND, PRICES } from "@/lib/content";
import { COMPANY, co } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/company" },
  title: `Company details · ${BRAND}`,
  description: `Legal entity, registration and contact details for ${BRAND}.`,
};

export default function Company() {
  const rows: [string, React.ReactNode][] = [
    ["Legal name", co("legalName")],
    ["Trading name", COMPANY.tradingName],
    ["Entity", co("registration")],
    ["Registered address", co("address")],
    ["Email", <a key="e" href={`mailto:${COMPANY.email}`}>{co("email")}</a>],
    ...(COMPANY.phone ? ([["Phone", COMPANY.phone]] as [string, React.ReactNode][]) : []),
    ["What we sell", "Security audits, penetration tests, AI system audits and compliance readiness reviews (professional services)"],
    ["Service prices", <Link key="p" href="/#service-pricing">Listed on our professional service pricing section, in US dollars, from {PRICES[0].from}</Link>],
    ["Payment", "Cryptocurrency only, processed by BitPay"],
  ];
  return (
    <LegalPage
      path="/company"
      title="Company details"
      intro={
        <p>
          {BRAND} is the trading name of {co("legalName")}. This website, our quotes, our invoices and our contracts
          are all issued by this company.
        </p>
      }
    >
      <div className="table-wrap legal-table">
        <table className="prices">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LegalPage>
  );
}
