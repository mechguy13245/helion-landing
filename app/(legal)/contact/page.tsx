import type { Metadata } from "next";
import Link from "next/link";
import { business } from "../../business";

export const metadata: Metadata = {
  title: "Contact Helion Studio LLC",
  description: "Business details and support contact for Helion Studio LLC.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div className="policy-heading">
        <p className="legal-eyebrow">Helion Studio LLC</p>
        <h1>Let’s talk.</h1>
        <p className="policy-summary">
          A new product, a workflow to improve, or a question about an existing
          engagement. Reach us by email.
        </p>
      </div>
      <section>
        <h2>Business information</h2>
        <dl className="business-details">
          <div>
            <dt>Legal business name</dt>
            <dd>{business.name}</dd>
          </div>
          <div>
            <dt>Brand</dt>
            <dd>{business.brand}</dd>
          </div>
          <div>
            <dt>Registered business address</dt>
            <dd>
              <address>
                {business.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              <Link href="/">helion.agency</Link>
            </dd>
          </div>
        </dl>
      </section>
      <section>
        <h2>Inquiries and support</h2>
        <p>
          For project inquiries, billing questions, delivery support,
          cancellation or refund requests, and privacy matters, email{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
        <p>
          For an existing engagement, include your company name and project or
          invoice reference. For a new project, a short description of what you
          want to build or improve will help us understand the request.
        </p>
        <a className="legal-email-button" href={`mailto:${business.email}`}>
          Email Helion
        </a>
      </section>
      <section>
        <h2>What we provide</h2>
        <p>
          We build in-house consumer and AI applications, engineer custom
          enterprise software and ERPs, and deliver AI consulting, workflow
          integration, and team training.
        </p>
        <p>
          Project scope, fees, delivery arrangements, and support terms are
          agreed in writing. Visit our{" "}
          <Link href="/#services">services overview</Link> to explore the
          studio.
        </p>
      </section>
      <section>
        <h2>Policies</h2>
        <p>
          Review our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>,{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>,{" "}
          <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>,
          and <Link href="/service-delivery">Service Delivery Policy</Link> for
          more information.
        </p>
      </section>
    </>
  );
}
