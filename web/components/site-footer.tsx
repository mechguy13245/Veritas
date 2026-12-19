import Link from "next/link";
import { Mark, Wordmark } from "@/components/brand";
import { BRAND } from "@/lib/content";
import { COMPANY, LEGAL_LINKS, assertCompanyComplete, co } from "@/lib/legal";

export function SiteFooter() {
  assertCompanyComplete();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-co">
            <Link className="brand brand-sm" href="/" aria-label={`${BRAND} home`}>
              <Mark />
              <Wordmark />
            </Link>
            <address>
              {co("legalName")}
              <br />
              {co("address")}
              <br />
              <a href={`mailto:${COMPANY.email}`}>{co("email")}</a>
              {COMPANY.phone && (
                <>
                  {" · "}
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
                </>
              )}
            </address>
          </div>
          <nav aria-label="Legal" className="foot-legal">
            <ul>
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="foot-bottom">
          <p className="fine">
            Professional service payments are processed by BitPay. Engagements are quoted and invoiced in US dollars
            and paid in cryptocurrency. App subscriptions are planned; app checkout is not available yet.
            Security audits, penetration tests and readiness reviews are professional services, not statutory audits,
            and are not a guarantee of security.
          </p>
          <p className="fine">
            © 2026 {co("legalName")}
            {COMPANY.legalName && COMPANY.legalName !== BRAND ? `, trading as ${BRAND}` : ""}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
