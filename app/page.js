"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { submitInquiry, subscribeToNewsletter } from "../lib/api";

// Form submissions use same-origin backend routes; provider credentials stay server-side.
// Form submissions go through same-origin backend routes. Never expose provider keys here.

const DIVISIONS = [
  {
    name: "ARVYON Tech",
    tags: "IoT • AI • Robotics ",
    desc: "ARVYON Tech helps teams turn physical ideas into working systems. We design sensor nodes, connect devices to dashboards, test edge AI models, and build robotics prototypes that can be demonstrated outside a slide deck.",
    c1: "#2f6bff",
    c2: "#0b1a5c",
    img: "/divisions/tech.jpg",
    deliverables: [
      "Custom IoT sensor nodes, edge computing & telemetry dashboards",
      "Applied AI/ML models, computer vision & autonomous robotics",
      "Security audits, vulnerability assessments & secure architecture",
    ],
    idealFor: "R&D teams, engineering labs, campuses, and companies with a practical problem to solve",
  },
  {
    name: "ARVYON Digital",
    tags: "Web • Apps • Full-stack Development",
    desc: "ARVYON Digital designs and builds web platforms, mobile apps, internal tools, and APIs. We work from the first user flow through development, testing, deployment, and the security checks needed before real users depend on the product.",
    c1: "#7a3cff",
    c2: "#1a0b4d",
    img: "/divisions/digital.jpg",
    deliverables: [
      "High-performance Next.js / React web platforms & SaaS applications",
      "Cross-platform mobile apps, scalable APIs & cloud deployments",
      "UI/UX design systems built for conversion and accessibility",
    ],
    idealFor: "Startups, growing businesses, institutions, and teams replacing manual work with software",
  },
  {
    name: "ARVYON Academy",
    tags: "Training • Workshops • Career Guidance",
    desc: "ARVYON Academy runs practical workshops and guided learning programs in IoT, robotics, AI, cybersecurity, and full-stack development. Learners work through examples, build projects, ask questions, and finish with work they can explain and show.",
    c1: "#ff8a1f",
    c2: "#4a1a05",
    img: "/divisions/academy.jpg",
    deliverables: [
      "IoT, Robotics, AI & Full-Stack institutional bootcamps",
      "1-on-1 career roadmaps, technical interview prep & portfolio reviews",
      "Faculty development programs & industry-aligned lab curricula",
    ],
    idealFor: "Colleges, universities, students, and early-career engineers",
  },
  {
    name: "ARVYON Innovate",
    tags: "Projects • Prototypes • Product R&D",
    desc: "ARVYON Innovate helps turn an idea, sketch, or college project into a working prototype. We support electronics, firmware, PCB work, 3D printing, software, testing, and the changes that usually appear after the first real demonstration.",
    c1: "#12b5a6",
    c2: "#042a2e",
    img: "/divisions/innovate.jpg",
    deliverables: [
      "Rapid hardware & PCB prototyping, 3D-printed enclosures & firmware",
      "Proof-of-concept (PoC) validation & functional MVP engineering",
      "Guided capstone & hackathon mentorship from concept to demo",
    ],
    idealFor: "Student innovators, inventors, hardware teams, and early product groups",
  },
  {
    name: "ARVYON Ventures",
    tags: "Business Ideas • Startup Mentoring",
    desc: "ARVYON Ventures works with early founders who are still shaping the idea. We help clarify the customer problem, choose a realistic first version, plan the build, test assumptions, prepare a simple business model, and decide whether the next step is worth taking.",
    c1: "#d63a8a",
    c2: "#3a0b2a",
    img: "/divisions/ventures.jpg",
    deliverables: [
      "Zero-to-one product strategy, lean business model & GTM planning",
      "Technical co-building & MVP launch support for early founders",
      "Pitch deck refinement & ecosystem introductions",
    ],
    idealFor: "Student founders, first-time entrepreneurs, and early-stage startups",
  },
  {
    name: "ARVYON Community",
    tags: "Events • Experts • Networking",
    desc: "ARVYON Community brings students, developers, mentors, colleges, startups, and industry teams together through talks, meetups, challenges, project showcases, and partnerships. The goal is to create useful connections that lead to learning, collaboration, and real opportunities.",
    c1: "#4aa3ff",
    c2: "#0a1f3d",
    img: "/divisions/community.jpg",
    deliverables: [
      "Expert tech talks, innovation challenges & builder meetups",
      "Institutional MOUs, industry sponsorships & collaborative events",
      "Peer-to-peer developer & maker network across campuses",
    ],
    idealFor: "College chapters, mentors, sponsors, and technology communities",
  },
];

