"use client";

import { useEffect, useRef, useState } from "react";

// Optional: Paste a free access key from https://web3forms.com to receive form & newsletter submissions directly in arvyon.global@gmail.com
const WEB3FORMS_KEY = "";

const DIVISIONS = [
  {
    name: "ARVYON Tech",
    tags: "IoT • AI • Robotics • Cybersecurity",
    desc: "Explore technologies and create practical solutions to real-world problems.",
    c1: "#2f6bff",
    c2: "#0b1a5c",
    img: "/divisions/tech.jpg",
    deliverables: [
      "Custom IoT sensor nodes, edge computing & telemetry dashboards",
      "Applied AI/ML models, computer vision & autonomous robotics",
      "Security audits, vulnerability assessments & secure architecture",
    ],
    idealFor: "Enterprises, R&D teams, smart-campus initiatives & engineering labs",
  },
  {
    name: "ARVYON Digital",
    tags: "Web • Apps • Full-stack Development",
    desc: "Design, build and secure useful digital products and platforms.",
    c1: "#7a3cff",
    c2: "#1a0b4d",
    img: "/divisions/digital.jpg",
    deliverables: [
      "High-performance Next.js / React web platforms & SaaS applications",
      "Cross-platform mobile apps, scalable APIs & cloud deployments",
      "UI/UX design systems built for conversion and accessibility",
    ],
    idealFor: "Startups, growing businesses, institutions & digital-first brands",
  },
  {
    name: "ARVYON Academy",
    tags: "Training • Workshops • Career Guidance",
    desc: "Hands-on learning that gives learners direction, confidence and demonstrable skills.",
    c1: "#ff8a1f",
    c2: "#4a1a05",
    img: "/divisions/academy.jpg",
    deliverables: [
      "Hands-on IoT, Robotics, AI & Full-Stack institutional bootcamps",
      "1-on-1 career roadmaps, technical interview prep & portfolio reviews",
      "Faculty development programs & industry-aligned lab curricula",
    ],
    idealFor: "Engineering colleges, universities, students & early-career professionals",
  },
  {
    name: "ARVYON Innovate",
    tags: "Projects • Prototypes • Product R&D",
    desc: "Turn ideas into working prototypes and products.",
    c1: "#12b5a6",
    c2: "#042a2e",
    img: "/divisions/innovate.jpg",
    deliverables: [
      "Rapid hardware & PCB prototyping, 3D-printed enclosures & firmware",
      "Proof-of-concept (PoC) validation & functional MVP engineering",
      "Guided capstone & hackathon mentorship from concept to demo",
    ],
    idealFor: "Inventors, student innovators, hardware teams & product squads",
  },
  {
    name: "ARVYON Ventures",
    tags: "Business Ideas • Startup Mentoring",
    desc: "Help promising ideas progress from concept to prototype and potential venture.",
    c1: "#d63a8a",
    c2: "#3a0b2a",
    img: "/divisions/ventures.jpg",
    deliverables: [
      "Zero-to-one product strategy, lean business model & GTM planning",
      "Technical co-building & MVP launch support for early founders",
      "Pitch deck refinement & ecosystem introductions",
    ],
    idealFor: "Student founders, first-time entrepreneurs & early-stage startups",
  },
  {
    name: "ARVYON Community",
    tags: "Events • Experts • Networking",
    desc: "An active ecosystem connecting learners, experts, institutions and industry.",
    c1: "#4aa3ff",
    c2: "#0a1f3d",
    img: "/divisions/community.jpg",
    deliverables: [
      "Expert tech talks, innovation challenges & builder meetups",
      "Institutional MOUs, industry sponsorships & collaborative events",
      "Peer-to-peer developer & maker network across campuses",
    ],
    idealFor: "Tech communities, college chapters, sponsors & industry mentors",
  },
];

