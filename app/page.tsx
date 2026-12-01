import Image from "next/image";
import { ArrowRight, ArrowUpRight, Boxes, ChevronDown, GraduationCap, Layers3, Workflow } from "lucide-react";
import { Header, Wordmark } from "./header";
import { Inquiry } from "./inquiry";
import { ProductPreviews } from "./product-previews";
import { contactEmail, contactLink, navigation } from "./site";
import { Workflows } from "./workflows";

const pillars = [
  { title: "In-house products", description: "We build and run our own software and AI tools, so the advice we give comes from shipping and maintaining real products.", icon: Layers3, href: "#products", theme: "products" },
  { title: "Enterprise software", description: "Custom ERPs and internal systems built around how your business handles orders, inventory, reporting, and approvals.", icon: Boxes, href: "#enterprise", theme: "enterprise" },
  { title: "AI consulting & training", description: "We find the work AI can improve, integrate it with the systems you use, and train the people who will run it.", icon: Workflow, href: "#consulting", theme: "consulting" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div>
              <p className="eyebrow with-dot">SOFTWARE STUDIO &amp; AI CONSULTING</p>
              <h1 id="hero-title">Software built<br />to endure.<br />AI built to work<span>.</span></h1>
            </div>
            <div className="hero-aside">
              <p>Helion builds its own AI products, engineers custom enterprise systems, and helps established businesses put AI to work.</p>
              <div className="hero-actions">
                <a href="#contact" className="button button-dark">Start a conversation <ArrowUpRight size={16} /></a>
                <a href="#products" className="text-link">Explore our products <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <Image src="/studio.jpg" alt="Sunlight cuts across the concrete floor of a modernist atrium" fill priority sizes="(max-width: 760px) 92vw, (max-width: 1480px) 92vw, 1320px" />
          </div>
          <div className="hero-caption">
            <span className="eyebrow">CLARITY ENGINEERED.</span>
            <a href="#capabilities" className="eyebrow">EXPLORE THE STUDIO <ChevronDown size={15} /></a>
          </div>
        </section>

        <section className="section subtle" id="capabilities" aria-labelledby="capabilities-title">
          <div className="container">
            <p className="eyebrow with-dot">WHAT WE DO</p>
            <h2 id="capabilities-title">Products, platforms,<br />and practical AI.</h2>
            <div className="pillar-grid">
              {pillars.map(({ title, description, icon: Icon, href, theme }) => (
                <a className={`pillar pillar-${theme}`} href={href} key={theme}>
                  <span className="pillar-top"><span className="pillar-icon"><Icon size={23} strokeWidth={1.55} /></span><ArrowUpRight size={20} strokeWidth={1.6} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section dark" id="products" aria-labelledby="products-title">
          <div className="container">
            <p className="eyebrow with-dot">FROM THE STUDIO</p>
            <div className="section-intro">
              <h2 id="products-title">A look at what<br />we build.</h2>
              <p>These interface concepts show how we approach AI tools and operational software. Both start with a specific job a team needs to get done.</p>
            </div>
            <ProductPreviews />
            <div className="enterprise-detail" id="enterprise">
              <div><p className="eyebrow with-dot">CUSTOM ENTERPRISE &amp; ERP</p><h3>Systems that fit your business.</h3></div>
              <div><p>We design around your business rules, permissions, and integrations. Replace disconnected spreadsheets or extend the systems your teams already rely on.</p><a className="text-link" href="#contact">Discuss an enterprise project <ArrowUpRight size={16} /></a></div>
            </div>
          </div>
        </section>

        <section className="section" id="consulting" aria-labelledby="consulting-title">
          <div className="container">
            <p className="eyebrow with-dot">AI CONSULTING &amp; TRAINING</p>
            <div className="section-intro">
              <h2 id="consulting-title">AI for the work<br />you already do.</h2>
              <p>Start with a workflow your team knows well. We map the process, integrate the right tools, and measure what changes in day-to-day work.</p>
            </div>
            <div className="consulting-grid">
              <Workflows />
              <div className="consulting-image"><Image src="/operations.jpg" alt="Operations colleagues reviewing a work order in a manufacturing facility" fill sizes="(max-width: 880px) 92vw, 45vw" /></div>
            </div>
            <div className="training">
              <span className="training-icon"><GraduationCap size={29} strokeWidth={1.5} /></span>
              <div><h3>Executive &amp; team workshops</h3><p>Hands-on training using your own workflows, with guidance on tool choice, review, and safe adoption.</p></div>
              <a href="#contact" className="text-link">Talk about training <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="section subtle about" id="about" aria-labelledby="about-title">
          <div className="container">
            <p className="eyebrow with-dot">OUR ENGINEERING HERITAGE</p>
            <div className="section-intro">
              <h2 id="about-title">Built on systems<br />engineering.</h2>
              <p>Helion started in Web3 tooling, where careful work on security and reliability was part of the job. We bring that discipline to enterprise platforms and AI workflows today.</p>
            </div>
            <div className="principles">
              <div><h3>Reliability</h3><p>Design for the edge cases teams encounter in production.</p></div>
              <div><h3>Security</h3><p>Define permissions and data boundaries early.</p></div>
              <div><h3>Maintainability</h3><p>Make systems teams can understand, operate, and extend.</p></div>
            </div>
          </div>
        </section>

        <section className="dark contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div><p className="eyebrow with-dot">WORK WITH HELION</p><h2 id="contact-title">Ready to build<br />or modernize<span>?</span></h2></div>
            <div><p>Tell us what you’re building or where your current systems are slowing you down.</p><Inquiry /></div>
          </div>
        </section>
      </main>

      <footer className="dark footer">
        <div className="container">
          <div className="footer-grid">
            <div><a href="#top" aria-label="Helion home"><Wordmark /></a><p>Software studio &amp; AI consulting</p></div>
            <div><h2 className="eyebrow">CAPABILITIES</h2>{navigation.slice(0, 3).map(({ label, href }) => <a href={href} key={href}>{label}</a>)}</div>
            <div><h2 className="eyebrow">STUDIO</h2><a href="#about">About Helion</a><a href="#contact">Work with us</a></div>
            <div><h2 className="eyebrow">CONTACT</h2><a href={contactLink}>{contactEmail}</a></div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">Helion<span>.</span></div>
          <div className="footer-bottom"><span>© Helion</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></div>
        </div>
      </footer>
    </>
  );
}
