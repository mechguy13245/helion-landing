"use client";

import {
  AudioLines,
  Check,
  CircleCheck,
  Code2,
  FileText,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { useState } from "react";

const filters = ["All concepts", "AI tools", "Consumer apps", "Web3 tooling"];

export function ProductPreviews() {
  const [filter, setFilter] = useState("All concepts");

  return (
    <>
      <div
        className="product-filters"
        role="group"
        aria-label="Filter product concepts"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {(filter === "All concepts" || filter === "AI tools") && (
          <article className="product-card glass orange">
            <div className="product-demo briefing-demo" aria-hidden="true">
              <div className="demo-app">
                <div className="app-toolbar">
                  <span>
                    <span className="app-logo orange">
                      <AudioLines size={16} />
                    </span>{" "}
                    Briefing
                  </span>
                  <span>
                    Workspace <Plus size={12} />
                  </span>
                </div>
                <div className="briefing-content">
                  <div className="demo-badge">
                    <Sparkles size={11} /> YOUR WEEK, IN FOCUS
                  </div>
                  <h4>
                    Less noise.
                    <br />
                    More clarity.
                  </h4>
                  <p>A little context goes a long way.</p>
                  <div className="audio-wave">
                    {Array.from({ length: 35 }, (_, i) => (
                      <i key={i} style={{ height: 8 + ((i * 17) % 38) }} />
                    ))}
                  </div>
                  <div className="brief-row">
                    <span>
                      <FileText size={14} /> This week’s team updates
                    </span>
                    <CircleCheck size={14} />
                  </div>
                  <div className="brief-row">
                    <span>
                      <FileText size={14} /> Notes &amp; decisions
                    </span>
                    <CircleCheck size={14} />
                  </div>
                </div>
              </div>
            </div>
            <div className="product-copy">
              <div className="product-heading">
                <span className="app-logo orange">
                  <AudioLines size={22} />
                </span>
                <div>
                  <h3>Briefing</h3>
                  <span className="mono">AI TOOL · CONCEPT</span>
                </div>
              </div>
              <p>
                Scattered updates. One clear brief. Find the decisions and
                context worth your attention.
              </p>
              <a className="text-link" href="#contact">
                Discuss this concept
              </a>
            </div>
          </article>
        )}
        {(filter === "All concepts" || filter === "Consumer apps") && (
          <article className="product-card glass violet">
            <div className="product-demo focus-demo" aria-hidden="true">
              <div className="focus-orbit orbit-one" />
              <div className="focus-orbit orbit-two" />
              <div className="phone">
                <div className="phone-island" />
                <div className="phone-top">
                  <span>9:41</span>
                  <span>•••</span>
                </div>
                <span className="focus-spark">✦</span>
                <p>Make room for</p>
                <h4>
                  your next
                  <br />
                  great idea.
                </h4>
                <div className="focus-timer">
                  25<span>:</span>00
                </div>
                <div className="phone-button">Start a focus session</div>
                <div className="phone-tabs">
                  <LayoutGrid size={16} />
                  <WandSparkles size={16} />
                  <CircleCheck size={16} />
                </div>
              </div>
            </div>
            <div className="product-copy">
              <div className="product-heading">
                <span className="app-logo violet">
                  <WandSparkles size={22} />
                </span>
                <div>
                  <h3>Space</h3>
                  <span className="mono">CONSUMER APP · CONCEPT</span>
                </div>
              </div>
              <p>
                A calmer place to focus, capture a thought, and make progress on
                the things you care about.
              </p>
              <a className="text-link" href="#contact">
                Discuss this concept
              </a>
            </div>
          </article>
        )}
        {(filter === "All concepts" || filter === "Web3 tooling") && (
          <article className="product-card glass violet web3-concept">
            <div className="terminal" aria-hidden="true">
              <div className="terminal-bar">
                <span />
                <span />
                <span />
              </div>
              <p>$ helion inspect</p>
              <div>
                <Check size={16} /> Permission boundaries checked
              </div>
              <div>
                <Check size={16} /> Transaction simulation complete
              </div>
              <div>
                <Check size={16} /> Ready for human review
              </div>
              <span className="cursor">_</span>
            </div>
            <div className="product-copy">
              <div className="product-heading">
                <span className="app-logo violet">
                  <Code2 size={22} />
                </span>
                <div>
                  <h3>Protocol workspace</h3>
                  <span className="mono">WEB3 TOOLING · CONCEPT</span>
                </div>
              </div>
              <p>
                A developer workspace for inspecting permissions and reviewing
                simulated transactions.
              </p>
              <a className="text-link" href="#contact">
                Discuss this concept
              </a>
            </div>
          </article>
        )}
      </div>
    </>
  );
}

export function EnterprisePreview() {
  return (
    <div
      className="enterprise-preview glass"
      aria-label="Illustrative enterprise dashboard"
    >
      <div className="dashboard-toolbar">
        <span>
          <span className="app-logo cyan">
            <LayoutGrid size={17} />
          </span>{" "}
          helion <b>/ operations</b>
        </span>
        <span className="demo-label">ILLUSTRATIVE UI</span>
      </div>
      <div className="dashboard-body">
        <aside aria-hidden="true">
          <LayoutGrid size={18} />
          <Search size={18} />
          <FileText size={18} />
          <CircleCheck size={18} />
        </aside>
        <div className="dashboard-main">
          <div className="dashboard-title">
            <div>
              <span className="mono">WORKSPACE OVERVIEW</span>
              <h4>Everything in sync.</h4>
            </div>
            <span className="review-badge">Team review</span>
          </div>
          <div className="dashboard-stats">
            <div>
              <span>Orders</span>
              <strong>
                128<small> this week</small>
              </strong>
              <div className="mini-bars">
                {[24, 37, 30, 48, 41, 64, 53, 75, 68, 84, 76, 95].map(
                  (h, i) => (
                    <i key={i} style={{ height: h + "%" }} />
                  ),
                )}
              </div>
            </div>
            <div>
              <span>Workflow health</span>
              <div className="health-ring">
                <CircleCheck size={27} />
              </div>
              <small>Exceptions surfaced</small>
            </div>
          </div>
          <div className="dashboard-table">
            <div>
              <span>WORKFLOW</span>
              <span>OWNER</span>
              <span>STATUS</span>
            </div>
            {[
              ["Inventory review", "Operations", "Ready"],
              ["Supplier onboarding", "Procurement", "In review"],
              ["Invoice matching", "Finance", "Ready"],
            ].map(([name, owner, status]) => (
              <div key={name}>
                <span>{name}</span>
                <span>{owner}</span>
                <span
                  className={
                    status === "Ready" ? "status-ready" : "status-review"
                  }
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
