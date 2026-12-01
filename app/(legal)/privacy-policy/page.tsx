import type { Metadata } from "next";
import { business } from "../../business";
import { PolicyHeading } from "../policy-heading";

export const metadata: Metadata = {
  title: "Privacy Policy — Helion",
  description:
    "How Helion Studio LLC handles website, inquiry, and client contact information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PolicyHeading
        title="Privacy Policy"
        summary="The information this website uses, why we need it, and how to contact us about your privacy."
      />
      <section>
        <h2>Who this notice covers</h2>
        <p>
          {business.name}, trading as Helion, is responsible for the website and
          business-contact information described here. Our registered business
          address is {business.address.join(", ")}. Send privacy questions or
          requests to <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
        <p>
          This notice covers helion.agency, inquiries, and business
          communications. An individual Helion application may provide a
          separate privacy notice. Customer data processed during a project is
          also governed by the relevant engagement and any applicable
          data-processing agreement.
        </p>
      </section>
      <section>
        <h2>Information you provide</h2>
        <p>
          When you contact us, we receive the information you choose to send,
          such as your name, email address, company, project requirements, and
          correspondence. If you engage us, business records may include
          contracting and billing contacts, invoice information, and agreed
          project materials.
        </p>
        <p>
          The website’s contact links open your own email application. Sending
          an email sends its contents to our mailbox. Avoid including
          credentials, full payment card information, or sensitive personal data
          in an initial inquiry.
        </p>
      </section>
      <section>
        <h2>Technical information</h2>
        <p>
          Website infrastructure may process technical information needed to
          serve and secure the site, such as IP address, browser and device
          details, requested pages, timestamps, and error or security logs.
          Information available through hosting and email systems depends on the
          providers used to operate those services.
        </p>
      </section>
      <section>
        <h2>Cookies and browser storage</h2>
        <p>
          The current website application does not set analytics or advertising
          cookies, use tracking pixels, or save visitor profiles in local
          storage. Hosting or security infrastructure may use essential
          technical storage or process network information to deliver and
          protect the site.
        </p>
        <p>
          You can manage cookies and website storage in your browser. If we
          introduce optional analytics or marketing technologies, we will update
          this notice and provide any consent choices required by applicable
          law.
        </p>
      </section>
      <section>
        <h2>Why we use information</h2>
        <ul>
          <li>
            To answer inquiries, discuss requirements, and prepare proposals.
          </li>
          <li>To manage client relationships and deliver agreed services.</li>
          <li>
            To administer invoices, payments, records, and support requests.
          </li>
          <li>
            To maintain website security, investigate errors, and prevent
            misuse.
          </li>
          <li>
            To meet applicable legal, tax, accounting, and dispute-resolution
            obligations.
          </li>
        </ul>
        <p>
          Where applicable privacy law requires a legal basis, the basis depends
          on the activity and may include responding to a request before
          entering a contract, performing a contract, legitimate business
          interests, compliance with legal obligations, or consent where
          required.
        </p>
      </section>
      <section>
        <h2>Service providers and disclosures</h2>
        <p>
          Information may be handled by providers supporting website hosting,
          email, communications, invoicing, payments, or agreed project tools,
          as needed for the relevant purpose. Payment providers process payment
          information under their own notices and terms. Access to customer
          systems and data is agreed as part of a project.
        </p>
        <p>
          We may disclose information when required by law, to protect legal
          rights or security, or to professional advisers supporting the
          business. A business restructuring or transfer may involve relevant
          records, subject to applicable protections.
        </p>
      </section>
      <section>
        <h2>Client data and AI tools</h2>
        <p>
          An inquiry does not authorize us to upload your business data into an
          AI system or train a model on it. Any project involving AI tools,
          customer data, or model training must address the tools, purposes,
          permissions, and handling requirements in the agreed scope or
          data-processing terms.
        </p>
        <p>
          Before sharing data with us, confirm that you have the necessary
          authority and use the transfer method agreed for the project.
        </p>
      </section>
      <section>
        <h2>Retention and security</h2>
        <p>
          We retain information for as long as reasonably needed for the
          purposes described here, including responding to inquiries, delivering
          engagements, retaining required business records, and resolving
          disputes. The applicable period depends on the information and legal
          or contractual requirements.
        </p>
        <p>
          We use access controls and other safeguards appropriate to the
          information and systems involved. Security risks remain when
          information is transmitted or stored electronically. Contact us if you
          believe information has been exposed or mishandled.
        </p>
      </section>
      <section>
        <h2>International processing</h2>
        <p>
          We are a United States business. Hosting, email, project providers, or
          authorized collaborators may process information in other countries.
          Where applicable law requires safeguards for an international
          transfer, the relevant arrangements must address those requirements.
        </p>
      </section>
      <section>
        <h2>Your choices and requests</h2>
        <p>
          Depending on your location and applicable law, you may have rights to
          request access, correction, deletion, restriction, portability, or
          withdrawal of consent, or to object to certain processing. Email us
          with your request. We may need to verify your identity and clarify the
          information involved. Legal, contractual, or security requirements may
          affect what we can provide or delete.
        </p>
        <p>
          You can ask us to stop optional promotional communications. Where
          applicable law provides a right to complain to a privacy authority,
          you may use that process.
        </p>
      </section>
      <section>
        <h2>Children and changes to this notice</h2>
        <p>
          This website is directed to business users and is not intended for
          children under 13. If you believe a child has supplied personal
          information, contact us so we can assess the request and take
          appropriate action.
        </p>
        <p>
          We will update this page when these practices change. The date at the
          top identifies the latest revision.
        </p>
      </section>
    </>
  );
}
