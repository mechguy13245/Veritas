import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import css from "./guide.module.css";

const description = "Prepare a security audit brief with a fixed release, review boundaries, evidence owners and sign-off criteria. Includes an example handoff table.";
const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Security audit scope checklist",
  "description": "Prepare a security audit brief with a fixed release, review boundaries, evidence owners and sign-off criteria. Includes an example handoff table.",
  "url": "https://www.sealbyte.org/guides/security-audit-scope-checklist",
  "mainEntityOfPage": "https://www.sealbyte.org/guides/security-audit-scope-checklist",
  "datePublished": "2026-12-22",
  "author": {
    "@type": "Organization",
    "name": "SealByte",
    "url": "https://www.sealbyte.org"
  },
  "inLanguage": "en"
};

export const metadata: Metadata = {
  title: "Security audit scope checklist | SealByte",
  description,
  alternates: { canonical: "https://www.sealbyte.org/guides/security-audit-scope-checklist" },
  openGraph: { type: "article", title: "Security audit scope checklist", description, url: "https://www.sealbyte.org/guides/security-audit-scope-checklist" },
};

export default function Guide() {
  return (
    <>
      <main className={css.page} id="main">
        <article>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
          <nav aria-label="Breadcrumb"><Link href="/">SealByte</Link> <span aria-hidden="true"> / </span> Guides</nav>
          <header>
            <h1>Security audit scope checklist</h1>
            <p className={css.intro}>A useful audit brief tells the reviewer exactly what to review, what evidence they can access, and who can approve a change to scope. Start with a release identifier and a named owner. Agree on the report, fix review and final sign-off before you hand over any files.</p>
            <p className={css.byline}>By SealByte · <time dateTime="2026-12-22">22 December 2026</time></p>
          </header>
          <h2>What should you send before the engagement starts?</h2>
          <p>Use this example to prepare a short brief for an authorized review. Replace the example entries with your team’s decisions.</p>
          <div className={css.table} tabIndex={0} role="region" aria-label="Example security audit brief">
            <table>
              <caption>Example audit handoff for a release candidate</caption>
              <thead><tr><th scope="col">Item</th><th scope="col">Example entry</th><th scope="col">Confirmed by</th></tr></thead>
              <tbody>
                <tr><th scope="row">Release</th><td>Repository and exact release tag for the review.</td><td>Release owner</td></tr>
                <tr><th scope="row">Boundaries</th><td>Components in scope, third-party services excluded and authorized review environment.</td><td>Product owner and reviewer</td></tr>
                <tr><th scope="row">Evidence</th><td>Current architecture notes, relevant test results and a contact for missing context.</td><td>Engineering lead</td></tr>
                <tr><th scope="row">Delivery</th><td>Written report, a time window for checking fixes and an agreed sign-off process.</td><td>Engagement owner</td></tr>
              </tbody>
            </table>
          </div>
          <h2>How do you handle a release change during the review?</h2>
          <p>Keep the original release identifier in the brief. If the team ships another candidate, record which version each reviewer assessed and agree in writing which changes need another review. The final report should say which release it covers.</p>
          <h2>What makes the handoff complete?</h2>
          <p>Ask for a clear scope statement, a disposition for each item the team addressed and the remaining review limits. Share approved evidence through the channel agreed with the reviewer. Keep production credentials and personal data out of the initial quote request.</p>
          <p><Link href="/#process">See how SealByte runs an audit</Link>, <Link href="/#service-pricing">review professional service pricing</Link> or <Link href="/#contact">request a quote</Link>.</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
