"use client";

import {
  Boxes,
  ChartNoAxesCombined,
  Check,
  GraduationCap,
  Megaphone,
  ReceiptText,
  Sparkles,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

const workflows = [
  {
    id: "operations",
    name: "Operations",
    icon: Boxes,
    title: "Keep the moving parts moving.",
    description:
      "Connect orders, inventory, and ERP data. Surface exceptions before they become tomorrow’s problem.",
    input: "Orders + inventory",
    steps: [
      "Pull updates from your existing systems",
      "Flag stock exceptions for your team",
      "Prepare a daily operations brief",
    ],
    output: "An actionable daily brief",
    outcome: "Less manual reporting. More time to act.",
  },
  {
    id: "sales",
    name: "Sales",
    icon: ChartNoAxesCombined,
    title: "More conversations. Less admin.",
    description:
      "Give your sales team useful context and a head start on every proposal, with people reviewing the final output.",
    input: "Leads + CRM",
    steps: [
      "Enrich leads with relevant context",
      "Draft proposals for human review",
      "Keep CRM records up to date",
    ],
    output: "A proposal ready for review",
    outcome: "More time with customers.",
  },
  {
    id: "marketing",
    name: "Marketing",
    icon: Megaphone,
    title: "From a good brief to a better workflow.",
    description:
      "Connect planning, content drafts, and campaign reporting so your team can spend more time on the creative work.",
    input: "Briefs + campaign data",
    steps: [
      "Turn approved briefs into first drafts",
      "Route content to your review process",
      "Bring campaign results into one report",
    ],
    output: "A reviewed content pipeline",
    outcome: "A repeatable path from idea to campaign.",
  },
  {
    id: "accounting",
    name: "Accounting",
    icon: ReceiptText,
    title: "Get ahead of the month-end scramble.",
    description:
      "Match invoices, suggest categories, and flag uncertain records for your finance team to check.",
    input: "Invoices + expenses",
    steps: [
      "Match records against your ledger",
      "Suggest expense categories",
      "Route discrepancies to a reviewer",
    ],
    output: "A clear reconciliation queue",
    outcome: "Less sorting. Faster reviews.",
  },
];

export function Workflows() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % workflows.length;
        break;
      case "ArrowLeft":
        next = (index + workflows.length - 1) % workflows.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = workflows.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  return (
    <div className="workflow glass">
      <div
        className="workflow-tabs"
        role="tablist"
        aria-label="AI workflows by department"
      >
        {workflows.map(({ id, name, icon: Icon }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={selected === index}
            aria-controls={`panel-${id}`}
            tabIndex={selected === index ? 0 : -1}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </div>
      {workflows.map((workflow, index) => (
        <div
          key={workflow.id}
          hidden={selected !== index}
          role="tabpanel"
          className="workflow-panel"
          id={`panel-${workflow.id}`}
          aria-labelledby={`tab-${workflow.id}`}
          tabIndex={0}
        >
          <div className="workflow-copy">
            <span className="eyebrow mint">AI IN YOUR EVERYDAY</span>
            <h3>{workflow.title}</h3>
            <p>{workflow.description}</p>
            <ul>
              {workflow.steps.map((step) => (
                <li key={step}>
                  <Check size={15} />
                  {step}
                </li>
              ))}
            </ul>
            <p className="workflow-outcome">{workflow.outcome}</p>
          </div>
          <div
            className="node-graph"
            aria-label={`Example workflow from ${workflow.input} to ${workflow.output}`}
          >
            <div className="graph-input glass">
              <Boxes size={17} />
              {workflow.input}
            </div>
            <div className="graph-line" />
            <div className="ai-node">
              <Sparkles size={31} />
              <span>helion AI</span>
            </div>
            <div className="graph-line" />
            <div className="graph-output glass">
              <Check size={17} />
              {workflow.output}
            </div>
            <span className="graph-caption mono">
              CONNECTED TO THE WAY YOU WORK
            </span>
          </div>
        </div>
      ))}
      <div className="training">
        <GraduationCap size={25} />
        <div>
          <strong>Built for your team. Taught to your team.</strong>
          <p>
            Hands-on AI workshops for leaders and the people doing the work.
          </p>
        </div>
        <a href="#contact" className="text-link">
          Talk about training
        </a>
      </div>
    </div>
  );
}
