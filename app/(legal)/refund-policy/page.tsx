import type { Metadata } from "next";
import Link from "next/link";
import { business } from "../../business";
import { PolicyHeading } from "../policy-heading";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy — Helion",
  description:
    "How to request cancellation, rescheduling, or a refund for Helion Studio LLC services.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPage() {
  return (
    <>
      <PolicyHeading
        title="Cancellation & Refunds"
        summary="How to request a cancellation, resolve a billing concern, or discuss a refund."
      />
      <section>
        <h2>Scope</h2>
        <p>
          This policy covers software development, enterprise systems,
          consulting, and training purchased from {business.name}. Each
          engagement’s written agreement or accepted order sets out its specific
          cancellation and refund terms. Those terms apply together with
          mandatory rights under applicable law.
        </p>
        <p>
          Individual software applications or third-party purchases may have
          separate purchase terms, which should be reviewed before payment.
        </p>
      </section>
      <section>
        <h2>How to request a cancellation or refund</h2>
        <p>
          Email{" "}
          <a
            href={`mailto:${business.email}?subject=Cancellation%20or%20refund%20request`}
          >
            {business.email}
          </a>{" "}
          with your company or customer name, invoice or project reference, the
          service involved, the amount in question, and the reason for your
          request. Please include the email address used for the engagement.
        </p>
        <p>
          Do not include full card numbers, passwords, or bank credentials. We
          will review the request against the engagement, payment records, and
          work delivered, then confirm the outcome and next steps in writing.
        </p>
      </section>
      <section>
        <h2>Custom development and consulting</h2>
        <p>
          If you request cancellation, we reconcile amounts paid against work
          completed and any agreed, nonrecoverable project costs. The agreement
          determines any notice period, reserved-capacity fees, or other
          cancellation charges. Work already delivered or performed is
          considered when determining any refund.
        </p>
        <p>
          Where prepaid amounts remain after that reconciliation and are
          refundable under the agreement or applicable law, we confirm the
          amount to be returned. If a deliverable does not meet agreed
          acceptance criteria, contact us with the relevant details so we can
          assess the issue and the remedy available under the engagement.
        </p>
      </section>
      <section>
        <h2>Training and scheduled sessions</h2>
        <p>
          Send cancellation or rescheduling requests before the scheduled
          session. Availability, notice requirements, and any charges are
          governed by the booking or written agreement. We will confirm any
          revised booking in writing.
        </p>
        <p>
          If Helion cancels a session, we will discuss a replacement date or a
          refund for the undelivered session, consistent with the agreement and
          applicable law.
        </p>
      </section>
      <section>
        <h2>Recurring services</h2>
        <p>
          Recurring services, if agreed, must identify the billing cycle and
          cancellation process in the applicable order. Cancelling future
          service does not automatically reverse charges for work already
          provided. Refunds for unused prepaid service are assessed under the
          agreement and applicable law.
        </p>
      </section>
      <section>
        <h2>Duplicate or incorrect payments</h2>
        <p>
          Tell us promptly if you believe you were charged twice or paid an
          incorrect invoice amount. We will check the records and address any
          confirmed billing error, including arranging a refund or agreed credit
          where appropriate.
        </p>
      </section>
      <section>
        <h2>Approved refunds</h2>
        <p>
          We confirm the approved amount and expected processing time in
          writing. Refunds are generally returned through the original payment
          method where supported, unless another method is agreed and permitted.
          The time for funds to appear depends on the payment provider and
          receiving bank.
        </p>
        <p>
          Payment-provider charges, third-party costs, and currency-conversion
          differences are addressed according to the agreement, provider rules,
          and applicable law. We do not require you to waive rights that cannot
          lawfully be waived.
        </p>
      </section>
      <section>
        <h2>Delivery and support</h2>
        <p>
          For how services are provided, see our{" "}
          <Link href="/service-delivery">Service Delivery Policy</Link>. Further
          engagement information appears in our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
          Contact us at the email above if you need help with an order or
          invoice.
        </p>
      </section>
    </>
  );
}
