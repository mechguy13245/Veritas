import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { BRAND } from "@/lib/content";
import { COMPANY, co } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: `Privacy Policy · ${BRAND}`,
  description: `How ${BRAND} collects, uses and protects personal data.`,
};

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data {co("legalName")} (&ldquo;{BRAND}&rdquo;, &ldquo;we&rdquo;)
          collects, why, who we share it with and what rights you have. We are the controller of the personal data
          described here. We are a United States business. Where they apply to you, we also follow the EU and UK
          General Data Protection Regulation and the UAE Personal Data Protection Law.
        </p>
      }
    >
      <h2>1. Data we collect</h2>
      <ul>
        <li>
          <strong>Enquiries.</strong> When you use the contact form or email us: your name, work email, company,
          the service you are interested in, and anything you tell us about your scope, such as a repository link.
        </li>
        <li>
          <strong>Engagements.</strong> Names, job titles and contact details of your team, and any personal data
          contained in the code, documents, systems, logs or credentials you give us access to.
        </li>
        <li>
          <strong>Payments.</strong> Payments are processed by BitPay. From BitPay we receive the invoice details,
          the amount and cryptocurrency paid, the transaction ID and wallet addresses, and, for refunds, the refund
          address and email you provide. BitPay may collect further information, including identity verification for
          larger payments, under its own privacy notice at bitpay.com/about/privacy. We never receive card or bank
          details.
        </li>
        <li>
          <strong>Website.</strong> Our hosting provider records standard server logs (IP address, browser type,
          pages requested and time) to run and secure the site. We use PostHog to count visits and submitted
          inquiries. A first-party cookie stores a random browser ID. You can{" "}
          <a href="?analytics=off">disable analytics on this site</a> and{" "}
          <a href="https://sealbyte-app.vercel.app/?analytics=off">disable analytics in the SealByte app</a>.
        </li>
      </ul>

      <h2>2. Why we use it</h2>
      <ul>
        <li>To reply to enquiries and prepare quotes, because you asked us to (steps before a contract).</li>
        <li>To deliver the services and manage the engagement (performance of a contract).</li>
        <li>To invoice, receive payments and process refunds (contract, and legal obligations).</li>
        <li>
          To keep accounting and tax records, carry out sanctions and anti-money-laundering checks, and respond to
          lawful requests from authorities (legal obligations).
        </li>
        <li>To secure our website and systems and prevent fraud (legitimate interests).</li>
        <li>To send you service-related updates. We send marketing email only if you agree, and you can opt out at any time.</li>
      </ul>

      <h2>3. Who we share it with</h2>
      <p>We do not sell personal data. We share it only with:</p>
      <ul>
        <li>BitPay, to process payments and refunds;</li>
        <li>our hosting, email and file storage providers, which process data on our instructions;</li>
        <li>
          AI model providers, to analyse engagement material, only under zero data retention terms that forbid them
          from storing it or training on it, or on self-hosted models where you ask for it;
        </li>
        <li>subcontracted auditors bound by confidentiality, where your Statement of Work allows it;</li>
        <li>partner audit or certification firms, only if you ask us to refer you;</li>
        <li>professional advisers, and authorities or courts where the law requires it.</li>
      </ul>

      <h2>4. International transfers</h2>
      <p>
        Our providers may process data outside the country where you are, including in the United States and the
        European Union. Where the law requires it, we use contractual safeguards such as standard contractual clauses
        for these transfers.
      </p>

      <h2>5. How long we keep it</h2>
      <ul>
        <li>Enquiries that do not become engagements: up to 24 months.</li>
        <li>
          Code, system access and other engagement material: deleted within 90 days after the final report or fix
          review, unless you ask us to keep it longer. Credentials are revoked or deleted at the end of testing.
        </li>
        <li>Reports, contracts, invoices and payment records: as long as commercial and tax laws require, normally five years after the engagement ends.</li>
        <li>Server logs: up to 30 days.</li>
      </ul>

      <h2>6. Blockchain records</h2>
      <p>
        Cryptocurrency payments are recorded on public blockchains, and those records cannot be changed or deleted
        by us or by BitPay. The report hashes we anchor on-chain contain no personal data.
      </p>

      <h2>7. Security</h2>
      <p>
        We protect data with access controls, encryption in transit and at rest, multi-factor authentication and
        least-privilege access for staff. Client material is kept in isolated, per-engagement storage.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Depending on where you live, you can ask to access, correct, delete or export your personal data, to restrict
        or object to how we use it, and to withdraw consent at any time. Email{" "}
        <a href={`mailto:${COMPANY.email}`}>{co("email")}</a>. We reply within 30 days and may need to verify your
        identity. You can also complain to your data protection authority, such as the supervisory authority in
        your EU or UK country or the UAE Data Office.
      </p>

      <h2>9. Children</h2>
      <p>Our services are for businesses. We do not knowingly collect data from anyone under 18.</p>

      <h2>10. Changes and contact</h2>
      <p>
        We will post any change to this policy on this page with a new date. Questions go to {co("legalName")},{" "}
        {co("address")}, <a href={`mailto:${COMPANY.email}`}>{co("email")}</a>.
      </p>
    </LegalPage>
  );
}