const VERTICALS = [
  {
    title: "Technology & Innovation",
    kw: "IoT • Robotics • AI/ML • Electronics • Embedded Systems • 3D Printing • Emerging Technologies",
    desc: "Explore technologies and create practical solutions to real-world problems.",
    img: "/verticals/tech.jpg",
  },
  {
    title: "Digital Development",
    kw: "Full-stack Web • Mobile Apps • UI/UX • Cloud • APIs • Databases • Cybersecurity",
    desc: "Design, build and secure useful digital products and platforms.",
    img: "/verticals/digital.jpg",
  },
  {
    title: "Learning & Skill Development",
    kw: "Hands-on workshops • Online and offline sessions • Expert lectures • Institutional training",
    desc: "Make emerging technologies accessible through practical, hands-on learning.",
    img: "/verticals/learning.jpg",
  },
  {
    title: "Career & Professional Development",
    kw: "Career roadmaps • Interview preparation • Technical guidance • Project mentoring",
    desc: "Help learners and professionals identify pathways and build job-relevant skills.",
    img: "/verticals/career.jpg",
  },
  {
    title: "Startup & Entrepreneurship",
    kw: "Idea presentations • Business models • Product development • Innovation challenges",
    desc: "Help promising ideas progress from concept to prototype and potential venture.",
    img: "/verticals/startup.jpg",
  },
  {
    title: "Community & Industry Connect",
    kw: "Expert networking • Institutional partnerships • Sponsorships • Events • Social media",
    desc: "Build an active ecosystem connecting learners, experts, institutions and industry.",
    img: "/verticals/community.jpg",
  },
];

const AUDIENCE_PATHS = [
  {
    id: "students",
    label: "Students & Learners",
    headline: "Move beyond textbook theory into real engineering.",
    summary:
      "Build deployable IoT, AI, robotics, and full-stack projects with direct mentor feedback and career roadmaps.",
    outcomes: [
      "Hands-on hardware & software lab sprints",
      "Portfolio-ready capstone prototypes & GitHub codebases",
      "1-on-1 career guidance, resume & technical interview prep",
    ],
    ctaLabel: "Explore Student Tracks",
    interest: "Student Bootcamp / Career Guidance",
  },
  {
    id: "colleges",
    label: "Colleges & Institutions",
    headline: "Upgrade campus labs and industry readiness.",
    summary:
      "Partner with ARVYON for customized bootcamps, faculty development programs, innovation challenges, and Centers of Excellence.",
    outcomes: [
      "Turnkey 2-to-5 day IoT, Robotics, AI & Cybersecurity workshops",
      "Annual hackathon, project expo & MOU ecosystem support",
      "Industry speaker series & student startup incubation cells",
    ],
    ctaLabel: "Book a Campus Workshop",
    interest: "Institutional Workshop / Bootcamp",
  },
  {
    id: "startups",
    label: "Startups & Businesses",
    headline: "Ship secure digital products and working hardware MVPs.",
    summary:
      "Engage ARVYON Digital, Tech, and Innovate to design, prototype, secure, and scale your next product.",
    outcomes: [
      "Full-stack web, mobile app & cloud platform engineering",
      "Rapid PCB, embedded firmware & 3D-printed R&D prototypes",
      "Security audits, technical consulting & MVP launch sprints",
    ],
    ctaLabel: "Start a Product Sprint",
    interest: "Product / Web / App Development",
  },
];

const FLAGSHIP_PROGRAMS = [
  {
    badge: "3-Day Hands-On Lab",
    title: "IoT & Edge AI Bootcamp",
    division: "ARVYON Tech × Academy",
    desc: "Build end-to-end sensor-to-cloud hardware nodes using ESP32, MQTT telemetry, and real-time computer vision.",
    highlights: ["ESP32 & Sensor Integration", "Live Cloud Dashboard", "Edge AI Inference"],
    interest: "IoT & Edge AI Bootcamp",
  },
  {
    badge: "4-Week Build Sprint",
    title: "Full-Stack & Product Engineering",
    division: "ARVYON Digital",
    desc: "Architect, build, secure, and deploy a production-grade Next.js web application with modern APIs and authentication.",
    highlights: ["Next.js & REST APIs", "Database & Cloud Hosting", "Security Hardening"],
    interest: "Full-Stack Product Engineering Sprint",
  },
  {
    badge: "6-Week Venture Track",
    title: "Zero-to-One Prototype & R&D Lab",
    division: "ARVYON Innovate × Ventures",
    desc: "Take a raw idea through rapid 3D/PCB prototyping, user validation, business modeling, and investor-ready pitch prep.",
    highlights: ["3D Printing & PCB PoC", "Lean Business Model", "Founder Pitch Mentoring"],
    interest: "Zero-to-One Prototype & Venture Lab",
  },
];

