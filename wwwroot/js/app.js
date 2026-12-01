/**
 * Vishal Chauhan — Executive Portfolio & Freelance Studio (2026)
 * Core Stack: .NET • Angular • WPF • SQL Server • Freelance Web Apps & Websites
 */

const FALLBACK_DATA = {
  profile: {
    name: "Vishal Chauhan",
    title: "Software Engineer & Freelance Web Developer",
    yearsOfExperience: 4,
    photo: "images/profile.jpg",
    tagline: "Building scalable web applications, custom client websites, .NET & Sage automation pipelines, and WPF desktop software.",
    location: "Vadodara, Gujarat, India",
    email: "developer.dotnet@example.com",
    phone: "+91 9725095241",
    linkedin: "https://linkedin.com/in/dotnet-angular-expert",
    github: "https://github.com/dotnet-angular-dev",
    summary: "Software Engineer at Waysup India PVT LTD (Vadodara, Gujarat) and Freelance Web Application Developer. Specialized in .NET, Angular, WPF, and SQL Server — delivering Waysup Connect (Angular & WPF), API-to-Sage integrations (Mews, Monstock, AGI, CAP, Exchange Rates), ISO 20022 banking file & QR modules, plus custom websites and web apps for freelance clients.",
    metrics: [
      { label: "Core Stack", value: "4", suffix: "+", description: ".NET • Angular • WPF • SQL" },
      { label: "Integrations", value: "5", suffix: "+", description: "Sage, Mews, Monstock, AGI, CAP" },
      { label: "Freelance", value: "100", suffix: "%", description: "Custom Web Apps & Websites" },
      { label: "Location", value: "IN", suffix: "", description: "Vadodara, Gujarat • Remote" }
    ]
  },
  services: [
    {
      id: "freelance-web-apps",
      title: "Custom Web Applications",
      badge: "Freelance • Full-Stack",
      description: "End-to-end scalable web applications tailored for startups and businesses using Angular, .NET Web API, and SQL Server.",
      deliverables: ["Admin Dashboards & Portals", "Role-Based Auth & APIs", "Database Design & Reporting", "Fast Responsive UI"]
    },
    {
      id: "freelance-websites",
      title: "All Types of Client Websites",
      badge: "Freelance • Web Design",
      description: "Modern, mobile-first, animated websites built for any business — corporate sites, portfolios, service platforms, and landing pages.",
      deliverables: ["Business & Agency Websites", "Landing Pages & Portfolios", "SEO-Ready & Mobile Responsive", "Custom Animations & Forms"]
    },
    {
      id: "api-automation",
      title: "API Integrations & Automation",
      badge: ".NET • Sage Sync",
      description: "Automated data synchronization between third-party APIs and ERP/accounting platforms like Sage, reducing manual entry.",
      deliverables: ["Bi-Directional API ↔ Sage Sync", "Banking XML & QR Processing", "Multi-Format File Imports", "Scheduled Background Jobs"]
    },
    {
      id: "wpf-desktop-solutions",
      title: "Windows Desktop Software (WPF)",
      badge: "WPF • MVVM",
      description: "High-performance Windows desktop applications built with .NET WPF, XAML, MVVM architecture, and SQL Server connectivity.",
      deliverables: ["Clean MVVM Architecture", "Batch File & Data Processing", "QR / Barcode Workflows", "SQL Server Integration"]
    }
  ],
  skills: [
    {
      name: ".NET & C# Automation",
      category: ".NET",
      level: 92,
      description: "Building REST APIs, automated sync services (API to Sage & Sage to API), Exchange Rate sync, and Sage data connectors using C# and .NET.",
      tags: [".NET", "C#", "ASP.NET Core", "Web API", "Sage Integration", "API Sync", "Entity Framework", "LINQ"]
    },
    {
      name: "Angular & Web Development",
      category: "Angular",
      level: 90,
      description: "Creating modern Angular web apps (including Waysup Connect Web) and responsive freelance websites with TypeScript, RxJS, and clean UI/UX.",
      tags: ["Angular", "TypeScript", "RxJS", "Reactive Forms", "HTML5 / CSS3", "QR Scan Module", "Responsive UI"]
    },
    {
      name: "WPF & Desktop Software",
      category: "WPF",
      level: 90,
      description: "Developing Windows desktop applications like Waysup Connect in WPF with XAML, MVVM architecture, QR reading, banking XML handling, and SQL imports.",
      tags: ["WPF", "XAML", "MVVM", "Data Binding", "Waysup Connect", "Async UI", "Desktop Tools"]
    },
    {
      name: "SQL Server & Data Processing",
      category: "SQL",
      level: 92,
      description: "Designing relational tables, T-SQL stored procedures, multi-format file import pipelines into SQL Server, views, joins, and query tuning.",
      tags: ["SQL Server", "T-SQL", "Stored Procedures", "File Import", "Joins & CTEs", "Indexing", "Data Validation"]
    }
  ],
  experience: [
    {
      period: "2022 - Present",
      title: "Software Engineer (.NET | Angular | WPF | SQL)",
      company: "Waysup India PVT LTD",
      location: "Vadodara, Gujarat",
      summary: "Developing enterprise web, desktop, and automation software across Angular, WPF, .NET, and SQL Server, including Waysup Connect and multi-platform Sage integrations.",
      achievements: [
        "Built and enhanced Waysup Connect in both Angular (Web) and WPF (Desktop), implementing CAMT.053, CAMT.054, and PAIN.001 banking file processing, QR scan & read modules, and Sage data read/create workflows.",
        "Developed multiple .NET automation pipelines to import and export data bi-directionally between external APIs and Sage (Mews, Monstock, AGI, CAP) as well as automated Exchange Rate synchronization.",
        "Implemented multi-format file processing modules (XML, CSV, Excel, flat files) with validation and structured batch importing into SQL Server databases.",
        "Designed and optimized SQL Server schemas, T-SQL stored procedures, views, and queries supporting financial and operational workflows."
      ],
      technologies: [".NET", "C#", "Angular", "WPF", "MVVM", "SQL Server", "T-SQL", "Sage API", "CAMT.053/054", "PAIN.001"]
    }
  ],
  projects: [
    {
      id: "waysup-connect-angular",
      title: "Waysup Connect — Angular Web Platform",
      tagline: "Banking XML (CAMT.053 / CAMT.054 / PAIN.001), QR Scan & Sage Integration",
      category: "Angular",
      flowNodes: ["CAMT / PAIN", "QR Scan", "Sage API", "SQL DB"],
      highlights: [
        "Implemented CAMT.053, CAMT.054, and PAIN.001 banking file parsing, preview, and processing modules.",
        "Built a QR Scan & Read module to decode payment QR codes directly inside the Angular workflow.",
        "Integrated direct Read & Create Sage data operations through .NET Web APIs.",
        "Added multi-format file upload & processing to validate and import records cleanly into SQL Server."
      ],
      problem: "Finance and operations teams needed a unified browser portal to process banking files (CAMT.053, CAMT.054, PAIN.001), scan payment QR codes, and sync records directly with Sage and SQL Server.",
      solution: "Engineered the Waysup Connect Angular web application backed by .NET APIs and SQL Server, automating file parsing, QR decoding, Sage record creation, and database imports.",
      techStack: ["Angular", "TypeScript", ".NET Web API", "SQL Server", "CAMT.053 / 054", "PAIN.001", "QR Scan", "Sage"],
      metrics: "Unified banking file imports, QR reading & Sage data creation in one web portal."
    },
    {
      id: "waysup-connect-wpf",
      title: "Waysup Connect — WPF Desktop Software",
      tagline: "Windows Desktop Suite for Banking Files, QR & Sage Operations",
      category: "WPF",
      flowNodes: ["WPF MVVM", "QR Reader", "Sage Data", "SQL Sync"],
      highlights: [
        "Built the desktop edition of Waysup Connect using .NET WPF, XAML, and clean MVVM architecture.",
        "Supports CAMT.053, CAMT.054, and PAIN.001 processing alongside QR code reading.",
        "Provides direct Sage data read/create capabilities and multi-format file import into SQL Server.",
        "Designed responsive async UI operations so large file batches import smoothly without freezing."
      ],
      problem: "Windows desktop users required fast workstation software with the same Waysup Connect capabilities for heavy file batches, QR scanning, and Sage synchronization.",
      solution: "Developed the Waysup Connect WPF desktop application sharing core .NET business logic and SQL Server storage with responsive MVVM screens.",
      techStack: ["WPF", "XAML", "MVVM", ".NET", "C#", "SQL Server", "Sage", "QR Reader"],
      metrics: "Fast desktop batch processing with full feature parity across banking & Sage workflows."
    },
    {
      id: "api-sage-automation",
      title: "API ↔ Sage Automation & Sync Suite",
      tagline: "Automated Bi-Directional Sync for Mews, Monstock, AGI, CAP & Exchange Rates",
      category: ".NET",
      flowNodes: ["Mews / AGI / CAP", "Monstock / FX", ".NET Sync", "Sage ↔ API"],
      highlights: [
        "Built automated API-to-Sage and Sage-to-API import/export pipelines in .NET.",
        "Integrated third-party platforms including Mews, Monstock, AGI, and CAP.",
        "Implemented automated Exchange Rate fetching and synchronization into Sage.",
        "Added SQL Server audit logs, retry tracking, and data mapping validation."
      ],
      problem: "Manual data entry between external platforms (Mews, Monstock, AGI, CAP), daily exchange rates, and Sage accounting caused delays and human errors.",
      solution: "Created modular .NET automation services that fetch, transform, and synchronize records between external APIs and Sage on automated schedules.",
      techStack: [".NET", "C#", "REST APIs", "Sage", "Mews", "Monstock", "AGI & CAP", "Exchange Rates", "SQL Server"],
      metrics: "Automated import/export across Mews, Monstock, AGI, CAP & Exchange Rates."
    },
    {
      id: "multi-format-sql-importer",
      title: "Multi-Format File Processor & SQL Import Engine",
      tagline: "Structured File Parsing, Validation & SQL Server Ingestion Pipeline",
      category: "SQL",
      flowNodes: ["XML / CSV / XLS", "Validator", "T-SQL Proc", "SQL Server"],
      highlights: [
        "Processes multiple file formats (XML, ISO 20022 banking files, CSV, Excel, flat files).",
        "Applies schema validation, duplicate checks, and transformation rules before DB commit.",
        "Uses optimized T-SQL stored procedures and bulk operations for reliable SQL Server storage.",
        "Maintains clear import logs and error reports for easy reconciliation."
      ],
      problem: "Incoming business and banking files arrived in varied formats, requiring consistent parsing and safe insertion into relational SQL Server tables.",
      solution: "Designed a unified .NET + SQL Server file processing engine with format-specific parsers and transactional T-SQL stored procedures.",
      techStack: ["SQL Server", "T-SQL", "Stored Procedures", ".NET", "C#", "XML / CSV / Excel", "Data Validation"],
      metrics: "Reliable multi-format ingestion with clean SQL Server data integrity."
    },
    {
      id: "freelance-web-solutions",
      title: "Freelance Client Websites & Web Apps",
      tagline: "Custom Responsive Websites, Business Portals & Full-Stack Web Applications",
      category: "Freelance",
      flowNodes: ["UI / UX", "Angular / Web", ".NET API", "Live Launch"],
      highlights: [
        "Designed and developed custom business websites, portfolios, and landing pages for freelance clients.",
        "Built full-stack web applications with Angular frontends, .NET REST APIs, and SQL Server databases.",
        "Delivered responsive layouts optimized for mobile, tablet, and desktop browsers.",
        "Provided end-to-end delivery from UI design and development to deployment and support."
      ],
      problem: "Clients across industries needed modern, fast, mobile-ready websites and custom web applications tailored to their specific business workflows.",
      solution: "Delivered clean, animated, responsive websites and custom full-stack web applications built to each client's branding and functional needs.",
      techStack: ["Angular", ".NET", "SQL Server", "HTML5 / CSS3", "TypeScript", "Responsive Design", "Freelance"],
      metrics: "Tailored web apps & websites delivered with modern UI and reliable performance."
    }
  ]
};

