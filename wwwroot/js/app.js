/**
 * Vishal Chauhan — Bespoke English Charcoal & Champagne Portfolio (2026)
 * Core Stack: .NET • Angular • WPF • SQL Server • Freelance Web Studio
 */

const FALLBACK_DATA = {
  profile: {
    name: "Vishal Chauhan",
    title: "Software Engineer & Freelance Web Developer",
    yearsOfExperience: 4,
    photo: "images/profile.jpg",
    tagline: "Building scalable web applications, custom client websites, .NET & Sage automation pipelines, and WPF desktop software.",
    location: "Vadodara, Gujarat, India",
    email: "vishalchauhan0812@gmail.com",
    phone: "+91 9725095241",
    linkedin: "https://linkedin.com/in/dotnet-angular-expert",
    github: "https://github.com/dotnet-angular-dev",
    summary: "Software Engineer at Waysup India PVT LTD (Vadodara, Gujarat) and Freelance Web Developer. Crafting modern Angular web platforms, WPF desktop applications, .NET & Sage API automations, SQL Server pipelines, and custom websites for clients.",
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
let scrollVelocity = 0;

document.addEventListener("DOMContentLoaded", async () => {
  dismissPreloader();
  initCustomCursor();
  initClickAnimations();
  initThemeToggle();
  initAtelierCanvas();
  initScrollControls();
  initMobileDrawer();
  initKineticHeadline();
  initProfileCardTilt();
  initCopyButtons();

  await loadPortfolioData();

  initMagneticButtons();
  initNavigation();
  initSkillFilters();
  initProjectFilters();
  initContactForm();
  initModals();
  initMaskReveal();
  initSpotlightCards();
});

// Preloader Curtain Lift
function dismissPreloader() {
  const el = document.getElementById("preloader");
  if (!el) return;
  setTimeout(() => el.classList.add("done"), 550);
}

// Bespoke Cursor Dot & Trailing Ring
function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring || window.matchMedia("(hover: none)").matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  dot.style.opacity = "0";
  ring.style.opacity = "0";

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  }, { passive: true });

  document.addEventListener("mousedown", () => ring.classList.add("clicking"));
  document.addEventListener("mouseup", () => ring.classList.remove("clicking"));

  const hoverSel = "a, button, .spotlight-card, .filter-btn, .proj-btn, .copy-btn, .tag-chip";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverSel)) ring.classList.add("hovering");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverSel)) ring.classList.remove("hovering");
  });

  function loop() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  }
  loop();
}

// Global Click Shockwave, Champagne Sparks & Card Click Pulse
const canvasRipples = [];
function initClickAnimations() {
  document.addEventListener("pointerdown", (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // 1. Canvas shockwave
    canvasRipples.push({ x, y, r: 4, maxR: 120, alpha: 0.75 });

    // 2. Concentric DOM ripple rings
    const ringOuter = document.createElement("span");
    ringOuter.className = "click-ripple";
    ringOuter.style.left = `${x}px`;
    ringOuter.style.top = `${y}px`;
    document.body.appendChild(ringOuter);

    const ringInner = document.createElement("span");
    ringInner.className = "click-ripple-inner";
    ringInner.style.left = `${x}px`;
    ringInner.style.top = `${y}px`;
    document.body.appendChild(ringInner);

    setTimeout(() => {
      ringOuter.remove();
      ringInner.remove();
    }, 680);

    // 3. Radial champagne sparks
    const sparkCount = 8;
    for (let i = 0; i < sparkCount; i++) {
      const spark = document.createElement("span");
      spark.className = "click-spark";
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
      const dist = 24 + Math.random() * 24;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }

    // 4. Card click flash
    const card = e.target.closest(".spotlight-card");
    if (card) {
      card.classList.remove("card-clicked");
      void card.offsetWidth;
      card.classList.add("card-clicked");
    }
  }, { passive: true });
}