const IMPACT_METRICS = [
  { value: "06", label: "Connected Divisions", sub: "From R&D labs to venture launch" },
  { value: "360°", label: "Learn → Build → Launch", sub: "End-to-end execution framework" },
  { value: "100%", label: "Hands-On Outcomes", sub: "Working prototypes & live deployments" },
  { value: "24/7", label: "Builder Ecosystem", sub: "Students, mentors, colleges & startups" },
];

const ECOSYSTEM_STACK = [
  "IoT & Edge Hardware",
  "AI / ML & Computer Vision",
  "Robotics & Embedded C",
  "Next.js & Full-Stack Web",
  "Mobile & Cloud APIs",
  "Cybersecurity & Audits",
  "3D Printing & Rapid PCB",
];

const STEPS = [
  {
    title: "Choose a focused audience",
    desc: "For example: engineering students, colleges or early-career professionals.",
  },
  {
    title: "Select one flagship program",
    desc: "For example: an IoT + AI hands-on workshop or a project-building bootcamp.",
  },
  {
    title: "Define the offer",
    desc: "Set learning outcomes, duration, delivery mode, resources and pricing.",
  },
  {
    title: "Build partnerships",
    desc: "Invite an expert, approach an institution and identify relevant sponsors.",
  },
  {
    title: "Measure and improve",
    desc: "Collect participant feedback, document outcomes and refine the next program.",
  },
];

const ABOUT_WORDS =
  "ARVYON is more than a training institute. We build an ecosystem where people learn, create, collaborate and turn ideas into real-world solutions.".split(
    " "
  );

const MARQUEE_TEXT =
  "IoT & AI • Development • Learning • Innovation • Entrepreneurship • Community • ";

const LOGO_SRC = "/logo.png";

const INTEREST_OPTIONS = [
  "Product / Web / App Development",
  "IoT & Edge AI Bootcamp",
  "Full-Stack Product Engineering Sprint",
  "Zero-to-One Prototype & Venture Lab",
  "Institutional Workshop / Bootcamp",
  "Student Bootcamp / Career Guidance",
  "Startup Mentoring / ARVYON Ventures",
  "Cybersecurity Audit / Training",
  "Sponsorship / Community Partnership",
];