let currentPortfolioData = FALLBACK_DATA;
let activeSkillCategory = "All";
let activeProjectCategory = "All";
let revealObserver = null;

document.addEventListener("DOMContentLoaded", async () => {
  initCustomCursor();
  initThemeToggle();
  initAmbientCanvas();
  initScrollControls();
  initMobileDrawer();
  initKineticHeadline();
  initProfileCardTilt();
  initCopyButtons();
  initMagneticButtons();

  await loadPortfolioData();

  initNavigation();
  initSkillFilters();
  initProjectFilters();
  initContactForm();
  initModals();
  initBlurReveal();
  initSpotlightCards();
  initTextScramble();
  initCounterAnimation();
});

// Custom animated cursor
function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;
  if (window.matchMedia("(hover: none)").matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let isHovering = false;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  }, { passive: true });

  document.addEventListener("mousedown", () => ring.classList.add("clicking"));
  document.addEventListener("mouseup", () => ring.classList.remove("clicking"));

  // Hover detection on interactive elements
  const hoverEls = "a, button, .spotlight-card, .filter-tab, .proj-tab, .copy-chip, .nav-list a";
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener("mouseenter", () => { isHovering = true; ring.classList.add("hovering"); });
    el.addEventListener("mouseleave", () => { isHovering = false; ring.classList.remove("hovering"); });
  });

  // Smooth ring follow with lerp
  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

