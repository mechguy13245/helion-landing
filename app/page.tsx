import HelionTemplate from "../components/helion-template";
import { contactEmail } from "./site";
import { policyLinks } from "./business";

export default function Home() {
  return (
    <HelionTemplate
      brand="Helion"
      theme="light"
      themeToggle={false}
      photo="/studio.jpg"
      heroPhoto="/template-canopy.avif"
      links={[
        { label: "Studio", href: "#about" },
        { label: "What we do", href: "#services" },
        { label: "Products", href: "#work" },
        { label: "Our process", href: "#process" },
        { label: "Questions", href: "#faq" },
      ]}
      hero={{
        lead: "Products with soul.",
        words: ["AI", "Apps", "Systems"],
        tail: "built to work.",
        trusted:
          "We build in-house products, engineer custom enterprise software, and help businesses put AI to work.",
        cue: "Explore the studio",
      }}
      logos={[]}
      manifesto={{
        kicker: "Software studio & AI agency",
        text: "We build apps people love—and AI that runs your business. [leaf] From our roots in Web3 tooling to consumer products and enterprise platforms, we bring the same care to the code, the interface, and the people who use it.",
      }}
      stats={null}
      services={{
        kicker: "What we do",
        title: "One studio. Products, platforms, and practical AI.",
        text: "We build our own products and bring that same engineering craft to your business.",
        items: [
          {
            title: "In-house products",
            art: "product",
            time: "Build & run",
            text: "Consumer applications and AI tools we design, ship, and run ourselves. Our advice starts with the work of building real software.",
            tags: [
              "Consumer apps",
              "AI tools",
              "Product engineering",
              "Iteration",
            ],
          },
          {
            title: "Enterprise software",
            art: "system",
            time: "Built around you",
            text: "Your business has its own logic. We engineer custom ERPs and internal platforms around your teams, data, and day-to-day operations.",
            tags: [
              "Custom ERPs",
              "Internal platforms",
              "Integrations",
              "Reporting",
            ],
          },
          {
            title: "AI consulting",
            art: "code",
            time: "Practical adoption",
            text: "Find where AI can make a difference, connect it to the tools you already use, and keep people in control of the decisions that matter.",
            tags: [
              "Workflow audits",
              "Automation",
              "Tool integration",
              "Human review",
            ],
          },
          {
            title: "Team training",
            art: "brand",
            time: "Hands-on workshops",
            text: "Help leaders and teams use AI in work they already understand. We train across operations, sales, marketing, and accounting.",
            tags: [
              "Executive workshops",
              "Team enablement",
              "Real workflows",
              "AI adoption",
            ],
          },
          {
            title: "Core engineering",
            art: "site",
            time: "Web3 roots",
            text: "We started in Web3 tooling, where permissions, precision, and reliability matter from day one. That discipline still shapes everything we ship.",
            tags: [
              "Security",
              "Permissions",
              "Reliability",
              "Maintainable systems",
            ],
          },
        ],
      }}
      work={{
        kicker: "Product directions · illustrative concepts",
        title: "Useful by design. Made to be used.",
        next: "Your next idea, built.",
        items: [
          {
            client: "AI workspace",
            mark: "scribe",
            kind: "Interface concept",
            title: "Scattered updates. One clear brief.",
            metric: "AI tools",
            metricLabel:
              "A workspace for reviewing summaries against source notes.",
            year: "Preview",
            mock: "doc",
            tint: ["#dedfcf", "#a6b5a0"],
          },
          {
            client: "Sales workflows",
            mark: "slash",
            kind: "Interface concept",
            title: "More conversations. Less admin.",
            metric: "Sales",
            metricLabel:
              "Proposal drafts and CRM workflows, with your team in control.",
            year: "Preview",
            mock: "chat",
            tint: ["#e9e2cf", "#c9a865"],
          },
          {
            client: "Operations platform",
            mark: "knot",
            kind: "Interface concept",
            title: "Keep the moving parts moving.",
            metric: "Enterprise",
            metricLabel:
              "Orders, inventory, and exceptions in one operational view.",
            year: "Preview",
            mock: "dashboard",
            tint: ["#d4e0ee", "#7d9cc4"],
          },
          {
            client: "Focus app",
            mark: "venn",
            kind: "Interface concept",
            title: "Make room for your next good idea.",
            metric: "Consumer",
            metricLabel: "A simple space to plan, focus, and make progress.",
            year: "Preview",
            mock: "mobile",
            tint: ["#e6d9e4", "#b48aa8"],
          },
        ],
      }}
      process={{
        kicker: "How we work",
        title: "From a useful idea to everyday impact.",
        steps: [
          {
            name: "Discover",
            when: "Start with the work",
            title: "Find the right problem.",
            text: "We look at your users, processes, and existing systems. Together, we define what needs to change and what a useful result looks like.",
          },
          {
            name: "Shape",
            when: "Make it concrete",
            title: "Design the way forward.",
            text: "Turn the problem into a clear scope, product flows, and a technical approach your team can review.",
          },
          {
            name: "Build",
            when: "Bring it to life",
            title: "Ship, test, refine.",
            text: "Build the product or workflow, connect the tools, and work through real scenarios with the people who will use it.",
          },
          {
            name: "Adopt",
            when: "Make it everyday",
            title: "Launch with your team.",
            text: "Bring people along with practical training and clear documentation. Keep improving the software as the business grows.",
          },
        ],
      }}
      quotes={null}
      pricing={null}
      faq={{
        kicker: "Good questions",
        title: "Let’s make things clear.",
        text: "Have a product in mind or a workflow that needs attention? Tell us about it.",
        items: [
          {
            q: "What does Helion do?",
            a: "We are a software studio and AI consulting agency. We build in-house consumer and AI products, custom enterprise software, and practical AI workflows for established businesses.",
          },
          {
            q: "Can you work with our existing software?",
            a: "Yes. We start by understanding the tools, data, and permissions you already use, then identify the integrations or custom software your workflow needs.",
          },
          {
            q: "Where can AI help our business?",
            a: "Operations reporting, sales proposals, marketing content pipelines, and invoice reconciliation are common starting points. We assess a specific workflow and decide how AI should fit into it.",
          },
          {
            q: "Do you train our team?",
            a: "Yes. We run hands-on workshops for leaders and teams, using familiar workflows and practical guidance on tool choice, review, and everyday adoption.",
          },
          {
            q: "What is your engineering background?",
            a: "Helion began in Web3 tooling. The attention to permissions, reliability, and precise systems design from that work carries into our enterprise platforms and AI products.",
          },
          {
            q: "How do we start?",
            a: "Email us with what you are building or the process you want to improve. We can use that context to discuss scope, priorities, and an approach.",
          },
        ],
      }}
      cta={{
        title: "Ready to build something iconic?",
        text: "A new product. A better system. Your first step with AI. Tell us what’s on your mind.",
        button: "Start a conversation",
      }}
      footer={{
        columns: [
          {
            title: "Studio",
            links: [
              { label: "About Helion", href: "#about" },
              { label: "Our process", href: "#process" },
              { label: "Questions", href: "#faq" },
            ],
          },
          {
            title: "Policies & support",
            links: policyLinks,
          },
          {
            title: "Capabilities",
            links: [
              { label: "Products & AI tools", href: "#work" },
              { label: "Enterprise software", href: "#services" },
              { label: "AI consulting & training", href: "#training" },
            ],
          },
        ],
        note: "Clarity engineered.",
      }}
      email={contactEmail}
    />
  );
}