// Opens Gmail compose directly in a new tab with pre-filled details
function buildGmailComposeUrl({ subject = "", body = "" } = {}) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "arvyon.global@gmail.com",
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeAudience, setActiveAudience] = useState("students");
  const [bannerVisible, setBannerVisible] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [activeDivIdx, setActiveDivIdx] = useState(-1);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");

  // Modals state
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    organization: "",
    interest: "",
    message: "",
  });
  const [customInterest, setCustomInterest] = useState("");
  const [inquiryStatus, setInquiryStatus] = useState("idle");

  // Refs
  const cursorRef = useRef(null);
  const aboutRef = useRef(null);
  const railRef = useRef(null);
  const isRailPausedRef = useRef(false);
  const panelRefs = useRef([]);
  const panelBigRefs = useRef([]);
  const footerBannerRef = useRef(null);

  const isCustomInterest = inquiryForm.interest === "Other";
  const resolvedInterest = isCustomInterest
    ? customInterest.trim() || "Other Inquiry"
    : inquiryForm.interest || "General Inquiry";

  // Continuous auto-slide for Verticals rail (pauses ONLY when hovering over .rail cards/tabs)
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let rafId;
    let exactScroll = rail.scrollLeft;
    const speed = 0.75;

    const step = () => {
      if (!isRailPausedRef.current) {
        if (Math.abs(rail.scrollLeft - exactScroll) > 3) {
          exactScroll = rail.scrollLeft;
        }

        exactScroll += speed;

        if (exactScroll + rail.clientWidth >= rail.scrollWidth - 2) {
          exactScroll = 0;
        }

        rail.scrollLeft = exactScroll;
      } else {
        exactScroll = rail.scrollLeft;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Hero card 5-second auto-advance
  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % DIVISIONS.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [slideIdx]);

  // Scroll-driven navbar visibility, about word reveal, active division dot & parallax
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setNavVisible(scrollTop < window.innerHeight * 0.55);

      if (aboutRef.current) {
        const r = aboutRef.current.getBoundingClientRect();
        const progress = Math.min(
          1,
          Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35))
        );
        const spans = aboutRef.current.children;
        for (let i = 0; i < spans.length; i++) {
          spans[i].classList.toggle("on", i / spans.length < progress);
        }
      }

      let foundDiv = -1;
      panelRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        const rect = panel.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
          foundDiv = idx;
        }
      });
      setActiveDivIdx(foundDiv);

      panelBigRefs.current.forEach((el) => {
        if (!el || !el.parentElement) return;
        const t = el.parentElement.getBoundingClientRect().top;
        el.style.transform = `translateX(${(t / window.innerHeight) * -24 - 8}vw)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Scroll-triggered reveal animation for the footer banner
  useEffect(() => {
    const el = footerBannerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBannerVisible(true);
        } else if (entry.boundingClientRect.top > 0) {
          setBannerVisible(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedDivision(null);
        setInquiryOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Custom high-contrast black cursor
  useEffect(() => {
    const cur = cursorRef.current;
    if (!cur) return;

    const onMove = (e) => {
      cur.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
      cur.style.opacity = "1";
    };

    const onLeave = () => {
      cur.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const openInquiryWithInterest = (interest = "") => {
    setSelectedDivision(null);
    setInquiryStatus("idle");
    if (!interest) {
      setInquiryForm((prev) => ({ ...prev, interest: "" }));
      setCustomInterest("");
    } else if (INTEREST_OPTIONS.includes(interest)) {
      setInquiryForm((prev) => ({ ...prev, interest }));
      setCustomInterest("");
    } else {
      setInquiryForm((prev) => ({ ...prev, interest: "Other" }));
      setCustomInterest(interest);
    }
    setInquiryOpen(true);
  };

  const getPrefilledGmailUrl = () =>
    buildGmailComposeUrl({
      subject: `ARVYON Inquiry — ${resolvedInterest}`,
      body: `Name: ${inquiryForm.name}\nEmail: ${inquiryForm.email}\nOrganization / College: ${
        inquiryForm.organization || "N/A"
      }\nArea of Interest: ${resolvedInterest}\n\nProject / Message:\n${inquiryForm.message}`,
    });

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryStatus("loading");

    if (WEB3FORMS_KEY) {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `ARVYON Inquiry: ${resolvedInterest}`,
            ...inquiryForm,
            interest: resolvedInterest,
          }),
        });
        setInquiryStatus("success");
        return;
      } catch {
        // Fallback to opening Gmail directly below
      }
    }

    window.open(getPrefilledGmailUrl(), "_blank", "noopener,noreferrer");
    setInquiryStatus("success");
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("loading");

    if (WEB3FORMS_KEY) {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: "New ARVYON Newsletter Subscriber",
            email: newsletterEmail,
          }),
        });
      } catch {
        // Ignore network error and confirm locally
      }
    }

    setNewsletterStatus("success");
    setNewsletterEmail("");
  };

  const currentDivision = DIVISIONS[slideIdx];
  const currentAudience =
    AUDIENCE_PATHS.find((item) => item.id === activeAudience) || AUDIENCE_PATHS[0];

  return (
    <>
      <div className="cur" ref={cursorRef} />

      {/* TOP HERO NAVBAR */}
   <nav className={navVisible ? "" : "nav-hidden"}>
  <a href="#top" className="nav-brand">
    ARVYON
  </a>
  <span className="nav-sep" aria-hidden="true" />
  <a href="#about">Home</a>
  <a href="#about">About</a>
  <a href="#divisions">Divisions</a>
  <a href="#verticals">Verticals</a>
  <a href="#programs">Programs</a>
  <a href="#process">Process</a>
  <button
    type="button"
    className="nav-cta"
    onClick={() => openInquiryWithInterest("")}
  >
    Start a Project
  </button>
</nav>

      {/* FLOATING QUICK-ACTION BAR (VISIBLE ON SCROLL) */}
      <div className={`quick-dock${!navVisible ? " is-shown" : ""}`}>
        <a href="#top" aria-label="Back to top">
          ARVYON
        </a>
        <span className="dock-sep" />
        <a href="#divisions">Divisions</a>
        <a href="#programs">Programs</a>
        <button
          type="button"
          className="dock-btn"
          onClick={() => openInquiryWithInterest("")}
        >
          Inquire →
        </button>
      </div>

      {/* ACTIVE DIVISION SIDE DOTS */}
      <div
        className={`div-dots${activeDivIdx >= 0 ? " is-shown" : ""}`}
        aria-label="Division navigation"
      >
        {DIVISIONS.map((d, idx) => (
          <button
            key={d.name}
            type="button"
            className={`div-dot${activeDivIdx === idx ? " active" : ""}`}
            aria-label={`Jump to ${d.name}`}
            title={d.name}
            onClick={() => panelRefs.current[idx]?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>0{idx + 1}</span>
          </button>
        ))}
      </div>

      {/* HERO */}
      <header className="hero dk" id="top">
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="hero-brand">
          <span className="hero-eyebrow">
            <i className="live-dot" /> Technology • Innovation • Ventures
          </span>
          <h1 className="serif">ARVYON</h1>
          <div className="hero-divider" aria-hidden="true" />
          <p className="hero-sub">Build Beyond Boundaries.</p>
          <span className="hero-pillars">
            IoT &amp; AI • Full-Stack Engineering • Academy • Startup Incubation
          </span>

          <div className="hero-actions">
            <button
              type="button"
              className="btn solid hero-primary-btn"
              onClick={() => openInquiryWithInterest("")}
            >
              Start a Project
            </button>
            <a href="#divisions" className="btn hero-ghost-btn">
              Explore 6 Divisions ↓
            </a>
          </div>
        </div>

        {/* Bottom-Left Smooth-Scroll Ecosystem Pill */}
        <button
          type="button"
          className="hero-scroll-cue"
          aria-label="Discover the Ecosystem — Scroll to explore ARVYON"
          onClick={() => {
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="scroll-mouse" aria-hidden="true">
            <i />
          </span>
          <div>
            <strong>Discover the Ecosystem</strong>
            <small>Scroll to explore ARVYON</small>
          </div>
        </button>

        {/* Bottom-Right Interactive Division Preview Card */}
        <div className="card">
          <div className="bar">
            <i key={slideIdx} />
          </div>
          <div className="top">
            <span>
              0{slideIdx + 1}/0{DIVISIONS.length} • LIVE DIVISION
            </span>
            <span>
              <button
                type="button"
                aria-label="Previous"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + DIVISIONS.length) % DIVISIONS.length)
                }
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setSlideIdx((prev) => (prev + 1) % DIVISIONS.length)}
              >
                →
              </button>
            </span>
          </div>
          <h3>{currentDivision.name}</h3>
          <p>
            {currentDivision.tags}
            <br />
            {currentDivision.desc}
          </p>
          <button
            type="button"
            className="card-explore-link"
            onClick={() => setSelectedDivision(currentDivision)}
          >
            Explore {currentDivision.name.replace("ARVYON ", "")} →
          </button>
        </div>
      </header>

      {/* ABOUT */}
      <section className="about dk" id="about">
        <div>
          <div className="logo">
            <img src={LOGO_SRC} alt="ARVYON – Technology, Innovation, Ventures" />
          </div>
          <a className="btn" href="#divisions">
            Our divisions
          </a>
        </div>
        <div>
          <p id="ab" ref={aboutRef}>
            {ABOUT_WORDS.map((word, idx) => (
              <span key={idx}>{word} </span>
            ))}
          </p>
          <p className="sub">
            We connect students, professionals, institutions, industry experts, developers,
            innovators and entrepreneurs through hands-on learning, mentoring, expert sessions,
            partnerships, development and community.
          </p>
        </div>
      </section>

      {/* IMPACT METRICS, ECOSYSTEM STACK & AUDIENCE PATH SWITCHER */}
      <section className="trust-strip dk" aria-label="Ecosystem Impact and Audience Paths">
        <div className="metrics-grid">
          {IMPACT_METRICS.map((m) => (
            <div className="metric-card" key={m.label}>
              <strong className="serif">{m.value}</strong>
              <span>{m.label}</span>
              <small>{m.sub}</small>
            </div>
          ))}
        </div>

        {/* Interactive Audience Switcher */}
        <div className="audience-panel">
          <div className="audience-header">
            <span className="stack-label">FIND YOUR PATH</span>
            <div className="audience-tabs" role="tablist" aria-label="Select your role">
              {AUDIENCE_PATHS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeAudience === tab.id}
                  className={`audience-tab${activeAudience === tab.id ? " is-active" : ""}`}
                  onClick={() => setActiveAudience(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="audience-body">
            <div>
              <h3 className="serif">{currentAudience.headline}</h3>
              <p>{currentAudience.summary}</p>
              <button
                type="button"
                className="btn solid"
                onClick={() => openInquiryWithInterest(currentAudience.interest)}
              >
                {currentAudience.ctaLabel} →
              </button>
            </div>
            <ul className="audience-outcomes">
              {currentAudience.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="stack-bar">
          <span className="stack-label">CORE DOMAINS</span>
          <div className="stack-pills">
            {ECOSYSTEM_STACK.map((item) => (
              <span key={item} className="stack-pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DIVISIONS PARALLAX PANELS */}
      {DIVISIONS.map((v, i) => (
        <section
          key={v.name}
          className="pn"
          id={i === 0 ? "divisions" : undefined}
          ref={(el) => {
            panelRefs.current[i] = el;
          }}
          style={{ "--c1": v.c1, "--c2": v.c2 }}
        >
          <div
            className="big serif"
            ref={(el) => {
              panelBigRefs.current[i] = el;
            }}
          >
            {`${v.name} \u00A0 `.repeat(3)}
          </div>
          <div
            className="pic"
            role="button"
            tabIndex={0}
            aria-label={`View details for ${v.name}`}
            onClick={() => setSelectedDivision(v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedDivision(v);
              }
            }}
          >
            {v.img && (
              <img
                src={v.img}
                alt={v.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
            <span className="pic-badge">Click to explore →</span>
            <b>{v.name.replace("ARVYON ", "")}</b>
          </div>
          <div className="meta">
            <div>
              <h3>{v.name}</h3>
              <p>{v.desc}</p>
            </div>
            <div className="meta-right">
              <span>{v.tags}</span>
              <button
                type="button"
                className="meta-link"
                onClick={() => setSelectedDivision(v)}
              >
                Scope &amp; Deliverables →
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* VERTICALS RAIL (Pauses ONLY when cursor enters .rail cards/tabs) */}
      <section className="sv lt" id="verticals">
        <div className="hd">
          <h2>What we do</h2>
          <p>
            Six connected verticals, from technology and development to learning, careers, startups
            and community.
          </p>
          <div className="ar">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => railRef.current?.scrollBy({ left: -600, behavior: "smooth" })}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => railRef.current?.scrollBy({ left: 600, behavior: "smooth" })}
            >
              →
            </button>
          </div>
        </div>
        <div
          className="rail"
          ref={railRef}
          onMouseEnter={() => {
            isRailPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isRailPausedRef.current = false;
          }}
          onTouchStart={() => {
            isRailPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isRailPausedRef.current = false;
          }}
        >
          {VERTICALS.map((w, i) => (
            <article className="sc" key={w.title}>
              <div>
                <small>What we offer</small>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <p className="kw">{w.kw}</p>
              </div>
              <div className="vis">
                {w.img && (
                  <img
                    src={w.img}
                    alt={w.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <em>Vertical 0{i + 1}</em>
                <b>0{i + 1}</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FLAGSHIP PROGRAMS & COHORTS */}
      <section className="programs-sec lt" id="programs">
        <div className="programs-hd">
          <div>
            <span className="stack-label">FLAGSHIP TRACKS</span>
            <h2 className="serif">Programs built for tangible output.</h2>
          </div>
          <p>
            Structured bootcamps, institutional workshops, and R&amp;D sprints designed to take
            builders from concept to working deployment.
          </p>
        </div>

        <div className="programs-grid">
          {FLAGSHIP_PROGRAMS.map((prog) => (
            <article className="program-card" key={prog.title}>
              <div className="program-top">
                <span className="program-badge">{prog.badge}</span>
                <small>{prog.division}</small>
              </div>
              <h3>{prog.title}</h3>
              <p>{prog.desc}</p>
              <div className="program-tags">
                {prog.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button
                type="button"
                className="btn solid"
                onClick={() => openInquiryWithInterest(prog.interest)}
              >
                Request Syllabus / Book →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS ACCORDION */}
      <section className="pr dk" id="process">
        <h2>A practical way to get started.</h2>
        <div>
          {STEPS.map((s, i) => (
            <div className={`ps${activeStep === i ? " on" : ""}`} key={s.title}>
              <button type="button" onClick={() => setActiveStep(i)}>
                <small>00{i + 1}</small>
                <span>{s.title}</span>
              </button>
              <div>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mq" aria-hidden="true">
        <div>
          <span>{MARQUEE_TEXT.repeat(3)}</span>
          <span>{MARQUEE_TEXT.repeat(3)}</span>
        </div>
      </div>

      {/* PILLARS */}
      <section className="bel dk">
        <h2>What ARVYON stands for.</h2>
        <div className="bc" style={{ top: "12vh" }}>
          <p>Technology creates solutions. We build useful technical solutions and digital products.</p>
          <div>
            <strong>Technology</strong>
            <small>IoT • AI • Robotics • Web • Apps</small>
          </div>
        </div>
        <div className="bc" style={{ top: "calc(12vh + 28px)" }}>
          <p>Innovation creates possibilities. We explore ideas, solve problems and develop prototypes.</p>
          <div>
            <strong>Innovation</strong>
            <small>Projects • Prototypes • Product R&amp;D</small>
          </div>
        </div>
        <div className="bc" style={{ top: "calc(12vh + 56px)" }}>
          <p>Ventures turn possibilities into opportunities, products and potential startups.</p>
          <div>
            <strong>Ventures</strong>
            <small>Business ideas • Startup mentoring • Partnerships</small>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="fq lt">
        <div>
          <h2>Your questions, answered.</h2>
          <details open>
            <summary>Who is ARVYON for?</summary>
            <p>
              Students, working professionals, institutions, startups and companies. We start with a
              focused audience, such as engineering students, colleges or early-career professionals.
            </p>
          </details>
          <details>
            <summary>How do programs work?</summary>
            <p>
              Every program follows Learn, Build, Connect: workshops and expert talks, then project
              mentoring and prototypes, then partnerships, events and the startup ecosystem. Each
              has clear outcomes and a feedback loop.
            </p>
          </details>
          <details>
            <summary>Do you offer cybersecurity?</summary>
            <p>
              Yes. ARVYON Secure covers secure software practices, security audits and testing, and
              cybersecurity workshops, ethical hacking labs and awareness programs.
            </p>
          </details>
          <details>
            <summary>Can we run a workshop or training with you?</summary>
            <p>
              Yes. We offer institutional workshops, corporate training, technical bootcamps and
              customized packages for teams and organizations.
            </p>
          </details>
          <details>
            <summary>Do you build products for clients?</summary>
            <p>
              We take on web, mobile app and software development, prototyping, product design
              support and technical consulting.
            </p>
          </details>
        </div>
        <aside>
          <p>Still looking for answers or need a good chat?</p>
          <button
            type="button"
            className="btn solid"
            onClick={() => openInquiryWithInterest("")}
          >
            Contact us
          </button>
        </aside>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <h2>
          Great work
          <br />
          starts here.
        </h2>
        <button
          type="button"
          className="btn"
          onClick={() => openInquiryWithInterest("")}
        >
          Start a project
        </button>
        <div className="stats">
          <span>Technology • Innovation • Ventures</span>
          <span>Learn. Develop. Innovate. Transform.</span>
          <span>Let’s build something meaningful, together</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lt">
        <div className="fg">
          <div>
            <h3>Stay in the loop.</h3>
            <p style={{ color: "#475569", marginTop: "8px" }}>
              Get the latest workshops, R&amp;D updates, and insights in your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                className="in"
                placeholder="name@email.com"
                aria-label="Email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus !== "idle") setNewsletterStatus("idle");
                }}
                required
              />
              <button type="submit" className="btn solid" disabled={newsletterStatus === "loading"}>
                {newsletterStatus === "loading"
                  ? "Subscribing..."
                  : newsletterStatus === "success"
                  ? "Subscribed — Thank you!"
                  : "Subscribe"}
              </button>
              {newsletterStatus === "error" && (
                <p style={{ color: "#dc2626", fontSize: "13px", marginTop: "8px" }}>
                  Please enter a valid email address.
                </p>
              )}
            </form>
          </div>

          <ul>
            <li>
              <a href="#top">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#divisions">Divisions</a>
            </li>
            <li>
              <a href="#verticals">Verticals</a>
            </li>
            <li>
              <a href="#programs">Programs</a>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openInquiryWithInterest("")}
              >
                Contact
              </button>
            </li>
          </ul>

          <div className="fl">
            <p style={{ fontWeight: 600, color: "#0f172a" }}>Mumbai, Maharashtra, India</p>
            <p className="ct">
              <a
                href={buildGmailComposeUrl({ subject: "Hello ARVYON" })}
                target="_blank"
                rel="noopener noreferrer"
              >
                arvyon.global@gmail.com
              </a>
            </p>
            <div className="social-links">
              <a
                href="https://github.com/arvyon-global"
                target="_blank"
                rel="noreferrer"
                aria-label="ARVYON GitHub"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ARVYON LinkedIn"
              >
                LinkedIn
              </a>
              <span>•</span>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openInquiryWithInterest("Institutional Workshop / Bootcamp")}
              >
                Book a Workshop
              </button>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} ARVYON Global. All rights reserved.</span>
          <span>Technology • Innovation • Ventures</span>
        </div>

        <div
          ref={footerBannerRef}
          className={`footer-banner${bannerVisible ? " is-visible" : ""}`}
        >
          <img
            src="/card.jpeg"
            alt="ARVYON – Technology, Innovation, Ventures. Build Beyond Boundaries."
          />
        </div>
      </footer>

      {/* DIVISION DETAIL MODAL */}
      {selectedDivision && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="div-modal-title"
          onClick={() => setSelectedDivision(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={() => setSelectedDivision(null)}
            >
              ✕
            </button>
            <span className="modal-eyebrow">{selectedDivision.tags}</span>
            <h3 id="div-modal-title" className="serif">
              {selectedDivision.name}
            </h3>
            <p className="modal-desc">{selectedDivision.desc}</p>

            <div className="modal-section">
              <h4>Key Deliverables &amp; Programs</h4>
              <ul>
                {selectedDivision.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-ideal">
              <strong>Ideal for:</strong> {selectedDivision.idealFor}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn solid"
                onClick={() => openInquiryWithInterest(selectedDivision.name)}
              >
                Start with {selectedDivision.name} →
              </button>
              <button
                type="button"
                className="btn modal-secondary-btn"
                onClick={() => setSelectedDivision(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT & PARTNERSHIP INQUIRY MODAL */}
      {inquiryOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inq-modal-title"
          onClick={() => setInquiryOpen(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={() => setInquiryOpen(false)}
            >
              ✕
            </button>
            <span className="modal-eyebrow">Collaborate with ARVYON</span>
            <h3 id="inq-modal-title" className="serif">
              Start a Project or Program
            </h3>
            <p className="modal-desc">
              Tell us what you are building or planning. We respond within 24 hours.
            </p>

            {inquiryStatus === "success" ? (
              <div className="inquiry-success">
                <h4>Thank you, {inquiryForm.name || "builder"}!</h4>
                <p>
                  Gmail has been opened with your message addressed to{" "}
                  <strong>arvyon.global@gmail.com</strong>. Simply click <strong>Send</strong> in
                  Gmail to finish.
                </p>
                <div className="modal-actions">
                  <a
                    className="btn solid"
                    href={getPrefilledGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Gmail Again →
                  </a>
                  <button
                    type="button"
                    className="btn modal-secondary-btn"
                    onClick={() => setInquiryOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleInquirySubmit}>
                <div className="form-row">
                  <label>
                    Your Name *
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Email Address *
                    <input
                      type="email"
                      required
                      placeholder="you@organization.com"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    College / Company / Startup
                    <input
                      type="text"
                      placeholder="Organization or institution"
                      value={inquiryForm.organization}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, organization: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Area of Interest *
                    <select
                      required
                      value={inquiryForm.interest}
                      onChange={(e) => {
                        setInquiryForm({ ...inquiryForm, interest: e.target.value });
                        if (e.target.value !== "Other") setCustomInterest("");
                      }}
                    >
                      <option value="" disabled hidden />
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="Other">Other (Write your own)</option>
                    </select>
                  </label>
                </div>

                {isCustomInterest && (
                  <label>
                    Specify Your Area of Interest *
                    <input
                      type="text"
                      required
                      autoFocus
                      placeholder="Write your topic, service, or collaboration idea..."
                      value={customInterest}
                      onChange={(e) => setCustomInterest(e.target.value)}
                    />
                  </label>
                )}

                <label>
                  Brief Overview *
                  <textarea
                    rows={3}
                    required
                    placeholder="Share your goals, timeline, or audience size..."
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                  />
                </label>

                <div className="modal-actions">
                  <button
                    type="submit"
                    className="btn solid"
                    disabled={inquiryStatus === "loading"}
                  >
                    {inquiryStatus === "loading" ? "Opening Gmail..." : "Send via Gmail →"}
                  </button>
                  <a
                    className="btn modal-secondary-btn"
                    href={getPrefilledGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Direct Mail (Gmail)
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}