// Magnetic effect on primary buttons
function initMagneticButtons() {
  if (window.matchMedia("(hover: none)").matches) return;

  document.querySelectorAll(".btn-primary, .btn-secondary").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.22;
      const dy = (e.clientY - cy) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.03)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
      btn.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
      setTimeout(() => { btn.style.transition = ""; }, 400);
    });
  });
}

// Text scramble on section titles
function initTextScramble() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%";

  document.querySelectorAll(".section-title").forEach(el => {
    const original = el.textContent;
    let frame = 0, interval = null;

    el.addEventListener("mouseenter", () => {
      clearInterval(interval);
      frame = 0;
      const len = original.length;
      interval = setInterval(() => {
        el.textContent = original.split("").map((char, i) => {
          if (char === " ") return " ";
          if (i < frame / 1.8) return original[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        frame++;
        if (frame > len * 1.8) {
          clearInterval(interval);
          el.textContent = original;
        }
      }, 28);
    });

    el.addEventListener("mouseleave", () => {
      clearInterval(interval);
      el.textContent = original;
    });
  });
}

// Counter animation with easing
function initCounterAnimation() {
  // Additional observer for section visibility — handled per metric cell
  document.querySelectorAll(".metric-cell").forEach(cell => {
    cell.addEventListener("mouseenter", () => {
      const num = cell.querySelector(".metric-num");
      if (num) {
        num.style.transform = "scale(1.08)";
        num.style.color = "var(--accent)";
        num.style.transition = "transform 0.3s var(--ease-spring), color 0.3s ease";
      }
    });
    cell.addEventListener("mouseleave", () => {
      const num = cell.querySelector(".metric-num");
      if (num) {
        num.style.transform = "";
        num.style.color = "";
      }
    });
  });
}

// Enhanced Interactive Constellation Canvas with colored particles & mouse repel
function initAmbientCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const mouse = { x: -9999, y: -9999 };

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  const colorSets = {
    dark: ["59, 130, 246", "99, 102, 241", "139, 92, 246", "16, 185, 129"],
    light: ["37, 99, 235", "79, 70, 229", "109, 40, 217", "5, 150, 105"]
  };

  const count = w > 820 ? 55 : 24;
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.38,
    r: Math.random() * 2 + 0.8,
    colorIdx: Math.floor(Math.random() * 4)
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.body.classList.contains("theme-light");
    const colors = isLight ? colorSets.light : colorSets.dark;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];

      // Mouse repel effect
      const mdx = n.x - mouse.x;
      const mdy = n.y - mouse.y;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < 100) {
        const force = (100 - mDist) / 100 * 0.5;
        n.vx += (mdx / mDist) * force;
        n.vy += (mdy / mDist) * force;
      }

      // Speed limit
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 1.2) { n.vx *= 0.95; n.vy *= 0.95; }

      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      const rgb = colors[n.colorIdx];
      ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.3 : 0.5})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      // Mouse attraction line (brighter)
      if (mDist < 180) {
        ctx.strokeStyle = `rgba(${rgb}, ${0.28 * (1 - mDist / 180)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(${rgb}, ${(isLight ? 0.1 : 0.17) * (1 - dist / 140)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}

// Dark / Light Executive Theme Switcher
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const saved = localStorage.getItem("portfolio_theme");

  const applyTheme = (mode) => {
    document.body.classList.toggle("theme-light", mode === "light");
    document.body.classList.toggle("theme-dark", mode !== "light");
    if (icon) icon.textContent = mode === "light" ? "🌙" : "☀️";
  };

  applyTheme(saved || "dark");

  if (btn) {
    btn.addEventListener("click", () => {
      const isLight = document.body.classList.contains("theme-light");
      const next = isLight ? "dark" : "light";
      localStorage.setItem("portfolio_theme", next);
      applyTheme(next);
      showToast(next === "light" ? "Switched to Light Mode" : "Switched to Dark Mode");
    });
  }
}

// Scroll Progress, Header Shadow & Scroll-to-Top
function initScrollControls() {
  const progress = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const topBtn = document.getElementById("scroll-top-btn");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    if (navbar) navbar.classList.toggle("scrolled", y > 20);
    if (topBtn) topBtn.classList.toggle("show", y > 480);
  }, { passive: true });

  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// Mobile Drawer
function initMobileDrawer() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("open", open);
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
  };

  btn.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
  drawer.querySelectorAll("a, button").forEach(el => {
    el.addEventListener("click", () => setOpen(false));
  });
}

// Kinetic Blur-Swap Hero Headline
function initKineticHeadline() {
  const el = document.getElementById("kinetic-headline");
  if (!el) return;

  const phrases = [
    "Custom Web Apps",
    "Client Websites",
    ".NET Automations",
    "Waysup Connect",
    "WPF Desktop Tools",
    "Angular Platforms"
  ];
  let idx = 0;

  setInterval(() => {
    el.classList.add("swapping");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove("swapping");
    }, 380);
  }, 2600);
}

// Subtle 3D Tilt on Profile Card
function initProfileCardTilt() {
  const card = document.getElementById("profile-tilt-card");
  const img = document.getElementById("profile-photo");
  const fallback = document.getElementById("profile-fallback");

  if (img && fallback) {
    img.addEventListener("error", () => {
      img.style.display = "none";
      fallback.style.display = "flex";
    });
  }

  if (!card || window.matchMedia("(hover: none)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -9;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
    card.style.animation = "none";
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.animation = "";
  });
}

// Load Data from API or Fallback
async function loadPortfolioData() {
  try {
    const res = await fetch("/api/portfolio");
    if (res.ok) {
      const apiData = await res.json();
      currentPortfolioData = {
        ...FALLBACK_DATA,
        ...apiData,
        services: (apiData.services && apiData.services.length) ? apiData.services : FALLBACK_DATA.services
      };
    } else {
      currentPortfolioData = FALLBACK_DATA;
    }
  } catch {
    currentPortfolioData = FALLBACK_DATA;
  }

  renderProfile();
  renderServices();
  renderSkills();
  renderExperience();
  renderProjects();
}

// Render Profile, Animated Metrics & Contact Details
function renderProfile() {
  const p = currentPortfolioData.profile || FALLBACK_DATA.profile;
  const setText = (id, v) => {
    const el = document.getElementById(id);
    if (el && v) el.textContent = v;
  };

  setText("nav-brand-name", p.name);
  setText("card-name", p.name);
  setText("card-location", p.location);
  setText("footer-name", p.name);
  setText("footer-year", String(new Date().getFullYear()));
  setText("hero-summary", p.summary);
  setText("contact-val-email", p.email);
  setText("contact-val-phone", p.phone);
  setText("contact-val-location", p.location);

  const img = document.getElementById("profile-photo");
  if (img && p.photo) img.src = p.photo;

  const li = document.getElementById("contact-link-linkedin");
  if (li && p.linkedin) li.href = p.linkedin;

  const gh = document.getElementById("contact-link-github");
  if (gh && p.github) gh.href = p.github;

  const metricsEl = document.getElementById("metrics-container");
  if (metricsEl && p.metrics) {
    metricsEl.innerHTML = p.metrics.map(m => `
      <div class="metric-cell">
        <div class="metric-num" data-target="${m.value}" data-suffix="${m.suffix || ""}">${m.value}${m.suffix || ""}</div>
        <div class="metric-lbl">${m.label}</div>
        <div class="metric-sub">${m.description}</div>
      </div>
    `).join("");
    animateMetricNumbers();
  }
}

function animateMetricNumbers() {
  document.querySelectorAll(".metric-num").forEach(el => {
    const raw = el.getAttribute("data-target") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    const num = parseInt(raw, 10);
    if (isNaN(num)) return;

    let current = 0;
    const step = Math.max(1, Math.ceil(num / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= num) {
        current = num;
        clearInterval(timer);
      }
      el.textContent = `${current}${suffix}`;
    }, 28);
  });
}

// Render Freelance Services
function renderServices() {
  const container = document.getElementById("services-container");
  if (!container) return;

  const services = currentPortfolioData.services || FALLBACK_DATA.services;
  container.innerHTML = services.map((srv, idx) => `
    <div class="spotlight-card service-card blur-reveal" style="transition-delay: ${idx * 0.06}s">
      <div>
        <div class="service-top">
          <span class="service-badge">${srv.badge}</span>
        </div>
        <h3 class="service-title">${srv.title}</h3>
        <p class="service-desc">${srv.description}</p>
        <ul class="service-list">
          ${(srv.deliverables || []).map(d => `<li>${d}</li>`).join("")}
        </ul>
      </div>
      <a href="#contact" class="service-cta-link" onclick="prefillInquiry('${srv.title.replace(/'/g, "\\'")}')">
        <span>Request Quote</span>
        <span>→</span>
      </a>
    </div>
  `).join("");
}

window.prefillInquiry = function(serviceTitle) {
  const subjectInput = document.getElementById("contact-subject");
  if (subjectInput) {
    subjectInput.value = `Freelance Inquiry: ${serviceTitle}`;
    setTimeout(() => subjectInput.focus(), 450);
  }
};

// Render Skills
function renderSkills(animateInstant = false) {
  const container = document.getElementById("skills-container");
  if (!container) return;

  const skills = currentPortfolioData.skills || [];
  const filtered = activeSkillCategory === "All"
    ? skills
    : skills.filter(s =>
        s.category.toLowerCase() === activeSkillCategory.toLowerCase() ||
        s.name.toLowerCase().includes(activeSkillCategory.toLowerCase())
      );

  container.innerHTML = filtered.map((skill, idx) => `
    <div class="spotlight-card skill-card ${animateInstant ? "filter-pop" : "blur-reveal"}" style="${animateInstant ? `animation-delay: ${idx * 0.06}s` : `transition-delay: ${idx * 0.07}s`}">
      <div>
        <div class="skill-head">
          <h3 class="skill-name">${skill.name}</h3>
          <span class="skill-pct">${skill.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-level="${skill.level}"></div>
        </div>
        <p class="skill-desc">${skill.description}</p>
      </div>
      <div class="tags-wrap">
        ${(skill.tags || []).map(t => `<span class="tag-chip">${t}</span>`).join("")}
      </div>
    </div>
  `).join("");

  if (animateInstant) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        container.querySelectorAll(".skill-fill").forEach(bar => {
          bar.style.width = `${bar.getAttribute("data-level") || 0}%`;
        });
      }, 80);
    });
  } else {
    observeBlurElements();
  }
}

function initSkillFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeSkillCategory = tab.getAttribute("data-category") || "All";
      renderSkills(true);
    });
  });
}

// Render Single Experience (Waysup India PVT LTD)
function renderExperience() {
  const container = document.getElementById("experience-timeline");
  if (!container) return;

  const exps = currentPortfolioData.experience || [];
  container.innerHTML = exps.map(exp => `
    <div class="spotlight-card exp-card blur-reveal">
      <div class="exp-header">
        <div>
          <h3 class="exp-title">${exp.title}</h3>
          <div>
            <span class="exp-company">${exp.company}</span>
            <span class="exp-loc"> • ${exp.location}</span>
          </div>
        </div>
        <span class="exp-date">${exp.period}</span>
      </div>

      <p class="exp-summary">${exp.summary}</p>

      <div class="exp-grid">
        ${(exp.achievements || []).map(ach => `<div class="exp-bullet">${ach}</div>`).join("")}
      </div>

      <div class="tags-wrap">
        ${(exp.technologies || []).map(t => `<span class="tag-chip">${t}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

// Render Featured Projects
function renderProjects(animateInstant = false) {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const projects = currentPortfolioData.projects || [];
  const filtered = activeProjectCategory === "All"
    ? projects
    : projects.filter(p =>
        p.category.toLowerCase().includes(activeProjectCategory.toLowerCase()) ||
        (p.techStack || []).some(t => t.toLowerCase().includes(activeProjectCategory.toLowerCase()))
      );

  container.innerHTML = filtered.map((proj, idx) => {
    const flowStr = (proj.flowNodes || []).join(" → ");
    return `
      <article class="spotlight-card project-card ${animateInstant ? "filter-pop" : "blur-reveal"}" style="${animateInstant ? `animation-delay: ${idx * 0.06}s` : `transition-delay: ${idx * 0.07}s`}">
        <div>
          <div class="project-meta">
            <span class="project-cat">${proj.category}</span>
            <span class="project-flow">${flowStr}</span>
          </div>

          <h3 class="project-title">${proj.title}</h3>
          <div class="project-tagline">${proj.tagline}</div>

          <ul class="project-points">
            ${(proj.highlights || [proj.problem, proj.solution]).slice(0, 4).map(h => `<li>${h}</li>`).join("")}
          </ul>

          <div class="tags-wrap">
            ${(proj.techStack || []).map(t => `<span class="tag-chip">${t}</span>`).join("")}
          </div>
        </div>

        <div class="project-foot">
          <span class="project-outcome">${proj.metrics}</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectModal('${proj.id}')">
            Details →
          </button>
        </div>
      </article>
    `;
  }).join("");

  if (!animateInstant) observeBlurElements();
}

function initProjectFilters() {
  const tabs = document.querySelectorAll(".proj-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeProjectCategory = tab.getAttribute("data-proj-cat") || "All";
      renderProjects(true);
    });
  });
}

// Project Modal
window.openProjectModal = function(projectId) {
  const proj = (currentPortfolioData.projects || []).find(p => p.id === projectId);
  if (!proj) return;

  const body = document.getElementById("modal-project-content");
  body.innerHTML = `
    <h2 style="font-size: 1.4rem; color: var(--text-strong); margin-bottom: 0.3rem;">${proj.title}</h2>
    <p style="color: var(--accent); font-size: 0.92rem; margin-bottom: 1.15rem; font-weight: 500;">${proj.tagline}</p>

    <div style="padding: 1rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-hairline); margin-bottom: 0.9rem;">
      <strong style="display:block; color: var(--text-strong); margin-bottom: 0.25rem;">Challenge</strong>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${proj.problem}</p>
    </div>

    <div style="padding: 1rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-hairline); margin-bottom: 1rem;">
      <strong style="display:block; color: var(--text-strong); margin-bottom: 0.25rem;">Solution</strong>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${proj.solution}</p>
    </div>

    ${proj.highlights && proj.highlights.length ? `
      <div style="margin-bottom: 1rem;">
        <strong style="display:block; color: var(--text-strong); margin-bottom: 0.45rem;">Key Modules</strong>
        <ul style="padding-left: 1.2rem; color: var(--text-muted); font-size: 0.9rem;">
          ${proj.highlights.map(h => `<li style="margin-bottom: 0.3rem;">${h}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    <div style="margin-bottom: 1rem;">
      <strong style="display:block; color: var(--text-strong); margin-bottom: 0.45rem;">Technologies</strong>
      <div class="tags-wrap">
        ${(proj.techStack || []).map(t => `<span class="tag-chip">${t}</span>`).join("")}
      </div>
    </div>

    <div style="padding: 0.9rem 1rem; border-radius: 10px; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.28); color: var(--emerald); font-weight: 600;">
      Outcome: ${proj.metrics}
    </div>
  `;

  document.getElementById("project-modal").classList.add("open");
};

// Modals & Resume
function initModals() {
  const projectModal = document.getElementById("project-modal");
  const resumeModal = document.getElementById("resume-modal");

  const openResume = () => {
    populateResume();
    if (resumeModal) resumeModal.classList.add("open");
  };

  ["btn-view-resume", "btn-hero-resume", "btn-mobile-resume"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openResume);
  });

  const closeProj = document.getElementById("btn-close-project");
  if (closeProj && projectModal) closeProj.addEventListener("click", () => projectModal.classList.remove("open"));

  const closeRes = document.getElementById("btn-close-resume");
  if (closeRes && resumeModal) closeRes.addEventListener("click", () => resumeModal.classList.remove("open"));

  document.querySelectorAll(".modal-overlay").forEach(ov => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) ov.classList.remove("open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.open").forEach(m => m.classList.remove("open"));
    }
  });

  const printBtn = document.getElementById("btn-print-resume");
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  const dlBtn = document.getElementById("btn-download-resume-md");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const p = currentPortfolioData.profile;
      let md = `# ${p.name}\n**${p.title}**\nEmail: ${p.email} | Phone: ${p.phone} | Location: ${p.location}\n\n## Summary\n${p.summary}\n\n## Freelance Services\n`;
      (currentPortfolioData.services || []).forEach(sv => {
        md += `- **${sv.title}**: ${sv.description}\n`;
      });
      md += `\n## Core Skills\n`;
      (currentPortfolioData.skills || []).forEach(s => {
        md += `- **${s.name}** (${s.level}%): ${s.description}\n`;
      });
      md += `\n## Experience\n`;
      (currentPortfolioData.experience || []).forEach(e => {
        md += `### ${e.title} — ${e.company}, ${e.location} (${e.period})\n${e.summary}\n`;
        (e.achievements || []).forEach(a => md += `  - ${a}\n`);
      });

      const blob = new Blob([md], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Resume_Vishal_Chauhan.md";
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

function populateResume() {
  const body = document.getElementById("resume-modal-body");
  if (!body) return;

  const p = currentPortfolioData.profile;
  const services = currentPortfolioData.services || [];
  const skills = currentPortfolioData.skills || [];
  const exps = currentPortfolioData.experience || [];
  const projects = currentPortfolioData.projects || [];

  body.innerHTML = `
    <div style="border-bottom: 1px solid var(--border-hairline); padding-bottom: 1rem; margin-bottom: 1.15rem;">
      <h1 style="font-size: 1.65rem; color: var(--text-strong);">${p.name}</h1>
      <div style="color: var(--accent); font-weight: 600; margin: 0.2rem 0 0.4rem;">${p.title}</div>
      <div style="color: var(--text-muted); font-size: 0.86rem;">📍 ${p.location} • ✉️ ${p.email} • 📞 ${p.phone}</div>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.35rem;">Summary</h4>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${p.summary}</p>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.45rem;">Freelance Capabilities</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.6rem;">
        ${services.map(sv => `
          <div style="padding: 0.65rem 0.8rem; border-radius: 8px; background: var(--bg-pill); border: 1px solid var(--border-hairline);">
            <strong style="color: var(--text-strong); font-size: 0.88rem;">${sv.title}</strong>
            <div style="font-size: 0.78rem; color: var(--text-muted);">${sv.badge}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.45rem;">Technical Skills</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.6rem;">
        ${skills.map(s => `
          <div style="padding: 0.65rem 0.8rem; border-radius: 8px; background: var(--bg-pill); border: 1px solid var(--border-hairline);">
            <strong style="color: var(--text-strong); font-size: 0.88rem;">${s.name} (${s.level}%)</strong>
            <div style="font-size: 0.78rem; color: var(--text-muted);">${(s.tags || []).join(" • ")}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.45rem;">Experience</h4>
      ${exps.map(e => `
        <div>
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; font-weight:700; color:var(--text-strong);">
            <span>${e.title} — ${e.company} (${e.location})</span>
            <span style="color:var(--accent);">${e.period}</span>
          </div>
          <ul style="padding-left: 1.15rem; color: var(--text-muted); font-size: 0.86rem; margin-top: 0.4rem;">
            ${(e.achievements || []).map(a => `<li style="margin-bottom: 0.25rem;">${a}</li>`).join("")}
          </ul>
        </div>
      `).join("")}
    </div>

    <div>
      <h4 style="color: var(--text-strong); margin-bottom: 0.4rem;">Key Projects</h4>
      ${projects.map(pr => `
        <div style="margin-bottom: 0.55rem;">
          <strong style="color: var(--text-strong); font-size: 0.9rem;">${pr.title}</strong>
          <div style="font-size: 0.82rem; color: var(--text-muted);">${pr.tagline}</div>
        </div>
      `).join("")}
    </div>
  `;
}

// Blur Reveal Observer + Scroll-Triggered Skill Bar Fill
function initBlurReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".skill-fill").forEach(bar => {
          setTimeout(() => {
            bar.style.width = `${bar.getAttribute("data-level") || 0}%`;
          }, 120);
        });
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });

  observeBlurElements();
}

function observeBlurElements() {
  if (!revealObserver) return;
  document.querySelectorAll(".blur-reveal:not(.visible)").forEach(el => {
    revealObserver.observe(el);
  });
}

// Spotlight Mouse Tracking
function initSpotlightCards() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".spotlight-card").forEach(card => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }, { passive: true });
}