const VERTICALS = [
  {
    title: "Technology & Innovation",
    kw: "IoT • Robotics • AI/ML • Electronics • Embedded Systems • 3D Printing • Emerging Technologies",
    desc: "We work with sensors, microcontrollers, robotics, computer vision, and edge AI to build physical systems that can be tested in the field.",
    img: "/verticals/tech.jpg",
  },
  {
    title: "Digital Development",
    kw: "Full-stack Web • Mobile Apps • UI/UX • Cloud • APIs • Databases • Cybersecurity",
    desc: "We design and build web apps, mobile products, dashboards, APIs, and cloud services with attention to usability, performance, accessibility, and security.",
    img: "/verticals/digital.jpg",
  },
  {
    title: "Learning & Skill Development",
    kw: "workshops • Online sessions • Expert lectures • Institutional training",
    desc: "Our workshops turn technical topics into guided practice. Learners follow a clear path, build a project, get feedback, and leave with a better understanding of how the tools work.",
    img: "/verticals/learning.jpg",
  },
  {
    title: "Career & Professional Development",
    kw: "Career roadmaps • Interview preparation • Technical guidance • Project mentoring",
    desc: "We help students and early-career professionals choose a direction, plan the skills they need, improve their portfolios, prepare for interviews, and make better decisions about their next role.",
    img: "/verticals/career.jpg",
  },
  {
    title: "Startup & Entrepreneurship",
    kw: "Idea presentations • Business models • Product development • Innovation challenges",
    desc: "We help founders and student teams test an idea, build a first version, speak with potential users, and understand the product and business decisions that come before growth.",
    img: "/verticals/startup.jpg",
  },
  {
    title: "Community & Industry Connect",
    kw: "Expert networking • Institutional partnerships • Sponsorships • Events • Social media",
    desc: "We organize talks, meetups, challenges, showcases, institutional partnerships, and mentor connections that help people learn from one another and find practical opportunities.",
    img: "/verticals/community.jpg",
  },
];

const AUDIENCE_PATHS = [
  {
    id: "students",
    label: "Students & Learners",
    headline: "Build something you can put in a portfolio.",
    summary:
      "Work on IoT, AI, robotics, or full-stack projects with feedback from people who build these systems.",
    outcomes: [
      "Hardware & software lab sprints",
      "Portfolio-ready capstone prototypes & GitHub codebases",
      "1-on-1 career guidance, resume & technical interview prep",
    ],
    ctaLabel: "Explore Student Tracks",
    interest: "Student Bootcamp / Career Guidance",
  },
  {
    id: "colleges",
    label: "Colleges & Institutions",
    headline: "Give students a better reason to use the lab.",
    summary:
      "We run focused workshops, faculty sessions, project showcases, and innovation programs around your campus goals.",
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
    headline: "Get a useful first version out of your head and into the hands of users.",
    summary:
      "Bring us a product problem, a rough brief, or a prototype. We help you decide what to build next and build it well.",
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
    badge: "3-Day Lab",
    title: "Build a Connected Device",
    division: "ARVYON Tech × Academy",
    desc: "Make a small sensor device, send its readings to a dashboard, and see the whole system working.",
    highlights: ["Sensors and ESP32", "A live dashboard", "Basic edge AI"],
    interest: "IoT & Edge AI Bootcamp",
  },
  {
    badge: "4-Week Build Sprint",
    title: "Build and Ship a Web Product",
    division: "ARVYON Digital",
    desc: "Turn a product idea into a deployed app, with a sensible data model, login, testing, and security basics.",
    highlights: ["Next.js and APIs", "Database and hosting", "Security basics"],
    interest: "Full-Stack Product Engineering Sprint",
  },
  {
    badge: "6-Week Venture Track",
    title: "From Rough Idea to Prototype",
    division: "ARVYON Innovate × Ventures",
    desc: "Make a first version, show it to real people, and decide what is worth building next.",
    highlights: ["3D printing and PCB", "User feedback", "A simple business plan"],
    interest: "Zero-to-One Prototype & Venture Lab",
  },
];
const PROJECT_CATEGORIES = ["All", "IoT & Hardware", "AI & Robotics", "Web & Apps"];