// Flowing Wave Ribbons + Shooting Stars + Bokeh Dust + Click Waves Canvas
function initAtelierCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  let time = 0;
  const mouse = { x: w * 0.5, y: h * 0.5, active: false };
  const meteors = [];

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });

  const particleCount = w > 860 ? 64 : 28;
  const particles = Array.from({ length: particleCount }, (_, idx) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42 - 0.1,
    r: idx % 7 === 0 ? Math.random() * 2.4 + 1.5 : Math.random() * 1.5 + 0.6,
    isBrass: idx % 2 === 0,
    isBokeh: idx % 7 === 0,
    phase: Math.random() * Math.PI * 2
  }));

  function spawnMeteor() {
    meteors.push({
      x: Math.random() * w * 0.8 + w * 0.1,
      y: -20,
      len: 75 + Math.random() * 70,
      speed: 5.5 + Math.random() * 4,
      angle: Math.PI * 0.28 + (Math.random() - 0.5) * 0.15,
      alpha: 0.75
    });
  }
  setInterval(() => {
    if (meteors.length < 3) spawnMeteor();
  }, 2600);
  setTimeout(spawnMeteor, 900);

  function render() {
    // Accelerate wave time subtly with scroll velocity
    const velBoost = Math.min(Math.abs(scrollVelocity) * 0.0025, 0.045);
    time += 0.009 + velBoost;
    scrollVelocity *= 0.9;

    ctx.clearRect(0, 0, w, h);

    const isLight = document.body.classList.contains("theme-light");
    const brassRgb = isLight ? "154, 118, 59" : "201, 169, 110";
    const slateRgb = isLight ? "92, 102, 114" : "148, 163, 184";

    // 1. Five Flowing Silk Wave Ribbons responding to scroll & cursor
    const waveConfigs = [
      { amp: 44, freq: 0.0034, speed: 1.05, yBase: h * 0.22, alpha: isLight ? 0.13 : 0.14, rgb: slateRgb, lw: 0.9 },
      { amp: 52, freq: 0.0030, speed: 0.95, yBase: h * 0.36, alpha: isLight ? 0.18 : 0.22, rgb: brassRgb, lw: 1.2 },
      { amp: 66, freq: 0.0022, speed: 0.72, yBase: h * 0.54, alpha: isLight ? 0.14 : 0.16, rgb: slateRgb, lw: 1.05 },
      { amp: 42, freq: 0.0038, speed: 1.32, yBase: h * 0.72, alpha: isLight ? 0.16 : 0.17, rgb: brassRgb, lw: 0.95 },
      { amp: 34, freq: 0.0044, speed: 1.55, yBase: h * 0.88, alpha: isLight ? 0.11 : 0.12, rgb: slateRgb, lw: 0.8 }
    ];

    waveConfigs.forEach(cfg => {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${cfg.rgb}, ${cfg.alpha})`;
      ctx.lineWidth = cfg.lw;

      const dynamicAmp = cfg.amp + Math.min(Math.abs(scrollVelocity) * 0.6, 28);
      for (let x = 0; x <= w; x += 22) {
        const mouseInfluence = mouse.active
          ? Math.exp(-Math.pow((x - mouse.x) / 260, 2)) * ((mouse.y - cfg.yBase) * 0.16)
          : 0;
        const y = cfg.yBase
          + Math.sin(x * cfg.freq + time * cfg.speed) * dynamicAmp
          + Math.cos(x * cfg.freq * 0.6 - time * 0.55) * (dynamicAmp * 0.42)
          + mouseInfluence;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    // 2. Diagonal Champagne Meteor Streaks
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += Math.cos(m.angle) * m.speed;
      m.y += Math.sin(m.angle) * m.speed;
      m.alpha -= 0.0065;

      const tailX = m.x - Math.cos(m.angle) * m.len;
      const tailY = m.y - Math.sin(m.angle) * m.len;

      const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
      grad.addColorStop(0, `rgba(${brassRgb}, 0)`);
      grad.addColorStop(1, `rgba(${brassRgb}, ${Math.max(0, m.alpha)})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(m.x, m.y);
      ctx.stroke();

      if (m.alpha <= 0 || m.x > w + 120 || m.y > h + 120) {
        meteors.splice(i, 1);
      }
    }

    // 3. Expanding Canvas Click Ripples
    for (let i = canvasRipples.length - 1; i >= 0; i--) {
      const rp = canvasRipples[i];
      rp.r += 3.8;
      rp.alpha *= 0.94;
      ctx.strokeStyle = `rgba(${brassRgb}, ${rp.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      if (rp.r >= rp.maxR || rp.alpha < 0.03) canvasRipples.splice(i, 1);
    }

    // 4. Floating Champagne Bokeh & Pewter Dust + Connections
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += 0.024;

      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 1) {
          p.vx += (dx / dist) * 0.05;
          p.vy += (dy / dist) * 0.05;
        }
      }

      const spd = Math.hypot(p.vx, p.vy);
      if (spd > 1.0) { p.vx *= 0.96; p.vy *= 0.96; }

      p.x += p.vx;
      p.y += p.vy - scrollVelocity * 0.025;

      if (p.x < -12) p.x = w + 12;
      if (p.x > w + 12) p.x = -12;
      if (p.y < -12) p.y = h + 12;
      if (p.y > h + 12) p.y = -12;

      const twinkle = 0.45 + 0.5 * Math.sin(p.phase);
      const rgb = p.isBrass ? brassRgb : slateRgb;

      if (p.isBokeh) {
        ctx.strokeStyle = `rgba(${rgb}, ${(isLight ? 0.22 : 0.38) * twinkle})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.1, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${rgb}, ${(isLight ? 0.38 : 0.72) * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 125) {
          ctx.strokeStyle = `rgba(${rgb}, ${(isLight ? 0.07 : 0.13) * (1 - d / 125)})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }
  render();
}

// Dark Charcoal / Light Linen Toggle
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const saved = localStorage.getItem("portfolio_atelier_theme");

  const applyTheme = (mode) => {
    document.body.classList.toggle("theme-light", mode === "light");
    document.body.classList.toggle("theme-dark", mode !== "light");
    if (icon) icon.textContent = mode === "light" ? "◑" : "◐";
  };

  applyTheme(saved || "dark");

  if (btn) {
    btn.addEventListener("click", () => {
      const isLight = document.body.classList.contains("theme-light");
      const next = isLight ? "dark" : "light";
      localStorage.setItem("portfolio_atelier_theme", next);
      applyTheme(next);
      showToast(next === "light" ? "English Linen Light Mode" : "Charcoal Black Dark Mode");
    });
  }
}

// Scroll Progress, Sticky Header, Parallax Geometry, Scroll Velocity & Scroll-to-Top
function initScrollControls() {
  const progress = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const topBtn = document.getElementById("scroll-top-btn");
  const geo1 = document.querySelector(".bg-geo-1");
  const geo2 = document.querySelector(".bg-geo-2");
  const geo3 = document.querySelector(".bg-geo-3");
  const heroRight = document.querySelector(".hero-right");
  const marqueeTrack = document.querySelector(".marquee-track");
  let lastY = window.scrollY;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    scrollVelocity = y - lastY;
    lastY = y;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    if (topBtn) topBtn.classList.toggle("show", y > 480);

    if (geo1) geo1.style.transform = `rotate(${y * 0.05}deg) translateY(${y * 0.06}px)`;
    if (geo2) geo2.style.transform = `rotate(${-y * 0.04}deg) translateY(${-y * 0.05}px)`;
    if (geo3) geo3.style.transform = `rotate(${y * 0.03}deg) scale(${1 + Math.min(y * 0.00015, 0.25)})`;
    if (heroRight && window.innerWidth > 1024 && y < 700) {
      heroRight.style.translate = `0 ${y * 0.07}px`;
    }
    if (marqueeTrack) {
      marqueeTrack.style.animationDuration = Math.abs(scrollVelocity) > 4 ? "18s" : "38s";
    }
  }, { passive: true });

  if (topBtn) {
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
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
  drawer.querySelectorAll("a, button").forEach(el => el.addEventListener("click", () => setOpen(false)));
}

// Kinetic Serif Headline Rotator
function initKineticHeadline() {
  const el = document.getElementById("kinetic-headline");
  if (!el) return;

  const phrases = [
    "Bespoke Web Apps",
    "Client Websites",
    ".NET Automations",
    "Waysup Connect",
    "WPF Desktop Suites",
    "Angular Platforms"
  ];
  let idx = 0;

  setInterval(() => {
    el.classList.add("swapping");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove("swapping");
    }, 360);
  }, 2700);
}

// Magnetic Button Micro-Motion
function initMagneticButtons() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".btn-brass, .btn-outline").forEach(btn => {
    if (btn.dataset.magBound) return;
    btn.dataset.magBound = "1";
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.16;
      const dy = (e.clientY - r.top - r.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.02)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

// Atelier Profile Card 3D Tilt & Image Fallback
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
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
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

// Render Profile, Metrics & Contact Info
function renderProfile() {
  const p = currentPortfolioData.profile || FALLBACK_DATA.profile;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText("nav-brand-name", p.name);
  setText("card-name", p.name);
  setText("card-location", `Waysup India PVT LTD • ${p.location}`);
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
    }, 30);
  });
}

// Render Freelance Services
function renderServices() {
  const container = document.getElementById("services-container");
  if (!container) return;

  const services = currentPortfolioData.services || FALLBACK_DATA.services;
  container.innerHTML = services.map((srv, idx) => `
    <div class="spotlight-card service-card mask-reveal" style="transition-delay: ${idx * 0.08}s">
      <div>
        <div class="service-top">
          <span class="service-num">0${idx + 1}</span>
          <span class="service-badge">${srv.badge}</span>
        </div>
        <h3 class="service-title">${srv.title}</h3>
        <p class="service-desc">${srv.description}</p>
        <ul class="service-list">
          ${(srv.deliverables || []).map(d => `<li>${d}</li>`).join("")}
        </ul>
      </div>
      <a href="#contact" class="service-cta" onclick="prefillInquiry('${srv.title.replace(/'/g, "\\'")}')">
        <span>Commission Project</span>
        <span>→</span>
      </a>
    </div>
  `).join("");
}

window.prefillInquiry = function(serviceTitle) {
  const subj = document.getElementById("contact-subject");
  if (subj) {
    subj.value = `Freelance Inquiry: ${serviceTitle}`;
    setTimeout(() => subj.focus(), 450);
  }
};

// Animated Skill Bar + Counter
function animateSkillCard(card) {
  const bar = card.querySelector(".skill-fill");
  const pct = card.querySelector(".skill-pct");
  if (!bar) return;

  const target = parseInt(bar.getAttribute("data-level") || "0", 10);
  setTimeout(() => { bar.style.width = `${target}%`; }, 100);

  if (pct && !pct.dataset.counted) {
    pct.dataset.counted = "1";
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 26));
    const timer = setInterval(() => {
      cur += step;
      if (cur >= target) {
        cur = target;
        clearInterval(timer);
      }
      pct.textContent = `${cur}%`;
    }, 28);
  }
}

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
    <div class="spotlight-card skill-card ${animateInstant ? "filter-pop" : "mask-reveal"}" style="${animateInstant ? `animation-delay: ${idx * 0.06}s` : `transition-delay: ${idx * 0.08}s`}">
      <div>
        <div class="skill-head">
          <h3 class="skill-name">${skill.name}</h3>
          <span class="skill-pct">0%</span>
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
    requestAnimationFrame(() => container.querySelectorAll(".skill-card").forEach(animateSkillCard));
  } else {
    observeMaskElements();
  }
}

function initSkillFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeSkillCategory = btn.getAttribute("data-category") || "All";
      renderSkills(true);
    });
  });
}

// Render Experience Dossier (Waysup India PVT LTD)
function renderExperience() {
  const container = document.getElementById("experience-timeline");
  if (!container) return;

  const exps = currentPortfolioData.experience || [];
  container.innerHTML = exps.map(exp => `
    <div class="spotlight-card dossier-card mask-reveal">
      <div class="dossier-left">
        <span class="dossier-period">${exp.period}</span>
        <h3 class="dossier-company">${exp.company}</h3>
        <div class="dossier-loc">${exp.location}</div>
        <div class="dossier-role">${exp.title}</div>
        <div class="tags-wrap">
          ${(exp.technologies || []).map(t => `<span class="tag-chip">${t}</span>`).join("")}
        </div>
      </div>

      <div>
        <p class="dossier-summary">${exp.summary}</p>
        <div class="dossier-bullets">
          ${(exp.achievements || []).map(ach => `<div class="dossier-bullet">${ach}</div>`).join("")}
        </div>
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
    const nodes = proj.flowNodes || [];
    const flowHtml = nodes.map((n, i) =>
      `<span class="flow-pill">${n}</span>${i < nodes.length - 1 ? '<span class="flow-sep">→</span>' : ""}`
    ).join("");

    return `
      <article class="spotlight-card project-card ${animateInstant ? "filter-pop" : "mask-reveal"}" style="${animateInstant ? `animation-delay: ${idx * 0.06}s` : `transition-delay: ${idx * 0.08}s`}">
        <div>
          <div class="project-top">
            <span class="project-cat">${proj.category}</span>
            <div class="project-flow">${flowHtml}</div>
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
          <button type="button" class="btn btn-outline btn-sm" onclick="openProjectModal('${proj.id}')">
            Case Study →
          </button>
        </div>
      </article>
    `;
  }).join("");

  if (!animateInstant) observeMaskElements();
  initMagneticButtons();
}

