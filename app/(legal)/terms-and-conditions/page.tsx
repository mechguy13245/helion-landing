import type { Metadata } from "next";
import Link from "next/link";
import { business } from "../../business";
import { PolicyHeading } from "../policy-heading";

export const metadata: Metadata = {
  title: "Terms & Conditions — Helion",
  description:
    "Terms for Helion Studio LLC’s website, software development, enterprise systems, AI consulting, and training services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PolicyHeading
        title="Terms & Conditions"
        summary="How we work together, use this website, and agree on software and consulting engagements."
      />
      <section>
        <h2>Who we are</h2>
        <p>
          Helion is the trading brand of {business.name}, a United States
          limited liability company. Our registered business address is{" "}
          {business.address.join(", ")}. You can contact us at{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
        <p>
          These terms apply to helion.agency and to engagements with Helion
          where incorporated into an order or agreement. By using the website,
          you agree to these website terms. Paid services require a written
          agreement or accepted order.
        </p>
      </section>
      <section>
        <h2>Our services</h2>
        <p>
          We provide software development, custom enterprise systems and ERPs,
          AI consulting, workflow integration, and team training. We also
          develop in-house consumer and AI applications. Individual applications
          may have their own terms, which apply to use of those applications.
        </p>
        <p>
          Product screens marked as concepts or previews illustrate possible
          interfaces. A preview does not establish that a product is available
          for purchase or that a particular outcome has been achieved.
        </p>
      </section>
      <section>
        <h2>Proposals, scope, and fees</h2>
        <p>
          Before paid work begins, the written proposal, statement of work, or
          accepted order sets out the contracting parties, deliverables, fees,
          currency, payment schedule, responsibilities, and delivery milestones.
          Work outside that scope requires agreement on the additional work,
          timing, and charges.
        </p>
        <p>
          Website inquiries are invitations to discuss a project. They do not
          create a paid engagement or reserve delivery dates. Any applicable
          taxes and third-party charges will be addressed in the written order
          or invoice.
        </p>
      </section>
      <section>
        <h2>Payments</h2>
        <p>
          Payment amounts and due dates are stated in the applicable agreement
          or invoice. Pay only through the payment instructions provided for
          your engagement. Any recurring charges require an agreement
          identifying their amount or calculation, billing frequency, and
          cancellation process.
        </p>
        <p>
          Contact us promptly if an invoice appears incorrect. Payment disputes,
          suspension, or termination of work are handled under the engagement
          terms and applicable law.
        </p>
      </section>
      <section>
        <h2>Your responsibilities</h2>
        <p>
          Provide accurate requirements, timely feedback, and the access or
          materials needed for the agreed work. You are responsible for having
          authority to share data and materials with us and for obtaining any
          required permissions.
        </p>
        <p>
          Do not send passwords, payment card details, sensitive personal
          records, or confidential production data in a general website inquiry.
          We can agree on a suitable transfer method when a project requires
          access.
        </p>
      </section>
      <section>
        <h2>Delivery and acceptance</h2>
        <p>
          Services are delivered digitally or through scheduled consulting and
          training sessions. Milestones, review periods, acceptance criteria,
          and support arrangements are agreed for each engagement. Client
          dependencies and approved scope changes may affect delivery dates.
        </p>
        <p>
          See our <Link href="/service-delivery">Service Delivery Policy</Link>{" "}
          for further information.
        </p>
      </section>
      <section>
        <h2>Cancellations and refunds</h2>
        <p>
          Cancellation, rescheduling, and refund requests should be sent to our
          support email. Project-specific terms in a written agreement apply,
          subject to any rights required by law. We review the work completed,
          amounts paid, and agreed costs when reconciling a cancelled
          engagement.
        </p>
        <p>
          See our{" "}
          <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>{" "}
          for the request process.
        </p>
      </section>
      <section>
        <h2>Intellectual property and confidentiality</h2>
        <p>
          Ownership, licenses, source-code handover, and any transfer of project
          deliverables are determined by the written engagement. Third-party
          software, open-source components, and pre-existing materials remain
          subject to their applicable licenses. Website content may be viewed
          for evaluating our services. Reuse beyond permissions granted by us,
          the relevant license, or applicable law requires authorization.
        </p>
        <p>
          Confidentiality obligations and handling of customer systems or data
          are specified in the engagement and any applicable confidentiality or
          data-processing agreement.
        </p>
      </section>
      <section>
        <h2>Responsible use and AI review</h2>
        <p>
          Do not use this website or our services for unlawful activity,
          infringement, unauthorized access, malware, harassment, or
          interference with systems. You remain responsible for authorized use
          within your business and for reviewing AI-generated outputs before
          relying on them, particularly for financial, legal, employment, or
          other consequential decisions.
        </p>
      </section>
      <section>
        <h2>Website information and service commitments</h2>
        <p>
          We aim to keep website information accurate and available. The website
          is provided on an as-available basis. Service warranties, support
          commitments, and liability provisions are set out in the applicable
          engagement. Website descriptions do not promise a particular business
          result, approval, uptime, or return on investment.
        </p>
        <p>
          Nothing in these terms excludes liability or rights that applicable
          law does not permit to be excluded.
        </p>
      </section>
      <section>
        <h2>Privacy and external services</h2>
        <p>
          Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we
          handle information associated with this website and inquiries.
          External websites and third-party services operate under their own
          terms and privacy notices.
        </p>
      </section>
      <section>
        <h2>Governing law and questions</h2>
        <p>
          These website terms are governed by Wyoming law and applicable United
          States federal law, subject to mandatory protections that apply to
          you. Any governing law or dispute process separately agreed for a
          client engagement applies to that engagement.
        </p>
        <p>
          We may update these terms and will show the updated date on this page.
          Changes to an existing engagement follow its agreed amendment process.
          For questions, email{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
      </section>
    </>
  );
}
