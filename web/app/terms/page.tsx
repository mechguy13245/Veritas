import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { BRAND } from "@/lib/content";
import { COMPANY, co } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: `Terms of Service · ${BRAND}`,
  description: `The terms on which ${BRAND} provides security audits, penetration tests and readiness reviews.`,
};

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of Service"
      intro={
        <p>
          These terms apply to every service {BRAND} provides and to the use of this website. &ldquo;{BRAND}&rdquo;,
          &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {co("legalName")}, a {co("registration")}, of{" "}
          {co("address")}, which trades as {BRAND}. &ldquo;You&rdquo; means the person or organisation that requests or buys our services.
        </p>
      }
    >
      <h2>1. Agreement</h2>
      <p>
        Each engagement is agreed in a written quote, engagement letter or statement of work (a &ldquo;Statement of
        Work&rdquo;) that sets out scope, fee, timeline and deliverables. These terms form part of every Statement of
        Work. If the two conflict, the Statement of Work wins. By accepting a quote, paying an invoice or using this
        website, you accept these terms.
      </p>

      <h2>2. Our services</h2>
      <p>
        We provide smart contract and blockchain security audits, crypto business assurance, penetration testing and
        other cybersecurity reviews, AI system audits, compliance readiness reviews and financial or forensic reviews,
        as described on this website.
      </p>
      <ul>
        <li>
          Our services are professional advisory services. They are not statutory financial audits, and we do not
          issue SOC 2 reports or ISO certificates. Where a certified attestation is needed, we prepare you and refer
          you to a licensed firm or accredited certification body, which contracts with you directly.
        </li>
        <li>
          We do not provide legal, tax or investment advice, and we do not hold, exchange or manage funds or digital
          assets for anyone.
        </li>
        <li>
          Prices on this website are &ldquo;from&rdquo; prices in US dollars. Your fee is the fixed fee in your
          Statement of Work.
        </li>
      </ul>

      <h2>3. Scope</h2>
      <p>
        Every engagement has a defined scope, such as a repository at a stated commit hash, a list of systems, or an
        address range. We review only what is in scope. Changes to the code or systems after the scope is fixed, and
        any additional work, need a written change request and may change the fee and timeline.
      </p>

      <h2>4. Fees and payment</h2>
      <ul>
        <li>
          <strong>Currency.</strong> All fees are quoted and invoiced in US dollars. We accept payment in
          cryptocurrency only. We do not accept card payments, bank transfers or cash.
        </li>
        <li>
          <strong>Payment processor.</strong> Payments are processed by BitPay. Each invoice is a BitPay invoice
          that shows the cryptocurrencies you can pay with and the exact amount due. Your use of BitPay is also
          subject to BitPay&rsquo;s own terms and privacy notice.
        </li>
        <li>
          <strong>Exchange rate.</strong> The cryptocurrency amount is fixed by BitPay when you open the invoice and
          holds only for the invoice&rsquo;s payment window. If the window expires, a new invoice is issued at the
          current rate.
        </li>
        <li>
          <strong>Schedule.</strong> Unless your Statement of Work says otherwise, 50% of the fee is due when you sign
          and 50% when we deliver the draft report. Retainers are billed monthly in advance. Invoices are due within
          7 days. Work starts once the first payment is confirmed.
        </li>
        <li>
          <strong>Network fees and exact amounts.</strong> You pay any blockchain network (miner) fees for your
          payment. An invoice is paid only when the full amount is received. Underpayments and overpayments are
          handled through BitPay&rsquo;s process: we may ask you to pay the balance or refund the payment, less
          network fees.
        </li>
        <li>
          <strong>Taxes.</strong> Fees exclude VAT and other taxes, which are added where the law requires.
        </li>
        <li>
          <strong>Late payment.</strong> If a payment is late, we may pause work and delivery until it is received.
          Timelines move by the length of the delay.
        </li>
        <li>
          <strong>Final payments.</strong> Cryptocurrency payments cannot be reversed. Refunds are only made under
          our <Link href="/refunds">Refund &amp; Cancellation Policy</Link>.
        </li>
      </ul>

      <h2>5. Your responsibilities and authorisation to test</h2>
      <ul>
        <li>
          You confirm that you own, or have written permission from the owner to have us test, every system, codebase,
          contract, address and account in scope. We may ask for proof before we start.
        </li>
        <li>
          You give us timely access, documentation, test accounts and a contact who can answer questions. Delays in
          access move the timeline.
        </li>
        <li>
          You are responsible for backups and for telling hosting providers or third parties about testing when
          their terms require it. Penetration tests are run in agreed time windows and against agreed targets only.
        </li>
        <li>
          You will not use our services or reports to attack, exploit or gain unauthorised access to any system.
        </li>
      </ul>

      <h2>6. How we use AI</h2>
      <p>
        We use automated tools and AI models to scan, test and draft findings. Code and data are processed only
        through providers under zero data retention terms, or on self-hosted models where you ask for it. Every
        finding in a final report is reviewed and confirmed by a named senior auditor, and each report is
        peer-reviewed before sign-off.
      </p>

      <h2>7. Confidentiality</h2>
      <p>
        We keep your code, documents, credentials and findings confidential, use them only to deliver the services,
        and share them only with staff and subcontractors bound by the same duty. We will sign your NDA on request.
        Confidentiality does not cover information that is public through no fault of ours, or that the law requires
        us to disclose. We may describe the engagement publicly (for example, your name in a client list) only with
        your consent.
      </p>

      <h2>8. Reports, badges and intellectual property</h2>
      <ul>
        <li>
          When you have paid in full, you may use, share and publish the final report. If you publish it, you must
          publish it unchanged and in full, or say clearly that it is an extract.
        </li>
        <li>
          We keep all rights in our tools, methods, templates and know-how, and may reuse general knowledge gained
          from an engagement without disclosing your confidential information.
        </li>
        <li>
          With your consent, we record a cryptographic hash of the final report on a public blockchain and issue a
          verification badge. The hash reveals nothing about the report&rsquo;s contents. You may display the badge
          only for the exact scope and version audited, and must remove it if we withdraw it because the report was
          altered or misrepresented.
        </li>
      </ul>

      <h2>9. Vulnerabilities in third-party systems</h2>
      <p>
        If we find a vulnerability in third-party software or infrastructure that you use, we will tell you first and
        agree with you how and when to notify the vendor. Where users are at immediate risk, we may follow a
        coordinated disclosure process after giving you reasonable notice.
      </p>

      <h2>10. No guarantee</h2>
      <p>
        An audit or test lowers risk within its scope and time frame. It cannot find every vulnerability and is not a
        guarantee that a system is secure, compliant, bug-free or fit for any purpose. A report is not an endorsement
        of a project, token or investment. To the extent the law allows, we give no warranties other than to perform
        the services with reasonable skill and care.
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the extent the law allows, our total liability arising from an engagement is limited to the fees you paid
        for that engagement. We are not liable for indirect or consequential loss, loss of profits, loss of funds or
        digital assets, or losses caused by an exploit, hack or attack by a third party. Nothing in these terms limits
        liability that cannot be limited by law, such as liability for fraud.
      </p>

      <h2>12. Indemnity</h2>
      <p>
        You will compensate us for claims and costs arising from testing we did in good faith on systems you told us
        you were authorised to have tested, or from your misuse or misrepresentation of our reports.
      </p>

      <h2>13. Cancellation, termination and refunds</h2>
      <p>
        Either party may end an engagement by written notice if the other materially breaches these terms and does
        not fix the breach within 10 days. Cancellations and refunds are handled under our{" "}
        <Link href="/refunds">Refund &amp; Cancellation Policy</Link>. Sections 7 to 12 and 15 continue after an
        engagement ends.
      </p>

      <h2>14. Sanctions and acceptable clients</h2>
      <p>
        We do not provide services to persons or entities on sanctions lists maintained by the United Nations, the
        United Arab Emirates, the United States (OFAC), the European Union or the United Kingdom, or to anyone located
        in a comprehensively sanctioned country or region. We may refuse or stop any engagement that we reasonably
        believe would support illegal activity, and may carry out identity and business checks before accepting a
        client.
      </p>

      <h2>15. Governing law and disputes</h2>
      <p>
        These terms and every engagement are governed by {co("governingLaw")}. We will first try to settle any dispute
        by good-faith discussion. Disputes not settled within 30 days are subject to the exclusive jurisdiction of{" "}
        {co("disputeForum")}.
      </p>

      <h2>16. Use of this website</h2>
      <p>
        The content of this website is provided for general information. Do not attempt to probe, scan or attack this
        website or our systems without our written permission. We may update these terms; the date at the top shows
        the latest version, and the version in force when you signed your Statement of Work applies to that
        engagement.
      </p>

      <h2>17. Contact</h2>
      <p>
        {co("legalName")}, {co("address")}. Email <a href={`mailto:${COMPANY.email}`}>{co("email")}</a>
        {COMPANY.phone ? `, phone ${COMPANY.phone}` : ""}.
      </p>
    </LegalPage>
  );
}
