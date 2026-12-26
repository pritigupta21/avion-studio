import { useEffect, useRef, useState } from 'react';
import logoImg from './assets/logo.jpg';

const PROCESS_STEPS = [
  {
    num: '01',
    shortTitle: 'Discover & Align',
    shortSub: 'Strategy, positioning & roadmap',
    badge: 'Phase 01 · Week 1',
    title: 'Deep Discovery & Strategic Blueprint',
    desc: 'We audit your market, sharpen your value proposition, and map user journeys before a single pixel or line of code is written. You receive a clear milestone plan with zero guesswork.',
    deliverables: ['Brand & UX Audit', 'Architecture Blueprint', 'Milestone Timeline'],
    percent: '25%',
  },
  {
    num: '02',
    shortTitle: 'Design & Prototype',
    shortSub: 'Visual language & interactive flows',
    badge: 'Phase 02 · Week 2–3',
    title: 'Luminous Design & Interactive Prototypes',
    desc: 'Inspired by precision geometry and expressive color, we craft a bespoke design system, key screens, and clickable prototypes you can test with stakeholders right away.',
    deliverables: ['Visual Identity System', 'Interactive Figma Flow', 'Responsive Grid Specs'],
    percent: '55%',
  },
  {
    num: '03',
    shortTitle: 'Build & Refine',
    shortSub: 'Clean code, motion & QA testing',
    badge: 'Phase 03 · Week 4–5',
    title: 'Clean Engineering & Motion Polish',
    desc: 'Our engineers translate every component into accessible, lightning-fast code with fluid micro-interactions, automated QA, and Core Web Vitals optimization.',
    deliverables: ['Production Frontend', 'Fluid Motion System', 'Cross-Device QA'],
    percent: '85%',
  },
  {
    num: '04',
    shortTitle: 'Launch & Scale',
    shortSub: 'Deployment, analytics & growth',
    badge: 'Phase 04 · Launch & Beyond',
    title: 'Confident Launch & Continuous Growth',
    desc: 'We handle edge deployment, analytics instrumentation, SEO readiness, and post-launch iterations so your digital flagship keeps accelerating.',
    deliverables: ['Edge Deployment', 'Conversion Telemetry', '30-Day Launch Care'],
    percent: '100%',
  },
];