const PROJECTS = [
  {
    id: "energy-grid",
    category: "IoT & Hardware",
    badge: "Prototype",
    title: "Smart Campus Energy & Telemetry Grid",
    unit: "ARVYON Tech × Innovate",
    desc: "A set of ESP32 nodes tracks campus power use and sends the readings to a dashboard for quick checks and alerts.",
    metrics: "99.4% Uptime • 18% Peak Load Reduction",
    stack: ["ESP32", "MQTT", "InfluxDB", "Next.js"],
    img: "/divisions/tech.jpg",
  },
  {
    id: "autonomous-rover",
    category: "AI & Robotics",
    badge: "Robotics",
    title: "Autonomous Indoor Navigation Rover",
    unit: "ARVYON Tech",
    desc: "A small ROS rover uses a camera and a 3D-printed body to find its way around indoor obstacles.",
    metrics: "30 FPS Edge Inference • Sub-5cm Precision",
    stack: ["ROS", "OpenCV", "Embedded C", "3D Printing"],
    img: "/divisions/innovate.jpg",
  },
  {
    id: "campus-portal",
    category: "Web & Apps",
    badge: "Web platform",
    title: "ARVYON Ecosystem & Event OS",
    unit: "ARVYON Digital",
    desc: "A simple place to manage cohorts, form hackathon teams, track judging, and issue certificates.",
    metrics: "Zero-Downtime Cloud • Role-Based Auth",
    stack: ["React", "Node.js", "PostgreSQL", "Cloud"],
    img: "/divisions/digital.jpg",
  },
  {
    id: "predictive-maintenance",
    category: "AI & Robotics",
    badge: "Machine check",
    title: "Vibration & Thermal Anomaly Detector",
    unit: "ARVYON Innovate",
    desc: "A small sensor model listens for vibration and heat changes that may point to a tired motor.",
    metrics: "On-Device TinyML • <15ms Latency",
    stack: ["TinyML", "Python", "ARM Cortex", "BLE"],
    img: "/verticals/tech.jpg",
  },
  {
    id: "secure-gateway",
    category: "Web & Apps",
    badge: "Security review",
    title: "API Security Audit & Hardening Suite",
    unit: "ARVYON Digital × Tech",
    desc: "A practical review toolkit for rate limits, token handling, and common weaknesses in small web apps.",
    metrics: "OWASP Top-10 Hardened",
    stack: ["TypeScript", "Docker", "OAuth2", "Security"],
    img: "/divisions/digital.jpg",
  },
  {
    id: "smart-agri",
    category: "IoT & Hardware",
    badge: "Field test",
    title: "Long-Range Soil & Microclimate Node",
    unit: "ARVYON Tech",
    desc: "Solar-assisted field sensors report soil moisture and local conditions from places where Wi-Fi is not available.",
    metrics: "4.2 km Range • 6-Month Battery",
    stack: ["LoRaWAN", "STM32", "Solar Power", "Dashboard"],
    img: "/divisions/tech.jpg",
  },
];


const IMPACT_METRICS = [
  { value: "06", label: "Ways to get involved", sub: "Tech, digital, learning, ventures, and community" },
  { value: "360°", label: "Learn → Build → Launch", sub: "End-to-end execution framework" },
  { value: "100%", label: "Hands-on work", sub: "We learn by building and testing" },
  { value: "24/7", label: "Open network", sub: "Students, mentors, colleges, and startups" },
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
    title: "Choose who you want to help",
    desc: "Start with a specific group and the problem they need solved.",
  },
  {
    title: "Pick a useful first project",
    desc: "Choose one workshop, prototype, or product sprint that can show progress quickly.",
  },
  {
    title: "Agree on the details",
    desc: "Set the outcome, timeline, format, people involved, and budget.",
  },
  {
    title: "Bring in the right people",
    desc: "Find the mentor, institution, customer, or partner who can move the work forward.",
  },
  {
    title: "Review what happened",
    desc: "Look at the result, listen to feedback, and decide what is worth doing next.",
  },
];