// Copy Buttons + Toast
function initCopyButtons() {
  document.querySelectorAll(".copy-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy-target");
      const target = id ? document.getElementById(id) : null;
      if (!target || !navigator.clipboard) return;
      const val = target.textContent.trim();
      navigator.clipboard.writeText(val).then(() => showToast(`Copied: ${val}`));
    });
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// Contact Form
function initContactForm() {
  const form = document.getElementById("contact-form");
  const alertEl = document.getElementById("contact-alert");
  const startFreelanceBtn = document.getElementById("btn-start-freelance");
  const hireNavBtn = document.getElementById("btn-hire-nav");
  const mobileHireBtn = document.getElementById("btn-mobile-hire");

  [startFreelanceBtn, hireNavBtn, mobileHireBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener("click", () => {
        const subj = document.getElementById("contact-subject");
        if (subj && !subj.value) subj.value = "Freelance Website / Web App Inquiry";
      });
    }
  });

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const subject = document.getElementById("contact-subject").value || "Portfolio Inquiry";
    const message = document.getElementById("contact-message").value;

    const targetEmail = (currentPortfolioData.profile && currentPortfolioData.profile.email) || "developer.dotnet@example.com";
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject + " - " + name)}&body=${encodeURIComponent("Sender: " + name + " (" + email + ")\n\n" + message)}`;

    alertEl.style.display = "block";
    alertEl.innerHTML = `✓ Opening email client to send inquiry to <strong>${targetEmail}</strong>...`;
    showToast("Opening email client...");

    setTimeout(() => {
      window.location.href = mailto;
    }, 450);
  });
}

// Active Navigation Highlight on Scroll
function initNavigation() {
  const links = document.querySelectorAll(".nav-list a");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "hero";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        current = sec.getAttribute("id");
      }
    });

    links.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }, { passive: true });
}
