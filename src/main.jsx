import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const WEBHOOK_URL_1 = "https://porrtfolio-ai.app.n8n.cloud/webhook/72b0a8c6-f249-48ea-9865-49782378aad0";
const WEBHOOK_URL_2 = "https://porrtfolio-ai.app.n8n.cloud/webhook/ai-email-assistant";
const WEBHOOK_URL_3 = "https://porrtfolio-ai.app.n8n.cloud/webhook/business-audit";

const projects = [
  {
    title: "AI Lead Enrichment & Scoring Pipeline",
    type: "AI Workflow",
    category: "AI Workflows",
    description: "Enrich incoming leads with AI insights, then score and organize prospects for follow-up.",
    stack: ["n8n", "OpenAI", "Google Sheets"],
    featured: true,
    number: "01",
    image: "/images/automation1.png",
    webhookUrl: WEBHOOK_URL_1,
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "email", label: "Email", type: "email" },
      { name: "company", label: "Company", type: "text" },
      { name: "message", label: "Message", type: "textarea" },
    ],
  },
  {
    title: "End-to-End Dynamic AI Email Assistant",
    type: "AI Workflow",
    category: "AI Workflows",
    description: "A webhook-driven assistant that generates contextual email replies and routes them through Gmail.",
    stack: ["n8n Webhook", "OpenAI", "Gmail"],
    number: "02",
    image: "/images/automation2.png",
    webhookUrl: WEBHOOK_URL_2,
    fields: [
      { name: "sender_name", label: "Sender Name", type: "text" },
      { name: "sender_email", label: "Sender Email", type: "email" },
      { name: "subject", label: "Subject", type: "text" },
      { name: "email_body", label: "Email Body", type: "textarea" },
    ],
  },
  {
    title: "Automated Business AI Audit Generator",
    type: "AI Workflow",
    category: "AI Workflows",
    description: "Turn form submissions into tailored business audits and deliver the results automatically by email.",
    stack: ["Form Webhook", "AI Workflow", "Email Delivery"],
    number: "03",
    image: "/images/automation2.png",
    webhookUrl: WEBHOOK_URL_3,
    fields: [
      { name: "business_name", label: "Business Name", type: "text" },
      { name: "website_url", label: "Website URL", type: "text" },
      { name: "industry", label: "Industry", type: "text" },
      { name: "owner_email", label: "Owner Email", type: "email" },
      { name: "main_challenge", label: "Main Challenge", type: "textarea" },
    ],
  },
  {
    title: "2026 Gen Z Digital Planner with 24/7 AI Assistant",
    type: "Digital Product & AI Integration",
    category: "Digital Product & AI Integration",
    description: "An aesthetic, hyper-organized digital planner crafted in Canva for productivity, enhanced with an integrated 24/7 AI workflow assistant, hosted on Gumroad.",
    stack: ["Canva", "AI Assistant", "Gumroad", "Workflow Automation"],
    number: "04",
    image: "/images/automation4.png",
    overview: "This digital planner brings creative Canva design together with smart AI automation to support seamless daily planning and goal tracking.",
    features: [
      "Custom aesthetic planner layouts and templates.",
      "Integrated AI productivity assistant frameworks.",
      "Instant access and delivery via Gumroad.",
    ],
    gumroadUrl: "https://darshna383.gumroad.com/l/bfsdt",
  },
  {
    title: "Home Service",
    type: "Website",
    category: "Websites & Apps",
    description: "A responsive home-services website built for clear service presentation and strong local engagement.",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    image: "/images/home-service.png",
  },
  {
    title: "Glam Crockery",
    type: "E-commerce Website",
    category: "Websites & Apps",
    description: "A polished digital experience tailored for product presentation, brand growth and conversion.",
    stack: ["Shopify", "Liquid", "Customization"],
    image: "/images/glam-crockery.png",
    liveUrl: "https://darshna-liquid-store.myshopify.com/",
    livePassword: "12345678",
  },
  {
    title: "Glow & Spa Salon",
    type: "Business Website",
    category: "Websites & Apps",
    description: "A polished salon website designed around bookings, retail and a stronger local online presence.",
    stack: ["WordPress", "Elementor", "WooCommerce"],
    image: "/images/glow-spa.png",
    liveUrl: "https://dev-glowwwspasalon.pantheonsite.io/",
  },
  {
    title: "Dream Destination",
    type: "Website",
    category: "Websites & Apps",
    description: "A visually engaging travel website focused on destination storytelling and a smooth browsing experience.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/images/dream-destination.png",
    liveUrl: "https://dreamdestinationbydarshna.vercel.app/",
  },
  {
    title: "MyeongDong Topokki (Korean Restaurant)",
    type: "Restaurant Website",
    category: "Websites & Apps",
    description: "A modern, responsive Korean street food & restaurant web application featuring an interactive menu, outlet locations, franchise information, and direct ordering options.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/images/koren-resturent.png",
    liveUrl: "https://korenresturent.vercel.app/",
  },
];

