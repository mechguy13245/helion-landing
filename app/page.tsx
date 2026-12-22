import HelionTemplate, {
  type OverstoryStudioLandingProps,
} from "../components/helion-template";
import { contactEmail } from "./site";
import { policyLinks } from "./business";

const showProjectExamples = true;

const productLinks = [
  {
    name: "SealByte",
    url: "https://www.sealbyte.org/",
    description:
      "Senior auditors review smart contracts and AI systems, verify findings and sign the audit report.",
    example: "How the audit works",
    section: "process",
    guide: "guides/security-audit-scope-checklist",
    guideLabel: "Prepare an audit scope brief",
  },
  {
    name: "VidLash",
    url: "https://www.vidlash.si/",
    description:
      "Turn a question into a short AI explainer video with narration, illustrations and captions.",
    example: "Watch example videos",
    section: "examples",
    guide: "guides/make-an-educational-short",
    guideLabel: "Make an educational short",
  },
  {
    name: "Gateleaf",
    url: "https://gateleaf-landing.vercel.app/",
    description:
      "Plan a Japan trip, check booking dates and draft a visa itinerary (Schedule of Stay) for VFS New Delhi.",
    example: "View a sample itinerary",
    section: "itinerary",
    guide: "guides/japan-visa-itinerary-example",
    guideLabel: "Read a Japan visa itinerary example",
  },
  {
    name: "Siftwake",
    url: "https://siftwake.vercel.app/",
    description:
      "Compare competitor app reviews with your own customer feedback to decide what to test next.",
    example: "Explore a research brief",
    section: "brief",
    guide: "guides/feature-request-prioritization",
    guideLabel: "Prioritize feature requests",
  },
];