const SERVICES = [
  {
    accent: 'accent-magenta',
    title: 'Brand & Visual Identity',
    desc: 'Distinctive logos, color systems, typography, and motion guidelines that command immediate recognition.',
    tags: ['Logo Systems', 'Design Guidelines', 'Art Direction'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    accent: 'accent-cyan',
    title: 'Web & App Engineering',
    desc: 'High-velocity marketing sites, SaaS dashboards, and full-stack web platforms engineered for speed and SEO.',
    tags: ['Next-Gen Web', 'SaaS UI', 'API Architecture'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    accent: 'accent-violet',
    title: 'UI/UX Product Design',
    desc: 'Intuitive user journeys, interactive prototypes, and accessible component libraries users love to use daily.',
    tags: ['Design Systems', 'Prototyping', 'User Research'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    accent: 'accent-emerald',
    title: 'Growth & Conversion',
    desc: 'Data-backed landing pages, A/B experimentation, and technical SEO built to turn attention into revenue.',
    tags: ['CRO Audits', 'Technical SEO', 'Analytics'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 7h4v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    accent: 'accent-amber',
    title: 'AI & Workflow Automation',
    desc: 'Smart assistants, custom internal tools, and automated customer pipelines tailored to your operations.',
    tags: ['AI Copilots', 'Integrations', 'Custom Tools'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    accent: 'accent-indigo',
    title: 'Cloud & Performance Care',
    desc: 'Continuous monitoring, security hardening, and Core Web Vitals optimization for zero-stress scaling.',
    tags: ['99.9% SLA', 'Edge CDN', 'Security Audits'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const WORK_CASES = [
  {
    visualClass: 'visual-prism',
    pill: 'Fintech Platform',
    client: 'NovaPay Global',
    stat: '+215% Signups',
    title: 'Reimagining Cross-Border Treasury',
    desc: 'Complete brand refresh, marketing site, and real-time analytics dashboard built for enterprise CFOs.',
  },
  {
    visualClass: 'visual-aurora',
    pill: 'AI SaaS',
    client: 'PrismLabs AI',
    stat: '0.4s Load Time',
    title: 'Interactive AI Creative Workspace',
    desc: 'Design system and high-speed web studio serving 85,000+ monthly creators across 40 countries.',
  },
  {
    visualClass: 'visual-emerald',
    pill: 'Clean Energy',
    client: 'Veloce Grid',
    stat: '3.4x Engagement',
    title: 'Smart Energy Telemetry Portal',
    desc: 'Data visualization suite and flagship digital identity for a next-generation renewable network.',
  },
];

const PRICING_PLANS = [
  {
    name: 'Launchpad',
    desc: 'Ideal for startups needing a sharp brand & high-converting homepage.',
    projectPrice: '$3,500',
    retainerPrice: '$2,950',
    projectUnit: '/ sprint',
    retainerUnit: '/ month',
    features: [
      'Custom Responsive Homepage',
      'Brand Color & Type System',
      'Interactive Animations & SEO',
      '2-Week Rapid Delivery',
    ],
    cta: 'Choose Launchpad',
    featured: false,
  },
  {
    name: 'Prism Studio',
    desc: 'Complete product design, multi-page site, and scalable design system.',
    projectPrice: '$7,800',
    retainerPrice: '$6,600',
    projectUnit: '/ sprint',
    retainerUnit: '/ month',
    features: [
      'Full Multi-Page Web Platform',
      'Custom UI Kit & Motion Language',
      'CMS & Analytics Integration',
      'Dedicated Senior Design + Dev Lead',
    ],
    cta: 'Start With Prism',
    featured: true,
  },
  {
    name: 'Enterprise Flight',
    desc: 'Tailored engineering, AI workflows, and continuous product velocity.',
    projectPrice: 'Custom',
    retainerPrice: 'Custom',
    projectUnit: 'tailored scope',
    retainerUnit: 'dedicated squad',
    features: [
      'Full-Stack Web & Cloud Builds',
      'AI Integrations & Automation',
      'Priority 24/7 Support & SLA',
      'Quarterly Strategy Reviews',
    ],
    cta: 'Talk to Leadership',
    featured: false,
  },
];

const TESTIMONIALS = [
  {
    quote: '"Avion translated our complex product into a luminous, effortless experience. Our demo requests doubled within three weeks of launch."',
    initials: 'AR',
    avatarClass: 'avatar-1',
    name: 'Aarav Mehta',
    role: 'Co-founder, NovaPay',
  },
  {
    quote: '"Their attention to visual rhythm, typography, and micro-interactions is rare. Every deliverable felt intentional and enterprise-ready."',
    initials: 'SK',
    avatarClass: 'avatar-2',
    name: 'Sophia Klein',
    role: 'VP of Product, PrismLabs',
  },
  {
    quote: '"Fast communication, clean code, and zero fluff. They operate like an extension of our core leadership team."',
    initials: 'DL',
    avatarClass: 'avatar-3',
    name: 'Daniel Lin',
    role: 'CTO, Veloce Grid',
  },
];

const PROJECT_OPTIONS = ['Brand & Website', 'Web App / SaaS', 'UI/UX Redesign', 'AI Integration'];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [billingMode, setBillingMode] = useState('project');
  const [selectedChips, setSelectedChips] = useState(['Brand & Website']);
  const [tiltStyle, setTiltStyle] = useState({});
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactBrief, setContactBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const toastTimerRef = useRef(null);
  const prismStageRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3600);
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePrismMouseMove = (e) => {
    if (!prismStageRef.current || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = prismStageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`,
    });
  };

  const handlePrismMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(900px) rotateY(0deg) rotateX(0deg)',
    });
  };

  const toggleChip = (value) => {
    setSelectedChips((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };


  const handleContactSubmit = async (e) => {
    e.preventDefault();

    if (selectedChips.length === 0) {
      showToast("Please select at least one project type.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/project-inquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: contactName.trim(),
            email: contactEmail.trim(),
            projectType: selectedChips.join(", "),
            projectBrief: contactBrief.trim()
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      showToast(
        `Thank you ${contactName.trim()}! Your inquiry was submitted successfully.`
      );

      setContactName("");
      setContactEmail("");
      setContactBrief("");
      setSelectedChips(["Brand & Website"]);

    } catch (error) {
      console.error("Project Inquiry Error:", error);
      showToast(error.message || "Unable to submit your inquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    showToast('Subscribed! Welcome to Avion Studio insights.');
    setNewsletterEmail('');
  };

  const currentPhase = PROCESS_STEPS[activeStep];

  return (
    <>
      {/* Ambient Prism Background */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="glow-orb orb-magenta" />
        <div className="glow-orb orb-cyan" />
        <div className="glow-orb orb-emerald" />
      </div>

      {/* Navigation */}
      <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`} id="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Avion Studio Home">
            <span className="brand-logo-wrap">
              <img src={logoImg} alt="Avion Studio Logo" className="brand-logo" />
            </span>
            <span className="brand-text">
              <span className="brand-name">AVION</span>
              <span className="brand-tag">STUDIO</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#work">Work</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Clients</a>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-ghost">Book a Call</a>
            <a href="#contact" className="btn btn-primary">
              <span>Start Project</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
          <a href="#services" onClick={() => setMobileOpen(false)}>Services</a>
          <a href="#process" onClick={() => setMobileOpen(false)}>Process</a>
          <a href="#work" onClick={() => setMobileOpen(false)}>Work</a>
          <a href="#pricing" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)}>Clients</a>
          <a href="#contact" className="btn btn-primary mobile-cta" onClick={() => setMobileOpen(false)}>
            <span>Start a Project</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content" data-reveal>
              <div className="eyebrow-pill">
                <span className="spectrum-dot" aria-hidden="true" />
                <span>Digital Design &amp; Engineering Studio</span>
              </div>

              <h1 className="hero-title">
                Where Bold Ideas <span className="gradient-text">Take Flight</span>
              </h1>

              <p className="hero-subtitle">
                We combine expressive brand craft, precision engineering, and luminous UI systems to launch digital products that stand apart and scale effortlessly.
              </p>

              <div className="hero-ctas">
                <a href="#contact" className="btn btn-primary btn-lg">
                  <span>Launch With Us</span>
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#work" className="btn btn-outline btn-lg">Explore Case Studies</a>
              </div>

              <div className="hero-metrics">
                <div className="metric-item">
                  <strong>140+</strong>
                  <span>Products Shipped</span>
                </div>
                <div className="metric-divider" aria-hidden="true" />
                <div className="metric-item">
                  <strong>98%</strong>
                  <span>Client Retention</span>
                </div>
                <div className="metric-divider" aria-hidden="true" />
                <div className="metric-item">
                  <strong>4.9/5</strong>
                  <span>Average Rating</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Showcase featuring the Logo */}
            <div className="hero-visual" data-reveal>
              <div
                className="prism-stage"
                ref={prismStageRef}
                style={tiltStyle}
                onMouseMove={handlePrismMouseMove}
                onMouseLeave={handlePrismMouseLeave}
              >
                <div className="prism-ring ring-outer" aria-hidden="true" />
                <div className="prism-ring ring-inner" aria-hidden="true" />

                <div className="emblem-card">
                  <div className="emblem-glow" aria-hidden="true" />
                  <img src={logoImg} alt="Avion Prism Bird Emblem" className="hero-logo-img" />
                  <div className="emblem-caption">
                    <span className="caption-badge">Prism Architecture</span>
                    <span className="caption-sub">Crafted for Momentum</span>
                  </div>
                </div>

                {/* Floating Feature Cards */}
                <div className="float-card float-top-right">
                  <div className="float-icon icon-cyan">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="float-title">99.98% Uptime</div>
                    <div className="float-sub">Edge-ready builds</div>
                  </div>
                </div>

                <div className="float-card float-bottom-left">
                  <div className="float-icon icon-magenta">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 20V10M18 20V4M6 20v-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="float-title">+240% Growth</div>
                    <div className="float-sub">Avg. conversion lift</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted Partners Strip */}
        <section className="partners" aria-label="Trusted Partners">
          <div className="container">
            <p className="partners-label">Trusted by ambitious teams &amp; fast-growing startups worldwide</p>
            <div className="partners-row">
              <div className="partner-item"><span className="partner-mark">◆</span> NOVATECH</div>
              <div className="partner-item"><span className="partner-mark">◈</span> PRISMLABS</div>
              <div className="partner-item"><span className="partner-mark">▲</span> VELOCE</div>
              <div className="partner-item"><span className="partner-mark">●</span> AURION</div>
              <div className="partner-item"><span className="partner-mark">✦</span> KINETIX</div>
              <div className="partner-item"><span className="partner-mark">❖</span> ZENITH</div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-kicker">Our Capabilities</span>
              <h2>Full-spectrum digital craft, <span className="gradient-text">built to soar</span></h2>
              <p>Every engagement unites vibrant brand storytelling with clean, scalable architecture.</p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.title} className={`service-card ${service.accent}`} data-reveal>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Process Section */}
        <section className="section section-alt" id="process">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-kicker">How We Work</span>
              <h2>A clear flight plan from <span className="gradient-text">vision to launch</span></h2>
              <p>Select each phase to inspect how we take projects from initial concept to live impact.</p>
            </div>

            <div className="process-layout" data-reveal>
              <div className="process-steps" role="tablist" aria-label="Project Phases">
                {PROCESS_STEPS.map((step, index) => (
                  <button
                    key={step.num}
                    type="button"
                    className={`process-tab ${activeStep === index ? 'is-active' : ''}`}
                    role="tab"
                    aria-selected={activeStep === index}
                    onClick={() => setActiveStep(index)}
                  >
                    <span className="step-num">{step.num}</span>
                    <div className="step-info">
                      <strong>{step.shortTitle}</strong>
                      <span>{step.shortSub}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="process-panel" role="tabpanel">
                <div className="panel-badge">{currentPhase.badge}</div>
                <h3>{currentPhase.title}</h3>
                <p>{currentPhase.desc}</p>
                <div className="panel-deliverables">
                  {currentPhase.deliverables.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="panel-progress-wrap">
                  <div className="panel-progress-label">
                    <span>Flight Progress</span>
                    <span>{currentPhase.percent}</span>
                  </div>
                  <div className="panel-progress-track">
                    <div className="panel-progress-bar" style={{ width: currentPhase.percent }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Work / Case Studies */}
        <section className="section" id="work">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-kicker">Selected Work</span>
              <h2>Crafted for brands ready to <span className="gradient-text">lead their category</span></h2>
              <p>A look at recent digital transformations, product launches, and brand overhauls.</p>
            </div>

            <div className="work-grid">
              {WORK_CASES.map((item) => (
                <article key={item.title} className="work-card" data-reveal>
                  <div className={`work-visual ${item.visualClass}`}>
                    <div className="work-graphic">
                      <div className="wing-shape w1" />
                      <div className="wing-shape w2" />
                      <div className="wing-shape w3" />
                    </div>
                    <span className="work-pill">{item.pill}</span>
                  </div>
                  <div className="work-body">
                    <div className="work-meta">
                      <span>{item.client}</span>
                      <span className="work-stat">{item.stat}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="section section-alt" id="pricing">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-kicker">Engagement Models</span>
              <h2>Transparent plans built for <span className="gradient-text">every stage</span></h2>
              <p>Flexible partnerships with senior designers and engineers from day one.</p>

              <div className="billing-toggle" role="group" aria-label="Billing Cycle">
                <button
                  type="button"
                  className={`toggle-btn ${billingMode === 'project' ? 'is-active' : ''}`}
                  onClick={() => setBillingMode('project')}
                >
                  Project Sprint
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${billingMode === 'retainer' ? 'is-active' : ''}`}
                  onClick={() => setBillingMode('retainer')}
                >
                  Monthly Retainer <span className="save-badge">Save 15%</span>
                </button>
              </div>
            </div>

            <div className="pricing-grid">
              {PRICING_PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`pricing-card ${plan.featured ? 'is-featured' : ''}`}
                  data-reveal
                >
                  {plan.featured && <div className="popular-badge">Most Popular</div>}
                  <div className="plan-name">{plan.name}</div>
                  <p className="plan-desc">{plan.desc}</p>
                  <div className="plan-price">
                    <span className="price-val">
                      {billingMode === 'retainer' ? plan.retainerPrice : plan.projectPrice}
                    </span>
                    <span className="price-unit">
                      {billingMode === 'retainer' ? plan.retainerUnit : plan.projectUnit}
                    </span>
                  </div>
                  <ul className="plan-features">
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`btn btn-full ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                  >
                    <span>{plan.cta}</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section" id="testimonials">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="section-kicker">Client Voices</span>
              <h2>Loved by founders &amp; <span className="gradient-text">product leaders</span></h2>
            </div>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((item) => (
                <blockquote key={item.name} className="testimonial-card" data-reveal>
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p>{item.quote}</p>
                  <footer>
                    <div className={`avatar ${item.avatarClass}`}>{item.initials}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* CTA & Contact Section */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="cta-banner" data-reveal>
              <div className="cta-banner-glow" aria-hidden="true" />
              <div className="cta-grid">
                <div className="cta-copy">
                  <span className="section-kicker light">Ready for Takeoff?</span>
                  <h2>Let’s build something unforgettable together.</h2>
                  <p>Tell us about your timeline and goals. We respond within one business day with a clear plan and estimate.</p>

                  <div className="contact-perks">
                    <div><span>✓</span> Free 30-min discovery strategy call</div>
                    <div><span>✓</span> Fixed-scope transparency, no surprises</div>
                    <div><span>✓</span> Direct access to senior creators</div>
                  </div>
                </div>

                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="nameInput">Your Name</label>
                      <input
                        type="text"
                        id="nameInput"
                        placeholder="e.g. Rohan Sharma"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="emailInput">Work Email</label>
                      <input
                        type="email"
                        id="emailInput"
                        placeholder="rohan@company.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label>What are we building?</label>
                    <div className="chip-group">
                      {PROJECT_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`chip ${selectedChips.includes(option) ? 'is-selected' : ''}`}
                          onClick={() => toggleChip(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="messageInput">Project Brief</label>
                    <textarea
                      id="messageInput"
                      rows={3}
                      placeholder="Share your vision, goals, or target launch date..."
                      value={contactBrief}
                      onChange={(e) => setContactBrief(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={isSubmitting}>
                    <span>
                      {isSubmitting ? "Submitting..." : "send project inquiry"}
                    </span>
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#top" className="brand footer-brand-link">
                <span className="footer-logo-badge">
                  <img src={logoImg} alt="Avion Studio Logo" />
                </span>
                <span className="brand-text light">
                  <span className="brand-name">AVION</span>
                  <span className="brand-tag">STUDIO</span>
                </span>
              </a>
              <p>Crafting expressive brands, high-speed web platforms, and luminous digital experiences for ambitious teams.</p>
            </div>

            <div className="footer-col">
              <h4>Studio</h4>
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#work">Selected Work</a>
              <a href="#pricing">Pricing</a>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <a href="#contact">Start a Project</a>
              <a href="#testimonials">Client Stories</a>
              <a href="mailto:hello@avionstudio.com">hello@avionstudio.com</a>
            </div>

            <div className="footer-col">
              <h4>Newsletter</h4>
              <p className="footer-note">Monthly design &amp; engineering insights. Zero spam.</p>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  placeholder="you@domain.com"
                  aria-label="Email for newsletter"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" aria-label="Subscribe">→</button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Avion Studio. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#top">Privacy</a>
              <a href="#top">Terms</a>
              <a href="#top">Back to Top ↑</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <div className={`toast ${toastVisible ? 'is-shown' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