const aiTools = [
  ["ChatGPT", "Content, ideas & planning"],
  ["Claude", "Writing & structured thinking"],
  ["Figma AI", "UI exploration & design"],
  ["AI Image Tools", "Visual concepts & creative assets"],
  ["GitHub Copilot", "Coding assistance"],
  ["n8n", "Workflow automation & orchestration"],
  ["OpenAI API", "LLM integrations & AI agents"],
];

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    menu: <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
    spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
    code: <><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/></>,
    shop: <><path d="M4 9h16"/><path d="M6 9v10h12V9"/><path d="M5 9 6 4h12l1 5"/><path d="M9 19v-5h6v5"/></>,
    palette: <><path d="M12 3a9 9 0 0 0 0 18h1.2c1.1 0 1.8-1.2 1.3-2.2-.5-1 .2-2.2 1.3-2.2h1.7A3.5 3.5 0 0 0 21 13.1C21 7.5 17 3 12 3Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="10" cy="6.8" r=".8"/><circle cx="14" cy="6.8" r=".8"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <><path d="M7 3h3l1.5 4-2 1.5a13 13 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 5 5.2 2 2 0 0 1 7 3Z"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  };
  return <svg {...common}>{paths[name] || paths.spark}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState("preview");
  const [formData, setFormData] = useState({});
  const [webhookState, setWebhookState] = useState("idle");
  const [webhookError, setWebhookError] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  const filters = ["All", "AI Workflows", "Websites & Apps", "Digital Assets", "Digital Product & AI Integration"];
  const filtered = projects.filter((project) => activeFilter === "All" || project.category === activeFilter);

  const openProjectPreview = (project) => {
    setSelectedProject(project);
    setModalTab("preview");
    setFormData({});
    setWebhookState("idle");
    setWebhookError("");
  };

  const submitWebhookTest = async (event) => {
    event.preventDefault();
    if (!selectedProject?.webhookUrl) return;

    setWebhookState("loading");
    setWebhookError("");
    try {
      const response = await fetch(selectedProject.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(
          selectedProject.fields.map(({ name }) => [name, formData[name] || ""]),
        )),
      });
      if (!response.ok) {
        throw new Error(`Workflow returned an error (${response.status}).`);
      }
      setWebhookState("success");
    } catch (error) {
      setWebhookState("error");
      setWebhookError(error instanceof Error ? error.message : "The workflow could not be reached. Please try again.");
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Go home">
          <span>Darshna</span><b>K.</b>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["home", "Home"], ["work", "Work"], ["services", "Services"], ["ai", "Automations"], ["about", "About"], ["contact", "Contact"]].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </nav>

        <button className="nav-cta" onClick={() => scrollTo("contact")}>Let&apos;s Talk <Icon name="arrow" size={16} /></button>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <Icon name={menuOpen ? "arrow" : "menu"} size={22} />
        </button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> Available for freelance & brand collaborations</div>
            <p className="eyebrow"><Icon name="spark" size={14} /> N8N ARCHITECT • OPENAI INTEGRATIONS • API WORKFLOWS</p>
            <h1>I build autonomous AI agents, n8n workflows &amp; smart business automations.</h1>
            <p className="hero-text">
              One portfolio, multiple ways I can help businesses scale through automation and AI workflows.
            </p>
            <div className="hero-actions">
              <button className="primary" onClick={() => scrollTo("work")}>Explore projects <Icon name="arrow" size={17} /></button>
              <button className="secondary" onClick={() => scrollTo("contact")}>Get in touch</button>
            </div>
            <div className="hero-trust">
              <span>My toolkit</span>
              <div className="mini-pills">
                {["n8n", "OpenAI API", "Webhooks", "Google Sheets API", "REST APIs", "JS", "Canva"].map((tool) => <b key={tool}>{tool}</b>)}
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="AI automation workflow preview">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="visual-window">
              <div className="window-top"><span /><span /><span /><label>darshna.dev</label></div>
              <div className="visual-grid">
                <div className="mock-site">
                  <div className="mock-nav"><b>Studio.</b><i /><i /><i /></div>
                  <div className="mock-content">
                    <small>AI AUTOMATION STUDIO</small>
                    <h3>Connect.<br /><strong>Automate.</strong></h3>
                    <div className="mock-line" /><div className="mock-line short" />
                    <div className="mock-btn">View work →</div>
                  </div>
                </div>
                <div className="ai-card">
                  <div className="ai-card-head"><span className="ai-dot"><Icon name="spark" size={14} /></span><b>AI WORKFLOW</b></div>
                  {["Trigger", "AI Agent", "Workflow", "Deliver"].map((x, i) => (
                    <div className="ai-step" key={x}><span>{String(i + 1).padStart(2, "0")}</span><b>{x}</b><i>✓</i></div>
                  ))}
                </div>
              </div>
              <div className="floating-tag"><Icon name="spark" size={14} /> Built with n8n + AI</div>
            </div>
          </div>
        </section>

        <section className="proof-strip">
          <span>WHAT I BUILD</span>
          <b>AI Workflows</b><i>•</i><b>OpenAI Integrations</b><i>•</i><b>Web Systems</b><i>•</i><b>Digital Assets</b>
        </section>

        <section className="section" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Automation-first work, built to <em>scale.</em></h2>
            </div>
            <p>Explore AI workflows, web systems and digital assets built to help modern businesses work smarter.</p>
          </div>

          <div className="filters">
            {filters.map((f) => <button key={f} className={activeFilter === f ? "active" : ""} onClick={() => setActiveFilter(f)}>{f}</button>)}
          </div>

          <div className="project-grid">
            {filtered.map((project, index) => (
              <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.title}>
                <button
                  type="button"
                  className={`card-image-wrapper ${project.image ? "project-image-real" : "project-image-placeholder"} ${project.webhookUrl !== undefined || project.gumroadUrl ? "workflow-project-image" : ""}`}
                  onClick={() => (project.webhookUrl !== undefined || project.gumroadUrl) && openProjectPreview(project)}
                  aria-label={project.webhookUrl !== undefined || project.gumroadUrl ? `Open ${project.title} details` : undefined}
                  disabled={project.webhookUrl === undefined && !project.gumroadUrl}
                >
                  {project.image ? (
                    <img
                      className={project.imagePosition === "top" ? "object-top" : undefined}
                      src={project.image}
                      alt={`${project.title} project preview`}
                    />
                  ) : (
                    <div className="workflow-preview">
                      <small>n8n AUTOMATION FLOW</small>
                      <strong>{project.title}</strong>
                      <div className="workflow-preview-nodes">
                        {project.stack.map((step, stepIndex) => (
                          <React.Fragment key={step}>
                            <span>{step}</span>
                            {stepIndex < project.stack.length - 1 && <i>→</i>}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                  <span className="project-number">{project.number || String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
                </button>
                <div className="card-content">
                  <div className="project-meta"><span>{project.type}</span><small>Selected project</small></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="stack">{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  {project.liveUrl ? (
                    <>
                      <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        View live project <Icon name="arrow" size={15} />
                      </a>
                      {project.livePassword && (
                        <small className="project-password">Password: {project.livePassword}</small>
                      )}
                    </>
                  ) : (
                    <button className="text-link" onClick={() => scrollTo("contact")}>Discuss a similar project <Icon name="arrow" size={15} /></button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading centered">
            <p className="eyebrow">WHAT I DO</p>
            <h2>Automation + design, <em>together.</em></h2>
            <p>Practical AI workflows and thoughtful digital experiences, tailored to how your business works.</p>
          </div>
          <div className="service-grid">
            {[
              ["01", "Custom n8n Automations", "API integrations, dynamic webhooks, error handling, and end-to-end backend logic.", "code"],
              ["02", "OpenAI & AI Agents", "LLM node integration, auto-reply assistants, content generators, and dynamic lead scoring.", "spark"],
              ["03", "AI-Integrated Digital Assets", "Hyperlinked digital products, automated customer delivery workflows, and Gumroad setups.", "shop"],
              ["04", "Front-end & Web Systems", "Clean layouts, interactive UI components, micro-interactions, and conversion-focused design.", "palette"],
            ].map(([n, title, text, icon]) => (
              <article className="service-card" key={title}>
                <div className="service-top"><span>{n}</span><i><Icon name={icon} size={20} /></i></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="service-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section ai-section" id="ai">
          <div className="ai-panel">
            <div className="ai-copy">
              <p className="eyebrow">AI-ASSISTED WORKFLOW <Icon name="spark" size={14} /></p>
              <h2>AI is part of my workflow — <em>not a replacement for taste.</em></h2>
              <p>I use AI and automation to connect tools, streamline repetitive work and move from idea to reliable delivery, while keeping the final experience thoughtful and human-led.</p>
              <div className="workflow">
                {["Brief", "AI Explore", "Design", "Build", "Refine"].map((x, i) => (
                  <div key={x} className="workflow-item"><span>{i + 1}</span>{x}{i < 4 && <b>→</b>}</div>
                ))}
              </div>
            </div>
            <div className="tool-grid">
              {aiTools.map(([name, text], i) => (
                <div className="tool-card" key={name}>
                  <span>0{i + 1}</span>
                  <div className="tool-icon"><Icon name={i % 2 ? "spark" : "code"} size={17} /></div>
                  <div><b>{name}</b><small>{text}</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-card">
            <div className="about-mark">DK<span>.</span></div>
            <div className="about-copy">
              <p className="eyebrow">ABOUT ME</p>
              <h2>Building scalable systems for <em>modern businesses.</em></h2>
              <p>Building scalable online presence and automated backend workflows for modern businesses. My work sits at the intersection of n8n automation, AI integration, and clean frontend design.</p>
              <div className="about-points">
                {["Responsive-first mindset", "Clean and maintainable builds", "Creative problem solving", "AI-assisted, human-led process"].map(x => <span key={x}><Icon name="check" size={15} />{x}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <div>
              <p className="eyebrow">CONTACT</p>
              <h2>Let&apos;s build something <em>worth noticing.</em></h2>
              <p className="contact-lead">Have a workflow automation or AI integration project in mind? Tell me what you&apos;re building.</p>
            </div>
            <div className="contact-actions">
              <a href="mailto:khatirdarshna80@gmail.com"><Icon name="mail" /> khatirdarshna80@gmail.com</a>
              <a href="tel:+923131399053"><Icon name="phone" /> +92 313 1399053</a>
              <span><Icon name="pin" /> Karachi, Pakistan</span>
              <div className="social-row">
                <a href="https://github.com/darshnacodes" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub ↗</a>
                <a href="https://www.instagram.com/web.ads.creator/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram ↗</a>
                <a href="https://www.linkedin.com/in/darshna-khatri/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Darshna Khatri</span>
        <span>n8n Automations • OpenAI Integration • AI Assets</span>
        <button onClick={() => scrollTo("home")}>Back to top ↑</button>
      </footer>

      {selectedProject && (
        <div className="workflow-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null);
        }}>
          <section className="workflow-modal" role="dialog" aria-modal="true" aria-labelledby="workflow-modal-title">
            <header className="workflow-modal-header">
              <div>
                <p className="eyebrow">{selectedProject.gumroadUrl ? "PROJECT" : "WORKFLOW"} {selectedProject.number}</p>
                <h2 id="workflow-modal-title">{selectedProject.title}</h2>
                <p className="workflow-modal-description">{selectedProject.description}</p>
              </div>
              <button type="button" className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close workflow preview">×</button>
            </header>
            {selectedProject.gumroadUrl ? (
              <div className="planner-modal-content">
                <img className="planner-modal-image" src={selectedProject.image} alt={`${selectedProject.title} planner mockup`} />
                <div className="planner-modal-details">
                  <h3>Overview</h3>
                  <p>{selectedProject.overview}</p>
                  <h3>Key Features</h3>
                  <ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <a className="primary planner-cta" href={selectedProject.gumroadUrl} target="_blank" rel="noopener noreferrer">
                    Get Planner on Gumroad <Icon name="arrow" size={17} />
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="workflow-modal-tabs" role="tablist" aria-label="Workflow details">
                  <button type="button" role="tab" aria-selected={modalTab === "preview"} className={modalTab === "preview" ? "active" : ""} onClick={() => setModalTab("preview")}>Workflow Preview</button>
                  <button type="button" role="tab" aria-selected={modalTab === "test"} className={modalTab === "test" ? "active" : ""} onClick={() => setModalTab("test")}>Test Live Workflow</button>
                </div>
                {modalTab === "preview" ? (
                  <div className="workflow-modal-preview">
                    <img src={selectedProject.image} alt={`${selectedProject.title} full workflow screenshot`} />
                  </div>
                ) : (
                  <div className="workflow-test-panel">
                    <p>Send a sample request to this project&apos;s n8n production webhook.</p>
                    {!selectedProject.webhookUrl && (
                      <div className="webhook-notice" role="status">
                        Add this project&apos;s production URL to its <code>WEBHOOK_URL_{Number(selectedProject.number)}</code> constant at the top of <code>src/main.jsx</code> to enable testing.
                      </div>
                    )}
                    <form onSubmit={submitWebhookTest}>
                      {selectedProject.fields.map(({ name, label, type }) => (
                        <label key={name}>
                          {label}
                          {type === "textarea" ? (
                            <textarea
                              name={name}
                              rows="4"
                              required
                              value={formData[name] || ""}
                              onChange={(event) => setFormData({ ...formData, [name]: event.target.value })}
                            />
                          ) : (
                            <input
                              type={type}
                              name={name}
                              required
                              value={formData[name] || ""}
                              onChange={(event) => setFormData({ ...formData, [name]: event.target.value })}
                            />
                          )}
                        </label>
                      ))}
                      <button className="primary workflow-submit" type="submit" disabled={!selectedProject.webhookUrl || webhookState === "loading"}>
                        {webhookState === "loading" ? "Sending..." : "Send test request"}
                      </button>
                    </form>
                    {webhookState === "success" && <p className="webhook-success" role="status">Request sent successfully. Your workflow accepted the test.</p>}
                    {webhookState === "error" && <p className="webhook-error" role="alert">{webhookError}</p>}
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
