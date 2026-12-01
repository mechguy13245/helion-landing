import type { Metadata } from "next";
import Link from "next/link";
import { business } from "../../business";
import { PolicyHeading } from "../policy-heading";

export const metadata: Metadata = {
  title: "Service Delivery Policy — Helion",
  description:
    "Digital fulfillment, project milestones, software handover, and training delivery by Helion Studio LLC.",
  alternates: { canonical: "/service-delivery" },
};

export default function DeliveryPage() {
  return (
    <>
      <PolicyHeading
        title="Service Delivery"
        summary="How software, consulting, and training move from an agreed scope to delivery."
      />
      <section>
        <h2>Digital services</h2>
        <p>
          {business.name} provides software development, custom enterprise
          systems, AI consulting, workflow integration, and team training. These
          services are delivered digitally or through agreed sessions. Physical
          shipping and physical product returns do not apply to these services.
        </p>
      </section>
      <section>
        <h2>Before work starts</h2>
        <p>
          The written proposal, statement of work, or accepted order identifies
          the service, deliverables, price and currency, payment schedule,
          delivery method, milestones, and responsibilities. Any deposit or
          payment needed to begin work is stated there.
        </p>
        <p>
          Contacting us through the website does not place an order or start a
          delivery period. Work begins according to the agreed schedule once the
          required approvals, payment conditions, access, and materials are in
          place.
        </p>
      </section>
      <section>
        <h2>Software and enterprise systems</h2>
        <p>
          Depending on the scope, delivery may include preview links, repository
          access, deployment to an agreed environment, configuration,
          documentation, or a handover session. The agreement identifies which
          deliverables are included and any license or ownership conditions.
        </p>
        <p>
          Review periods, acceptance criteria, revisions, and support after
          handover are agreed for each project. Preview and staging environments
          are provided for evaluation and should be used according to the
          project instructions.
        </p>
      </section>
      <section>
        <h2>AI consulting and integrations</h2>
        <p>
          Consulting may be delivered through remote meetings, workflow
          assessments, recommendations, implementation, and documentation,
          according to the agreed scope. Integrations depend on authorized
          access, available APIs, provider limitations, and the quality of the
          source data.
        </p>
        <p>
          Any use of customer data, AI tools, or production systems must follow
          the permissions and handling requirements agreed for the project.
        </p>
      </section>
      <section>
        <h2>Workshops and training</h2>
        <p>
          The booking confirmation or agreement sets out the session date, time
          zone, format, attendee arrangements, and included materials. Sessions
          may be remote or at a location agreed in advance. Any travel or venue
          costs must be addressed in the engagement.
        </p>
      </section>
      <section>
        <h2>Schedule changes and delays</h2>
        <p>
          Delivery dates depend on the agreed scope and dependencies, including
          feedback, approvals, access, and third-party systems. If these change
          or a delay becomes apparent, we will discuss the effect on the
          schedule and confirm revised arrangements with you.
        </p>
        <p>
          Additional features or scope changes require agreement on any revised
          fees and milestones.
        </p>
      </section>
      <section>
        <h2>Delivery concerns</h2>
        <p>
          If a link, repository invitation, deliverable, or session access is
          missing or does not work, email{" "}
          <a
            href={`mailto:${business.email}?subject=Service%20delivery%20support`}
          >
            {business.email}
          </a>{" "}
          with your project or invoice reference and a description of the issue.
          We will assess the concern and coordinate the appropriate next step
          under your engagement.
        </p>
        <p>
          Cancellation and refund requests follow our{" "}
          <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>.
        </p>
      </section>
    </>
  );
}
