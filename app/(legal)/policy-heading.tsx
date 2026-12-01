import { business } from "../business";

export function PolicyHeading({
  title,
  summary,
}: {
  title: string;
  summary: string;
}) {
  return (
    <div className="policy-heading">
      <p className="legal-eyebrow">{business.name}</p>
      <h1>{title}</h1>
      <p className="policy-summary">{summary}</p>
      <p className="policy-date">Last updated {business.policyDate}</p>
    </div>
  );
}
