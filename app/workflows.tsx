"use client";

import { ArrowDown, Boxes, ChartNoAxesCombined, Megaphone, ReceiptText } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

const workflows = [
  { id: "operations", name: "Operations", icon: Boxes, title: "See what needs attention.", description: "Bring inventory, orders, and ERP data into one reporting workflow. Give teams a daily view of exceptions they can act on.", input: "Orders and inventory", output: "Daily exception report" },
  { id: "sales", name: "Sales", icon: ChartNoAxesCombined, title: "Give sellers time back.", description: "Enrich leads, draft tailored proposals, and keep the CRM current. Let sales teams review suggestions before they go out.", input: "Lead and CRM records", output: "Reviewed proposal drafts" },
  { id: "marketing", name: "Marketing", icon: Megaphone, title: "Make campaigns easier to run.", description: "Turn briefs into content drafts, connect campaign analytics, and give teams a repeatable workflow for audience updates.", input: "Briefs and campaign data", output: "Content and performance review" },
  { id: "accounting", name: "Accounting", icon: ReceiptText, title: "Catch discrepancies sooner.", description: "Match invoices, suggest expense categories, and prepare financial summaries. Route uncertain matches to a person for review.", input: "Invoices and expense records", output: "Reconciliation queue" },
];

export function Workflows() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = workflows.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight": nextIndex = index === last ? 0 : index + 1; break;
      case "ArrowLeft": nextIndex = index === 0 ? last : index - 1; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = last; break;
      default: return;
    }

    event.preventDefault();
    setSelected(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div className="workflow">
      <div className="workflow-tabs" role="tablist" aria-label="AI workflows by department">
        {workflows.map(({ id, name, icon: Icon }, index) => (
          <button
            type="button"
            role="tab"
            key={id}
            id={`tab-${id}`}
            aria-selected={selected === index}
            aria-controls={`panel-${id}`}
            tabIndex={selected === index ? 0 : -1}
            ref={(element) => { tabs.current[index] = element; }}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            <Icon size={16} aria-hidden="true" />{name}
          </button>
        ))}
      </div>
      {workflows.map((workflow, index) => (
        <div key={workflow.id} className="workflow-panel" role="tabpanel" id={`panel-${workflow.id}`} aria-labelledby={`tab-${workflow.id}`} tabIndex={0} hidden={selected !== index}>
          <h3>{workflow.title}</h3>
          <p>{workflow.description}</p>
          <div className="workflow-diagram">
            <div><span>INPUT</span><strong>{workflow.input}</strong></div>
            <ArrowDown size={16} aria-hidden="true" />
            <div><span>OUTPUT</span><strong>{workflow.output}</strong></div>
          </div>
        </div>
      ))}
    </div>
  );
}
