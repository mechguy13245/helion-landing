import { ArrowUpRight, AudioLines, Boxes, CircleCheck, FileText, LayoutGrid, ListChecks, Sparkles } from "lucide-react";

const tasks = [
  ["Supplier onboarding", "Reviewed"],
  ["Inventory exceptions", "In progress"],
  ["Monthly close", "Ready"],
];

export function ProductPreviews() {
  return (
    <div className="product-grid">
      <article className="product">
        <div className="product-preview preview-ai" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-title"><span className="window-dots"><i /><i /><i /></span><span>Briefing workspace</span></div>
            <div className="mock-content ai-mock">
              <span className="mock-icon"><Sparkles size={18} /></span>
              <strong>Weekly operations brief</strong>
              <p>A summary of the updates that need your attention.</p>
              <div className="mock-document"><FileText size={15} /> <span>Open the source notes</span><ArrowUpRight size={13} /></div>
              <div className="mock-lines"><i /><i /><i /></div>
            </div>
          </div>
        </div>
        <div className="product-info">
          <div><span className="eyebrow product-type"><AudioLines size={14} /> AI TOOL CONCEPT</span><h3>Briefing workspace</h3></div>
          <p>Turns scattered notes and updates into a brief teams can review against the original sources.</p>
        </div>
      </article>
      <article className="product">
        <div className="product-preview preview-ops" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-title"><span className="window-dots"><i /><i /><i /></span><span>Operations console</span></div>
            <div className="ops-mock">
              <div className="mock-rail"><Boxes size={18} /><LayoutGrid size={14} /><ListChecks size={15} /></div>
              <div className="mock-content">
                <div className="mock-overview"><strong>Work queue</strong><span>Operations</span></div>
                <div className="mock-table">
                  {tasks.map(([task, status]) => <div key={task}><CircleCheck size={13} /><span>{task}</span><span>{status}</span></div>)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="product-info">
          <div><span className="eyebrow product-type product-type-ops"><Boxes size={14} /> ENTERPRISE SYSTEM CONCEPT</span><h3>Operations console</h3></div>
          <p>One place to review exceptions, see who owns each task, and track work across departments.</p>
        </div>
      </article>
    </div>
  );
}
