import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { BRAND } from "@/lib/content";
import { COMPANY, co } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/refunds" },
  title: `Refund & Cancellation Policy · ${BRAND}`,
  description: `When ${BRAND} refunds fees, and how cryptocurrency refunds are paid through BitPay.`,
};

export default function Refunds() {
  return (
    <LegalPage
      path="/refunds"
      title="Refund & Cancellation Policy"
      intro={
        <p>
          We sell professional services, not goods, so refunds depend on how much work has been done. This policy is
          part of our <Link href="/terms">Terms of Service</Link>. If your Statement of Work sets different terms,
          those apply.
        </p>
      }
    >
      <h2>1. Free AI scan</h2>
      <p>The free 48-hour AI scan costs nothing, so there is nothing to refund.</p>

      <h2>2. Cancelling an engagement</h2>
      <div className="table-wrap legal-table">
        <table className="prices">
          <thead>
            <tr>
              <th scope="col">When you cancel</th>
              <th scope="col">What you get back</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Before the agreed start date</th>
              <td>100% of what you paid</td>
            </tr>
            <tr>
              <th scope="row">After work has started, before the draft report</th>
              <td>What you paid, minus the value of work done to date (auditor days at the rates in your Statement of Work)</td>
            </tr>
            <tr>
              <th scope="row">After the draft report is delivered</th>
              <td>No refund; the full fee is due</td>
            </tr>
            <tr>
              <th scope="row">Monthly retainer</th>
              <td>Cancel with 30 days&rsquo; notice; the current month is not refunded</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Rush fees are not refundable once work has started. If you postpone an engagement more than once, or less
        than 5 business days before the start date, we may treat it as a cancellation after work has started.
      </p>

      <h2>3. If we cancel or fall short</h2>
      <ul>
        <li>If we cancel an engagement for any reason other than your breach, we refund everything you paid for work not delivered.</li>
        <li>
          If a report does not cover the agreed scope, tell us within 30 days of delivery. We will complete the
          missing work at no cost, or refund the fee for the part not delivered.
        </li>
        <li>
          A refund is not available because a vulnerability was found later, because an exploit happened, or because
          code changed after the scope was fixed. No audit can guarantee security.
        </li>
      </ul>

      <h2>4. How refunds are paid</h2>
      <ul>
        <li>
          Refunds are paid in cryptocurrency through BitPay, our payment processor. We cannot refund by card or bank
          transfer.
        </li>
        <li>
          The refund is calculated in US dollars, the currency of the invoice, and paid in the cryptocurrency you paid
          with, at the exchange rate on the day the refund is sent.
        </li>
        <li>
          BitPay emails you a link to enter your refund address. Blockchain network (miner) fees for sending the
          refund are deducted from the amount.
        </li>
        <li>
          We send approved refunds within 10 business days. We are not responsible for funds sent to an address you
          gave us in error.
        </li>
      </ul>

      <h2>5. Overpayments and underpayments</h2>
      <p>
        If you pay more than the invoice amount, we refund the difference through BitPay, less network fees. If you
        pay less, we will ask you to pay the balance or we will refund what you paid, less network fees. Payments sent
        after an invoice has expired are handled the same way.
      </p>

      <h2>6. No chargebacks</h2>
      <p>
        Cryptocurrency payments are final and cannot be reversed by a bank or card issuer. Please contact us first
        about any problem with an invoice or a service.
      </p>

      <h2>7. How to ask for a refund</h2>
      <p>
        Email <a href={`mailto:${COMPANY.email}`}>{co("email")}</a> with your invoice number and the reason. We
        reply within 2 business days.
      </p>
    </LegalPage>
  );
}