function ProductDirectory() {
  return (
    <nav className="helion-products" aria-labelledby="footer-products">
      <h2 id="footer-products">Products by Helion</h2>
      <ul>
        {productLinks.map(({ name, url, description, example, section, guide, guideLabel }) => (
          <li key={name}>
            <h3>
              <a href={url}>{name} <span aria-hidden="true">↗</span></a>
            </h3>
            <p>{description}</p>
            <a href={url + "#" + section}>{example}</a>
            <a href={url + guide}>{guideLabel}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const projectExamples: NonNullable<OverstoryStudioLandingProps["work"]> = {
  kicker: "Our products",
  title: "Products we build and run.",
  next: "Have a project in mind?",
  items: [
    {
      client: "SealByte",
      mark: "scribe",
      kind: "Smart contract audits",
      title: "Audits at AI speed, signed by people.",
      metric: "Web3 security",
      metricLabel:
        "Smart contract and AI system audits with a free 48-hour first scan.",
      year: "sealbyte.org",
      href: "https://sealbyte.org",
      mock: "doc",
      shot: "/product-sealbyte.jpg",
      tint: ["#f1f1ee", "#a9aeb0"],
    },
    {
      client: "VidLash",
      mark: "slash",
      kind: "AI explainer shorts",
      title: "Teach anything. Get watched.",
      metric: "Consumer app",
      metricLabel:
        "Type a topic, pick a character, and get a voiced, captioned 60-second Short.",
      year: "vidlash.si",
      href: "/vidlash",
      mock: "mobile",
      shot: "/product-vidlash.jpg",
      tint: ["#f6dcd2", "#d0545c"],
    },
    {
      client: "Gateleaf",
      mark: "leaf",
      kind: "Japan travel planning",
      title: "Plan your trip and prepare your visa paperwork.",
      metric: "Travel planning & documents",
      metricLabel:
        "Build an itinerary, check your booking dates, and prepare a draft Schedule of Stay.",
      year: "gateleaf-landing.vercel.app",
      href: "/gateleaf",
      shot: "/product-gateleaf.webp",
      tint: ["#e3ebd9", "#88a38b"],
    },
    {
      client: "Siftwake",
      mark: "watch",
      kind: "Competitive research",
      title: "Know what to build next.",
      metric: "App review analysis",
      metricLabel:
        "Turn competitor app reviews into evidence-backed briefs for product decisions.",
      year: "siftwake.vercel.app",
      href: "/siftwake",
      shot: "/product-siftwake.png",
      tint: ["#eeebff", "#a79df6"],
    },
  ],
};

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
        ...(showProjectExamples ? [{ label: "Products", href: "#work" }] : []),
        { label: "Our process", href: "#process" },
        { label: "Questions", href: "#faq" },
      ]}
      hero={{
        lead: "Software, built well.",
        words: ["For your business."],
        tail: "",
        trusted:
          "We build web applications, custom business software, and integrations that help teams do their work.",
        cue: "Explore the studio",
      }}
      logos={[]}
      manifesto={{
        kicker: "Software development studio",
        text: "We build our own products and custom software for other businesses. [leaf] Our work spans applications, enterprise systems, and the integrations between them. We stay involved from the first requirements through development and handover.",
      }}
      stats={null}
      services={{
        kicker: "What we do",
        title: "Software for the way you work.",
        text: "From a new application to an internal system, we help you define, build, and maintain the software you need.",
        items: [
          {
            title: "In-house products",

            time: "Build & run",
            text: "Applications we design, build, and maintain ourselves. We bring that experience to product development for our clients.",
            tags: [
              "Consumer apps",
              "Web applications",
              "Product engineering",
              "Iteration",
            ],
          },
          {
            title: "Enterprise software",

            time: "Built around you",
            text: "Custom ERPs and internal tools that bring orders, inventory, reporting, and approvals into one place.",
            tags: [
              "Custom ERPs",
              "Internal platforms",
              "Integrations",
              "Reporting",
            ],
          },
          {
            title: "Integrations & automation",

            time: "Connected systems",
            text: "Connect existing software and automate repeatable tasks, from moving data between systems to generating reports.",
            tags: [
              "Process review",
              "Automation",
              "Tool integration",
              "Approvals",
            ],
          },
          {
            title: "Team training",

            time: "Hands-on workshops",
            text: "Practical training on the software and processes your team uses, with documentation they can refer to after the session.",
            tags: [
              "Executive workshops",
              "Team workshops",
              "Real workflows",
              "Documentation",
            ],
          },
          {
            title: "Systems engineering",

            time: "Web3 roots",
            text: "Helion began in Web3 tooling. We apply that experience in permissions, security, and reliability to the systems we build today.",
            tags: [
              "Security",
              "Permissions",
              "Reliability",
              "Maintainable systems",
            ],
          },
        ],
      }}
      work={showProjectExamples ? projectExamples : null}
      process={{
        kicker: "How we work",
        title: "From scope to handover.",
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
        kicker: "Questions",
        title: "Before we start.",
        text: "Have a product in mind or a workflow that needs attention? Tell us about it.",
        items: [
          {
            q: "What does Helion do?",
            a: "We build applications, custom enterprise systems, and integrations. We also develop our own products and train teams on the software they use.",
          },
          {
            q: "Can you work with our existing software?",
            a: "Yes. We start by understanding the tools, data, and permissions you already use, then identify the integrations or custom software your workflow needs.",
          },
          {
            q: "What can you automate?",
            a: "Reporting, data entry between systems, approvals, and invoice reconciliation are common starting points. We review the process and available data before recommending an approach.",
          },
          {
            q: "Do you train our team?",
            a: "Yes. We run hands-on workshops for leaders and teams, using familiar workflows and practical guidance on tool choice, review, and everyday adoption.",
          },
          {
            q: "What is your engineering background?",
            a: "Helion began in Web3 tooling. That work informs how we approach permissions, security, and reliability in business software.",
          },
          {
            q: "How do we start?",
            a: "Email us with what you are building or the process you want to improve. We can use that context to discuss scope, priorities, and an approach.",
          },
        ],
      }}
      cta={{
        title: "Let’s discuss your project.",
        text: "Tell us what you need to build or improve. We’ll discuss the scope, priorities, and next steps.",
        button: "Start a conversation",
      }}
      footer={{
        products: showProjectExamples && <ProductDirectory />,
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
              ...(showProjectExamples
                ? [{ label: "Our products", href: "#work" }]
                : []),
              { label: "Enterprise software", href: "#services" },
              { label: "Team training", href: "#training" },
            ],
          },
        ],
        note: "Clarity engineered.",
      }}
      email={contactEmail}
    />
  );
}
