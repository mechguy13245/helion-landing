import Link from "next/link";
import { business, policyLinks } from "../business";
import "./legal.css";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="legal-shell">
      <a href="#policy-content" className="legal-skip">
        Skip to content
      </a>
      <header className="legal-header">
        <Link href="/" className="legal-brand" aria-label="Helion home">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M7 5v22M25 5v22M7 20l18-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="16" cy="7" r="2.6" fill="#E04F16" />
          </svg>
          Helion
        </Link>
        <Link href="/" className="legal-home">
          Back to the studio
        </Link>
      </header>
      <div className="legal-grid">
        <aside className="legal-sidebar">
          <p>Information &amp; support</p>
          <nav aria-label="Policies and contact">
            {policyLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main id="policy-content" className="legal-content">
          {children}
        </main>
      </div>
      <footer className="legal-footer">
        <div>
          <strong>{business.name}</strong>
          <address>
            {business.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>
        <nav aria-label="Footer policies">
          {policyLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} {business.name}
        </p>
      </footer>
    </div>
  );
}