const ABOUT_WORDS =
  "ARVYON is a place to learn, build, and find people who can help move an idea forward.".split(
    " "
  );

const MARQUEE_TEXT =
  "IoT & AI • Development • Learning • Innovation • Entrepreneurship • Community • ";

const LOGO_SRC = "/logo.png";

function buildGmailComposeUrl({ subject = "", body = "" } = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: "arvyon.global@gmail.com" });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function getProjectTabId(category) {
  return `project-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function moveTabFocus(event, items, currentIndex, getId, onChange) {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  const offset = event.key === "ArrowRight" ? 1 : -1;
  const nextIndex = (currentIndex + offset + items.length) % items.length;
  const nextItem = items[nextIndex];
  onChange(nextItem);
  requestAnimationFrame(() => document.getElementById(getId(nextItem))?.focus());
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeAudience, setActiveAudience] = useState("students");
  const [projectFilter, setProjectFilter] = useState("All");
  const [bannerVisible, setBannerVisible] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    interest: "Product / Web / App Development",
    message: "",
  });
  const [inquiryStatus, setInquiryStatus] = useState("idle");
  const [inquiryDelivery, setInquiryDelivery] = useState("gmail");

  const cursorRef = useRef(null);
  const aboutRef = useRef(null);
  const railRef = useRef(null);
  const isRailPausedRef = useRef(false);
  const panelRefs = useRef([]);
  const panelBigRefs = useRef([]);
  const footerBannerRef = useRef(null);
  const divisionCloseRef = useRef(null);
  const inquiryCloseRef = useRef(null);
  const lastFocusedElementRef = useRef(null);
  const scrollFrameRef = useRef(null);

// Hero card 5-second auto-advance
useEffect(() => {
  const timer = setTimeout(() => {
    setSlideIdx((prev) => (prev + 1) % DIVISIONS.length);
  }, 5000);
  return () => clearTimeout(timer);
}, [slideIdx]);

  // Slow continuous auto-slide animation for the Verticals rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let rafId;
    let lastTime = 0;
    let isRailVisible = true;
    const pixelsPerSecond = 33;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isRailVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(rail);

    const step = (time) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 0;
      lastTime = time;

      if (
        !isRailPausedRef.current &&
        isRailVisible &&
        !reduceMotion.matches &&
        document.visibilityState === "visible"
      ) {
        rail.scrollLeft += (pixelsPerSecond * elapsed) / 1000;
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) {
          rail.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
    };
  }, []);

  // Scroll-driven navbar visibility, about word reveal, active division dot & parallax
  useEffect(() => {
    const updateScrollState = () => {
      scrollFrameRef.current = null;
      const scrollTop = window.scrollY;
      const onFirstPage = scrollTop < window.innerHeight * 0.55;
      setNavVisible((previous) => (previous === onFirstPage ? previous : onFirstPage));
      if (!onFirstPage) setMobileMenuOpen(false);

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

    const handleScroll = () => {
      if (scrollFrameRef.current === null) {
        scrollFrameRef.current = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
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

  // Close modals & mobile drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedDivision(null);
        setInquiryOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedDivision && !inquiryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedDivision, inquiryOpen]);

  // Keep keyboard focus inside the open dialog and restore it when the dialog closes.
  useEffect(() => {
    const isOpen = Boolean(selectedDivision || inquiryOpen);
    if (!isOpen) {
      lastFocusedElementRef.current?.focus?.();
      lastFocusedElementRef.current = null;
      return;
    }

    lastFocusedElementRef.current = document.activeElement;
    const closeButton = inquiryOpen ? inquiryCloseRef.current : divisionCloseRef.current;
    closeButton?.focus();

    const handleTab = (event) => {
      if (event.key !== "Tab") return;

      const dialog = closeButton?.closest('[role="dialog"]');
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleTab);
    return () => document.removeEventListener("keydown", handleTab);
  }, [selectedDivision, inquiryOpen]);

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

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const openInquiryWithInterest = (interest) => {
    setSelectedDivision(null);
    setMobileMenuOpen(false);
    setInquiryStatus("idle");
    if (interest) {
      setInquiryForm((prev) => ({ ...prev, interest }));
    }
    setInquiryOpen(true);
  };

  const getPrefilledGmailUrl = () =>
    buildGmailComposeUrl({
      subject: `ARVYON Inquiry — ${inquiryForm.interest}`,
      body: `Name: ${inquiryForm.name}\nEmail: ${inquiryForm.email}\nOrganization / College: ${
        inquiryForm.organization || "N/A"
      }\nArea of Interest: ${inquiryForm.interest}\n\nProject / Message:\n${inquiryForm.message}`,
    });

  const handleInquirySubmit = async (e) => {
    e.preventDefault();

    if (
      !inquiryForm.name.trim() ||
      !isValidEmail(inquiryForm.email) ||
      !inquiryForm.message.trim()
    ) {
      setInquiryStatus("error");
      return;
    }

    setInquiryStatus("loading");

    try {
      await submitInquiry(inquiryForm);
      setInquiryDelivery("web3");
      setInquiryStatus("success");
    } catch {
      setInquiryStatus("error");
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterStatus("invalid");
      return;
    }
    setNewsletterStatus("loading");

    try {
      await subscribeToNewsletter(newsletterEmail.trim());
      setNewsletterStatus("success");
      setNewsletterEmail("");
    } catch {
      setNewsletterStatus("error");
    }
  };

 const currentDivision = DIVISIONS[slideIdx];
const currentAudience =
  AUDIENCE_PATHS.find((item) => item.id === activeAudience) || AUDIENCE_PATHS[0];

 const bentoProjects = useMemo(() => {
   const filteredProjects =
     projectFilter === "All"
       ? PROJECTS
       : PROJECTS.filter((item) => item.category === projectFilter);
   return filteredProjects.slice(0, 3);
 }, [projectFilter]);

return (
    <>
      <div className="cur" ref={cursorRef} />

      {/* PC & TABLET FULL NAVIGATION BAR */}
      <nav className={`desktop-nav${navVisible ? "" : " nav-hidden"}`}>
        <span className="nav-brand">ARVYON</span>
        <span className="nav-sep" aria-hidden="true" />
        <a href="#about">About</a>
        <a href="#divisions">Ecosystem</a>
        <a href="#verticals">Capabilities</a>
        <a href="#programs">Programs</a>
        <a href="#process">Process</a>
        
      </nav>

    {/* SMALL DEVICES THREE-LINE (HAMBURGER) MENU */}
      <div className="mobile-nav">
        <button
          type="button"
          className={`hamburger-btn${mobileMenuOpen ? " is-open" : ""}`}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#divisions" onClick={() => setMobileMenuOpen(false)}>Ecosystem</a>
            <a href="#verticals" onClick={() => setMobileMenuOpen(false)}>Capabilities</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)}>Programs</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)}>Process</a>
            <button
              type="button"
              className="btn solid mobile-drawer-cta"
              onClick={() => openInquiryWithInterest("Product / Web / App Development")}
            >
              Start a Project
            </button>
          </div>
        )}
      </div>

      {/* FLOATING QUICK-ACTION BAR (VISIBLE ON SCROLL) */}
      <div className={`quick-dock${!navVisible ? " is-shown" : ""}`}>
        <a href="#top" aria-label="Back to top">
          ARVYON
        </a>
        <span className="dock-sep" />
        <a href="#top">Home</a>
        <a href="#divisions">Ecosystem</a>
        <a href="#verticals">Capabilities</a>
        <a href="#programs">Programs</a>
        <button
          type="button"
          className="dock-btn"
          onClick={() => openInquiryWithInterest("Product / Web / App Development")}
        >
          Inquire →
        </button>
      </div>

      {/* ACTIVE DIVISION SIDE DOTS */}
      <div className={`div-dots${activeDivIdx >= 0 ? " is-shown" : ""}`} aria-label="Division navigation">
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
            <span className="eyebrow-item">
              <i className="live-dot" aria-hidden="true" />
              Technology
            </span>
            <span className="eyebrow-item">
              <i className="live-dot" aria-hidden="true" />
              Innovation
            </span>
            <span className="eyebrow-item">
              <i className="live-dot" aria-hidden="true" />
              Ventures
            </span>
          </span>

          <h1 className="serif">ARVYON</h1>
          <div className="hero-divider" aria-hidden="true" />
          <p className="hero-sub">Make the idea work.</p>
          <span className="hero-pillars">Learn • Develop • Innovate • Transform</span>
          <div className="hero-actions">
            <button
              type="button"
              className="btn hero-primary-btn"
              onClick={() => openInquiryWithInterest("Product / Web / App Development")}
            >
              Tell us what you are working on
            </button>
            <a className="btn hero-ghost-btn" href="#divisions">
              See What We Build
            </a>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll-cue"
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span className="scroll-mouse" aria-hidden="true">
            <i />
          </span>
          <span>
                <strong>See what we build</strong>
                <small>Scroll to take a look</small>
          </span>
        </button>

        <div className="card">
          <div className="bar">
            <i key={slideIdx} />
          </div>
          <div className="top">
            <span>
              0{slideIdx + 1}/0{DIVISIONS.length}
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
            View Scope &amp; Deliverables →
          </button>
        </div>
      </header>

      {/* ABOUT */}
      <section className="about dk" id="about">
      
          <div className="logo">
            <Image
              src={LOGO_SRC}
              alt="ARVYON – Technology, Innovation, Ventures"
              width={640}
              height={220}
              priority
              sizes="(max-width: 960px) 260px, 320px"
            />
          </div>

      
        <div>
          <p id="ab" ref={aboutRef}>
            {ABOUT_WORDS.map((word, idx) => (
              <span key={idx}>{word} </span>
            ))}
          </p>
          <p className="sub">
            We connect students, professionals, institutions, industry experts, developers,
            innovators and entrepreneurs through classes, project work, mentoring, and honest feedback.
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
           <span className="stack-label">WHO WE WORK WITH</span>
            <div className="audience-tabs" role="tablist" aria-label="Select your role">
              {AUDIENCE_PATHS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`audience-tab-${tab.id}`}
                  aria-controls="audience-panel-content"
                  aria-selected={activeAudience === tab.id}
                  className={`audience-tab${activeAudience === tab.id ? " is-active" : ""}`}
                  onClick={() => setActiveAudience(tab.id)}
                  onKeyDown={(event) =>
                    moveTabFocus(
                      event,
                      AUDIENCE_PATHS,
                      AUDIENCE_PATHS.findIndex((item) => item.id === tab.id),
                      (item) => `audience-tab-${item.id}`,
                      (item) => setActiveAudience(item.id)
                    )
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id="audience-panel-content"
            className="audience-body"
            role="tabpanel"
            aria-labelledby={`audience-tab-${activeAudience}`}
            tabIndex={0}
          >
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
          <span className="stack-label">WHAT WE KNOW WELL</span>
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
              <Image
                src={v.img}
                alt={v.name}
                width={1200}
                height={800}
                sizes="(max-width: 960px) 90vw, 42vw"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement?.classList.add("image-failed");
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

      {/* VERTICALS RAIL */}
      <section
        className="sv lt"
        id="verticals"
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
        <div className="hd">
          <h2>Useful work, done together.</h2>
          <p>  
       From a first workshop to a working prototype, we help teams make steady progress without making the process complicated.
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
        <div className="rail" ref={railRef}>
          {VERTICALS.map((w, i) => (
            <article className="sc" key={w.title}>
              <div>
                <small>A place to start</small>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <p className="kw">{w.kw}</p>
              </div>
              <div className="vis">
                {w.img && (
                  <Image
                    src={w.img}
                    alt={w.title}
                    width={1200}
                    height={800}
                    sizes="(max-width: 960px) 88vw, 42vw"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement?.classList.add("image-failed");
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
          <span className="stack-label">WORKSHOPS AND BUILDS</span>
          <h2 className="serif">Learn by making something real.</h2>
          </div>
          <p>
             Short workshops and focused build periods for teams that want to leave with something working.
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

{/* INTERACTIVE FILTER TABS + BENTO SHOWCASE GRID */}
      <section className="bento-sec dk" id="projects">
        <div className="bento-hd">
          <div>
          <span className="stack-label">SELECTED WORK</span>
          <h2 className="serif">A few things we like building.</h2>
          </div>

          <div className="bento-tabs" role="tablist" aria-label="Filter projects by domain">
            {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  id={getProjectTabId(cat)}
                  aria-controls="projects-panel"
                  aria-selected={projectFilter === cat}
                  className={`audience-tab${projectFilter === cat ? " is-active" : ""}`}
                  onClick={() => setProjectFilter(cat)}
                  onKeyDown={(event) =>
                    moveTabFocus(
                      event,
                      PROJECT_CATEGORIES,
                      PROJECT_CATEGORIES.indexOf(cat),
                      getProjectTabId,
                      (item) => setProjectFilter(item)
                    )
                  }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          id="projects-panel"
          className="bento-grid"
          role="tabpanel"
          aria-labelledby={getProjectTabId(projectFilter)}
          tabIndex={0}
        >
          {bentoProjects.map((proj) => (
            <article
              key={proj.id}
              className="bento-card"
            >
              <div className="bento-media">
                {proj.img && (
                  <Image
                    src={proj.img}
                    alt={proj.title}
                    width={1200}
                    height={800}
                    sizes="(max-width: 960px) 90vw, 50vw"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement?.classList.add("image-failed");
                    }}
                  />
                )}
                <div className="bento-badges">
                  <span className="bento-cat">{proj.category}</span>
                  <span className="bento-status">{proj.badge}</span>
                </div>
              </div>

              <div className="bento-content">
                <div className="bento-meta-top">
                  <small>{proj.unit}</small>
                  <span>{proj.metrics}</span>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>

                <div className="bento-footer">
                  <div className="program-tags">
                    {proj.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="card-explore-link"
                    onClick={() => openInquiryWithInterest(`Build Similar: ${proj.title}`)}
                  >
                    Build Similar →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS ACCORDION */}
      <section className="pr dk" id="process">
        <h2>Start small. Learn quickly.</h2>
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
        <h2>How we like to work.</h2>
        <div className="bc" style={{ top: "12vh" }}>
          <p>Technology is only useful when it makes a real job easier, faster, or possible.</p>
          <div>
            <strong>Technology</strong>
            <small>IoT • AI • Robotics • Web • Apps</small>
          </div>
        </div>
        <div className="bc" style={{ top: "calc(12vh + 28px)" }}>
          <p>We test ideas with small experiments before anyone spends too much time or money on them.</p>
          <div>
            <strong>Innovation</strong>
            <small>Projects • Prototypes • Product R&amp;D</small>
          </div>
        </div>
        <div className="bc" style={{ top: "calc(12vh + 56px)" }}>
          <p>A promising prototype needs a user, a clear problem, and a sensible next step.</p>
          <div>
            <strong>Ventures</strong>
            <small>Business ideas • Startup mentoring • Partnerships</small>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="fq lt">
        <div>
          <h2>A few common questions.</h2>
          <details open>
            <summary>Who is ARVYON for?</summary>
            <p>
              Students, working professionals, colleges, startups, and companies. Usually, we begin with one clear problem and one group of people who have it.
            </p>
          </details>
          <details>
            <summary>How do programs work?</summary>
            <p>
              We agree on the outcome first, then mix short lessons with hands-on work and feedback. The exact format depends on the group and the time available.
            </p>
          </details>
          <details>
            <summary>Do you offer cybersecurity?</summary>
            <p>
              Yes. We can review an application, help a team fix common security gaps, or run practical security sessions for students and staff.
            </p>
          </details>
          <details>
            <summary>Can we run a workshop or training with you?</summary>
            <p>
              Yes. Tell us who the workshop is for, what they need to learn, and how much time you have. We will suggest a focused format.
            </p>
          </details>
          <details>
            <summary>Do you build products for clients?</summary>
            <p>
              Yes, when the problem and scope are clear. We work on web and mobile products, hardware prototypes, product design, and technical reviews.
            </p>
          </details>
        </div>
        <aside>
           <p>Have a specific question or project in mind?</p>
          <button
            type="button"
            className="btn solid"
            onClick={() => openInquiryWithInterest("General / Partnership Inquiry")}
          >
            Contact us
          </button>
        </aside>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <h2>
           Better ideas
          <br />
           start with a first step.
        </h2>
        <button
          type="button"
          className="btn"
          onClick={() => openInquiryWithInterest("Product / Web / App Development")}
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
             <h3>Occasional updates, no noise.</h3>
            <p style={{ color: "#475569", marginTop: "8px" }}>
              A few notes about workshops, builds, and what we are learning.
            </p>
            <form onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                className="in"
                placeholder="name@email.com"
                aria-label="Email"
                autoComplete="email"
                maxLength={254}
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
                  : newsletterStatus === "mail"
                  ? "Gmail opened — Send to subscribe"
                  : "Subscribe"}
              </button>
              {(newsletterStatus === "invalid" || newsletterStatus === "error") && (
                <p role="alert" aria-live="assertive" style={{ color: "#dc2626", fontSize: "13px", marginTop: "8px" }}>
                  {newsletterStatus === "invalid"
                    ? "Please enter a valid email address."
                    : "Subscription could not be completed. Please try again."}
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
                onClick={() => openInquiryWithInterest("General / Partnership Inquiry")}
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
          <Image
            src="/card.jpeg"
            alt="ARVYON - workshops, prototypes, and practical technology"
            width={1200}
            height={400}
            sizes="(max-width: 960px) 90vw, 960px"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.parentElement?.classList.add("image-failed");
            }}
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
              aria-label="Close division details"
              ref={divisionCloseRef}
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
              aria-label="Close inquiry form"
              ref={inquiryCloseRef}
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
              <div className="inquiry-success" role="status" aria-live="polite">
                <h4>Thank you, {inquiryForm.name || "builder"}!</h4>
                {inquiryDelivery === "web3" ? (
                  <p>
                    Your inquiry has been submitted successfully. ARVYON will contact you at{" "}
                    <strong>{inquiryForm.email}</strong>.
                  </p>
                ) : (
                  <p>
                    Gmail has been opened with your message addressed to{" "}
                    <strong>arvyon.global@gmail.com</strong>. Simply click <strong>Send</strong> in
                    Gmail to finish.
                  </p>
                )}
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
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Atharv / Priya"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Email Address *
                    <input
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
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
                      maxLength={150}
                      autoComplete="organization"
                      placeholder="Optional"
                      value={inquiryForm.organization}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, organization: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Area of Interest
                    <select
                      value={inquiryForm.interest}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, interest: e.target.value })}
                    >
                      <option>Product / Web / App Development</option>
                      <option>IoT &amp; Edge AI Bootcamp</option>
                      <option>Full-Stack Product Engineering Sprint</option>
                      <option>Zero-to-One Prototype &amp; Venture Lab</option>
                      <option>Institutional Workshop / Bootcamp</option>
                      <option>Student Bootcamp / Career Guidance</option>
                      <option>Startup Mentoring / ARVYON Ventures</option>
                      <option>Cybersecurity Audit / Training</option>
                      <option>Sponsorship / Community Partnership</option>
                    </select>
                  </label>
                </div>

                <label>
                  Brief Overview *
                  <textarea
                    rows={3}
                    required
                    maxLength={5000}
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
                    {inquiryStatus === "loading" ? "Sending..." : "Send inquiry"}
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
                {inquiryStatus === "error" && (
                  <p className="form-error" role="alert" aria-live="assertive">
                    Enter a valid name, email, and message, then try again. If the problem continues, please try again later.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