function initProjectFilters() {
  const btns = document.querySelectorAll(".proj-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeProjectCategory = btn.getAttribute("data-proj-cat") || "All";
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
    <h2 style="font-size: 1.45rem; color: var(--text-strong); margin-bottom: 0.25rem;">${proj.title}</h2>
    <p style="font-family: var(--font-serif); font-style: italic; color: var(--brass-bright); font-size: 1.12rem; margin-bottom: 1.15rem;">${proj.tagline}</p>

    <div style="padding: 1rem; border-radius: 8px; background: var(--bg-pill); border: 1px solid var(--border-hairline); margin-bottom: 0.9rem;">
      <strong style="display:block; color: var(--text-strong); margin-bottom: 0.25rem;">Requirement</strong>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${proj.problem}</p>
    </div>

    <div style="padding: 1rem; border-radius: 8px; background: var(--bg-pill); border: 1px solid var(--border-hairline); margin-bottom: 1rem;">
      <strong style="display:block; color: var(--text-strong); margin-bottom: 0.25rem;">Architecture &amp; Solution</strong>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${proj.solution}</p>
    </div>

    ${proj.highlights && proj.highlights.length ? `
      <div style="margin-bottom: 1rem;">
        <strong style="display:block; color: var(--text-strong); margin-bottom: 0.45rem;">Modules Delivered</strong>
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

    <div style="padding: 0.9rem 1rem; border-radius: 8px; background: var(--brass-soft); border: 1px solid var(--brass); color: var(--brass-bright); font-weight: 600;">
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
      <div style="color: var(--brass-bright); font-weight: 600; margin: 0.2rem 0 0.4rem;">${p.title}</div>
      <div style="color: var(--text-muted); font-size: 0.86rem;">📍 ${p.location} • ✉️ ${p.email} • 📞 ${p.phone}</div>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.35rem;">Profile Summary</h4>
      <p style="color: var(--text-muted); font-size: 0.92rem;">${p.summary}</p>
    </div>

    <div style="margin-bottom: 1.15rem;">
      <h4 style="color: var(--text-strong); margin-bottom: 0.45rem;">Freelance Services</h4>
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
            <span style="color:var(--brass-bright);">${e.period}</span>
          </div>
          <ul style="padding-left: 1.15rem; color: var(--text-muted); font-size: 0.86rem; margin-top: 0.4rem;">
            ${(e.achievements || []).map(a => `<li style="margin-bottom: 0.25rem;">${a}</li>`).join("")}
          </ul>
        </div>
      `).join("")}
    </div>

    <div>
      <h4 style="color: var(--text-strong); margin-bottom: 0.4rem;">Selected Projects</h4>
      ${projects.map(pr => `
        <div style="margin-bottom: 0.55rem;">
          <strong style="color: var(--text-strong); font-size: 0.9rem;">${pr.title}</strong>
          <div style="font-size: 0.82rem; color: var(--text-muted);">${pr.tagline}</div>
        </div>
      `).join("")}
    </div>
  `;
}

// Mask Reveal Observer + Skill Bar Animation
function initMaskReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("skill-card")) {
          animateSkillCard(entry.target);
        } else {
          entry.target.querySelectorAll(".skill-card").forEach(animateSkillCard);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -15px 0px" });

  observeMaskElements();
}

function observeMaskElements() {
  if (!revealObserver) return;
  document.querySelectorAll(".mask-reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

// Spotlight Mouse Tracking + Subtle 3D Card Tilt
function initSpotlightCards() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".spotlight-card").forEach(card => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      if (x >= 0 && x <= r.width && y >= 0 && y <= r.height) {
        const rx = ((y / r.height) - 0.5) * -3.5;
        const ry = ((x / r.width) - 0.5) * 3.5;
        card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
      } else if (card.style.transform) {
        card.style.transform = "";
      }
    });
  }, { passive: true });
}

// Copy Buttons + Animated Feedback + Toast
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy-target");
      const target = id ? document.getElementById(id) : null;
      if (!target || !navigator.clipboard) return;
      const val = target.textContent.trim();
      navigator.clipboard.writeText(val).then(() => {
        btn.textContent = "✓ Copied";
        btn.classList.add("copied");
        showToast(`Copied: ${val}`);
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1800);
      });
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
  toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

// Contact Form
function initContactForm() {
  const form = document.getElementById("contact-form");
  const alertEl = document.getElementById("contact-alert");

  ["btn-start-freelance", "btn-hire-nav", "btn-mobile-hire"].forEach(id => {
    const btn = document.getElementById(id);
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

    const targetEmail = (currentPortfolioData.profile && currentPortfolioData.profile.email) || "vishalchauhan0812@gmail.com";
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject + " - " + name)}&body=${encodeURIComponent("Sender: " + name + " (" + email + ")\n\n" + message)}`;

    alertEl.style.display = "block";
    alertEl.innerHTML = `✓ Opening email client to send inquiry to <strong>${targetEmail}</strong>...`;
    showToast("Opening email client...");

    setTimeout(() => { window.location.href = mailto; }, 450);
  });
}

// Sync Top Nav & Vertical Section Rail on Scroll
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-list a");
  const railDots = document.querySelectorAll(".rail-dot");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "hero";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 180) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
    railDots.forEach(d => d.classList.toggle("active", d.getAttribute("href") === `#${current}`));
  }, { passive: true });
}
