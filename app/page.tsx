import Image from "next/image";
import {
  Boxes,
  Check,
  Code2,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { Header, Wordmark } from "./header";
import { Inquiry } from "./inquiry";
import { EnterprisePreview, ProductPreviews } from "./product-previews";
import { contactEmail, contactLink, navigation } from "./site";
import { Workflows } from "./workflows";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-ambient" aria-hidden="true" />
          <div className="hero-copy">
            <p className="hero-badge mono">
              <Sparkles size={13} /> SOFTWARE STUDIO &amp; AI AGENCY
            </p>
            <h1 id="hero-title">
              Products with
              <br />
              <span className="gradient-text">soul.</span> Systems
              <br />
              with scale.
            </h1>
            <p className="hero-description">
              We build apps people love—and AI that runs your business. In-house
              products, custom ERPs, and hands-on AI consulting. All under one
              roof.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="button gradient-button">
                Let’s build something
              </a>
              <a href="#products" className="button glass-button">
                Explore products
              </a>
            </div>
            <div className="hero-note">
              <span className="mini-orbit" aria-hidden="true" />
              <span>From first idea to shipped product.</span>
            </div>
          </div>
          <div className="hero-art">
            <Image
              src="/solar-glass.jpg"
              alt="A sculptural glass solar ring refracting orange, violet, and mint light"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 65vw"
            />
            <div className="floating-widget widget-ai glass">
              <span className="widget-icon">
                <Sparkles size={18} />
              </span>
              <div>
                <span>AI WORKFLOW</span>
                <strong>Ideas into action.</strong>
              </div>
              <span className="widget-check">
                <Check size={13} />
              </span>
            </div>
            <div className="floating-widget widget-build glass">
              <span className="widget-icon cyan">
                <Code2 size={18} />
              </span>
              <div>
                <span>THE HELION WAY</span>
                <strong>Built. Tested. Shipped.</strong>
              </div>
            </div>
          </div>
        </section>

        <section
          className="capabilities container"
          aria-labelledby="capabilities-title"
        >
          <div className="section-kicker">
            <span className="eyebrow">ONE STUDIO. MANY POSSIBILITIES.</span>
            <h2 id="capabilities-title" className="sr-only">
              What we do
            </h2>
            <span className="mono muted">IDEA → ENGINEERING → IMPACT</span>
          </div>
          <div className="capability-grid">
            <a className="capability glass orange" href="#products">
              <span className="icon-squircle">
                <Layers3 size={23} />
              </span>
              <h3>Apps worth opening.</h3>
              <p>
                Consumer products and AI tools we dream up, build, and run
                ourselves.
              </p>
              <span className="card-link">
                In-house products <span>↗</span>
              </span>
            </a>
            <a className="capability glass cyan" href="#enterprise">
              <span className="icon-squircle">
                <Boxes size={23} />
              </span>
              <h3>Your business. Connected.</h3>
              <p>
                Custom ERPs and internal platforms made for the way your teams
                work.
              </p>
              <span className="card-link">
                Enterprise software <span>↗</span>
              </span>
            </a>
            <a className="capability glass mint" href="#consulting">
              <span className="icon-squircle">
                <Workflow size={23} />
              </span>
              <h3>AI, put to work.</h3>
              <p>
                Practical automations and training that bring your whole team
                along.
              </p>
              <span className="card-link">
                AI consulting &amp; training <span>↗</span>
              </span>
            </a>
          </div>
        </section>

        <section
          className="section container"
          id="products"
          aria-labelledby="products-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow orange">BUILT BY HELION</p>
              <h2 id="products-title">
                Small details.
                <br />
                <span className="muted-heading">Big product energy.</span>
              </h2>
            </div>
            <p>
              Useful by design. A joy to use.
              <br />
              Explore a few directions from our studio.
              <br />
              <span className="concept-note">
                Illustrative product concepts.
              </span>
            </p>
          </div>
          <ProductPreviews />
        </section>

        <section
          className="enterprise-section section"
          id="enterprise"
          aria-labelledby="enterprise-title"
        >
          <div className="container enterprise-grid">
            <div className="enterprise-copy">
              <p className="eyebrow cyan">ENTERPRISE, REIMAGINED</p>
              <h2 id="enterprise-title">
                Serious systems.
                <br />
                <span className="muted-heading">Zero friction.</span>
              </h2>
              <p>
                Your business has its own logic. Your software should too. We
                connect the tools, data, and teams behind your operations.
              </p>
              <ul className="feature-list">
                <li>
                  <Check size={16} /> Custom ERPs &amp; internal platforms
                </li>
                <li>
                  <Check size={16} /> Integrations that connect your existing
                  tools
                </li>
                <li>
                  <Check size={16} /> Permissions, reporting &amp; room to grow
                </li>
              </ul>
              <a className="button glass-button" href="#contact">
                Build your platform
              </a>
            </div>
            <EnterprisePreview />
          </div>
        </section>

        <section
          className="section container consulting-section"
          id="consulting"
          aria-labelledby="consulting-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow mint">REAL BUSINESS. PRACTICAL AI.</p>
              <h2 id="consulting-title">
                Less busywork.
                <br />
                <span className="mint-text">More possibility.</span>
              </h2>
            </div>
            <p>
              Bring AI into the work you do every day.
              <br />
              Start with one process. Build from there.
            </p>
          </div>
          <Workflows />
        </section>

        <section
          className="section container about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-card glass">
            <div>
              <p className="eyebrow violet">OUR ROOTS RUN DEEP</p>
              <h2 id="about-title">
                Web3 roots.
                <br />A builder’s mindset.
              </h2>
              <p>
                We started in Web3 tooling, where permissions, precision, and
                reliability matter from day one. Now that same engineering
                discipline powers the products and platforms we build.
              </p>
              <a href="#contact" className="text-link">
                Meet your next engineering partner
              </a>
            </div>
            <div className="engineering-principles">
              <div>
                <ShieldCheck size={24} />
                <h3>Careful by default.</h3>
                <p>Security and clear data boundaries from the start.</p>
              </div>
              <div>
                <Zap size={24} />
                <h3>Made for real work.</h3>
                <p>Build, test, and refine around everyday use.</p>
              </div>
              <div>
                <Code2 size={24} />
                <h3>Craft, all the way down.</h3>
                <p>Thoughtful interfaces backed by maintainable code.</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="container contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-card glass">
            <span className="contact-orbit" aria-hidden="true" />
            <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
            <h2 id="contact-title">
              Let’s build
              <br />
              something <span className="gradient-text">iconic.</span>
            </h2>
            <p>
              A new product. A better system. Your first step with AI.
              <br />
              Tell us what’s on your mind.
            </p>
            <Inquiry />
          </div>
        </section>
      </main>
      <footer className="container footer">
        <div className="footer-top">
          <div>
            <a href="#top" aria-label="Helion home">
              <Wordmark />
            </a>
            <p>
              Software that hits different.
              <br />
              AI that actually ships.
            </p>
          </div>
          <div>
            <span className="eyebrow">EXPLORE</span>
            {navigation.map(({ label, href }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <span className="eyebrow">START A CONVERSATION</span>
            <a href={contactLink}>{contactEmail}</a>
            <span className="footer-note">Good things start with a hello.</span>
          </div>
        </div>
        <div className="footer-watermark" aria-hidden="true">
          helion<span>✦</span>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Helion. Built with intent.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
