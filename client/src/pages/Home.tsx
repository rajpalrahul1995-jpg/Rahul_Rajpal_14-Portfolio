import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  Cpu,
  Database,
  Download,
  FileText,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Theme = "dark" | "light";

type Experience = {
  company: string;
  role: string;
  location?: string;
  dates?: string;
  current?: boolean;
  bullets: string[];
};

type Project = {
  index: string;
  title: string;
  industry: string;
  signal: string;
  summary: string;
  details: string;
  tech: string[];
};

const competencies = [
  {
    icon: BriefcaseBusiness,
    label: "Business development",
    detail: "Customer & vendor coordination",
  },
  {
    icon: Activity,
    label: "Project execution",
    detail: "Planning, team coordination, FAT / SAT / commissioning",
  },
  {
    icon: Cpu,
    label: "Industrial automation",
    detail: "System integration, PLC / SCADA / HMI",
  },
  {
    icon: Terminal,
    label: "Automation platforms",
    detail: "Schneider PLC TM241 / M340, AVEVA Plant SCADA / Citect",
  },
  {
    icon: Network,
    label: "Industrial communication",
    detail: "OPC UA / DA / AE, MQTT, Modbus TCP/IP, IEC 61850",
  },
  {
    icon: Database,
    label: "IIoT & data",
    detail: "Data acquisition, Industry 4.0, Cogent DataHub",
  },
  {
    icon: ShieldCheck,
    label: "Compliance & reliability",
    detail: "MS SQL, Report Builder, 21 CFR Part 11, GAMP5, risk management & troubleshooting",
  },
];

const tools = [
  "Schneider PLC TM241 / M340",
  "AVEVA Plant SCADA / Citect",
  "OPC UA / DA / AE",
  "MQTT",
  "Modbus TCP/IP",
  "IEC 61850",
  "Cogent DataHub",
  "MS SQL",
  "Report Builder",
  "21 CFR Part 11",
  "GAMP5",
  "Industrial Networking",
];

const experiences: Experience[] = [
  {
    company: "Sonepar",
    role: "Sr. Engineer, Business Development",
    dates: "January 2027 – Present",
    current: true,
    bullets: [],
  },
  {
    company: "Pima Controls Pvt. Ltd.",
    role: "Senior IIoT Engineer",
    location: "Ahmedabad",
    bullets: [
      "Worked on IIoT and industrial automation initiatives involving data acquisition, industrial connectivity and project-oriented engineering.",
      "Supported technical execution, integration and troubleshooting, coordinating with project stakeholders.",
      "Applied automation, SCADA, OPC/MQTT and database knowledge to industrial digitalization use cases.",
    ],
  },
  {
    company: "Masibus Automation & Instrumentation Pvt. Ltd.",
    role: "Senior Project Engineer",
    location: "Gandhinagar",
    dates: "2019–2026",
    bullets: [
      "Managed end-to-end automation project execution covering material procurement, engineering design, system development, testing, FAT, installation and commissioning.",
      "Configured and programmed SCADA/PLC systems, including I/O simulation and logic testing; developed and commissioned AVEVA Plant SCADA/Citect projects.",
      "Coordinated project schedules, engineering activities and team execution to deliver project milestones.",
      "Prepared project documentation and supported customer coordination, troubleshooting and after-sales technical service.",
    ],
  },
  {
    company: "Masibus Automation & Instrumentation Pvt. Ltd.",
    role: "Panel Technician",
    location: "Gandhinagar",
    dates: "2018–2019",
    bullets: [
      "PLC/LCC/MCC panel I/O and RAS wiring, schematic interpretation, panel assembly and testing.",
      "Continuity/insulation testing, troubleshooting, FAT support and coordination with engineering teams.",
    ],
  },
  {
    company: "ESSO FEB TECH Pvt. Ltd.",
    role: "Supervisor",
    location: "Ahmedabad",
    dates: "2017–2018",
    bullets: [
      "Supervised manufacturing utilities and provided inputs for improved manufacturing practices.",
    ],
  },
];

const projects: Project[] = [
  {
    index: "01",
    title: "Centralized Data Acquisition",
    industry: "Power plants · Process industries",
    signal: "PLANT DATA / OPC",
    summary: "Connected multi-PLC environments into a centralized operational view.",
    details:
      "OPC tunneling using Cogent DataHub, centralized plant data integration, multi-PLC communication via OPC UA/DA, and real-time data acquisition and visualization.",
    tech: ["Cogent DataHub", "OPC UA / DA", "Multi-PLC", "Visualization"],
  },
  {
    index: "02",
    title: "Firefighting System",
    industry: "Oil & gas · Hazardous plants",
    signal: "SAFETY / MOV",
    summary: "Built control and monitoring for water and foam MOVs in hazardous areas.",
    details:
      "Control desk and flameproof control panels for control and monitoring of water and foam MOVs used in fire extinguishing applications, with PLC and field device connectivity.",
    tech: ["PLC", "Field devices", "Flameproof panels", "Control desk"],
  },
  {
    index: "03",
    title: "Temperature Monitoring",
    industry: "Process industries · Pharmaceutical",
    signal: "21 CFR / HISTORIAN",
    summary: "Monitored temperature, humidity and pressure with compliant SCADA data flows.",
    details:
      "Integrated Modbus/DNPR protocol devices with Clean Display Units for real-time temperature-humidity and pressure acquisition and visualization with 21 CFR standards in SCADA and a database historian.",
    tech: ["Modbus / DNPR", "SCADA", "Database historian", "21 CFR"],
  },
  {
    index: "04",
    title: "Energy Monitoring & Substation Automation",
    industry: "Manufacturing · Electrical substations · Power plants",
    signal: "SAS / SCADA",
    summary: "Unified substation parameters and consumption reporting in centralized SCADA.",
    details:
      "Monitored and controlled power consumption and parameters across multiple substations by integrating local SAS to centralized SCADA through OPC DA and industrial networking, with consumption reports and historian support.",
    tech: ["Local SAS", "Centralized SCADA", "OPC DA", "Historian"],
  },
  {
    index: "05",
    title: "Environment Monitoring System",
    industry: "Pharmaceutical industry",
    signal: "MQTT / 21 CFR",
    summary: "Extended environmental monitoring from SCADA into cloud dashboards.",
    details:
      "Integrated Modbus/DNPR and Zigbee wireless devices to monitor temperature, humidity and pressure with real-time acquisition, SCADA, cloud monitoring and dashboards over MQTT. The system included controlled user access, audit trail functionality, secure electronic data storage and timestamped records of critical system activities for 21 CFR Part 11 compliance.",
    tech: ["Modbus / DNPR", "Zigbee", "MQTT", "Cloud dashboards"],
  },
  {
    index: "06",
    title: "Centralized SCADA System",
    industry: "Emcure Pharmaceuticals",
    signal: "TRENDS / ALARMS",
    summary: "Centralized warehouse temperature monitoring across locations.",
    details:
      "Designed for monitoring warehouse temperatures across all locations, with tabular data, graphical trends, visual alarms for values beyond predefined limits, and SCADA compliance with 21 CFR Part 11 requirements for data integrity, security and audit trail.",
    tech: ["SCADA", "Trends", "Visual alarms", "21 CFR Part 11"],
  },
  {
    index: "07",
    title: "Aviation Fuel Handling Automation",
    industry: "Aviation fuel stations",
    signal: "PLC / SCADA",
    summary: "Automated aviation fuel storage and distribution with safety interlocks.",
    details:
      "Designed and developed PLC and SCADA systems for fuel storage and distribution using Schneider TM241/M340 for logic programming and interlocks. Developed AVEVA Plant SCADA 2018R2 screens for real-time monitoring, alarming, reports, batch operation and historical trends; integrated flow meters, pressure transmitters and level sensors; and conducted FAT and SAT with client teams.",
    tech: ["Schneider TM241 / M340", "AVEVA Plant SCADA", "FAT / SAT", "Safety interlocks"],
  },
  {
    index: "08",
    title: "Gas Insulated Substation Automation",
    industry: "Electrical substations",
    signal: "IEC 61850 / PRP",
    summary: "Integrated GIS automation, HMI, analog signals and redundant networking.",
    details:
      "Worked with Schneider PLCs TM241 and M340, Schneider and Kinco HMI design, 4–20 mA analog signal integration, Modbus TCP/IP communication, IEC 61850 protocol integration, Kalkitech gateway configuration and PRP network redundancy.",
    tech: ["Schneider PLC", "HMI", "IEC 61850", "PRP redundancy"],
  },
];

const languages = [
  { name: "English", level: "Full Professional Proficiency", code: "EN" },
  { name: "Gujarati", level: "Native/Bilingual Proficiency", code: "GU" },
  { name: "Hindi", level: "Professional Working Proficiency", code: "HI" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo-lockup ${compact ? "logo-lockup--compact" : ""}`} aria-label="Rahul Rajpal logo">
      <span className="logo-mark" aria-hidden="true">
        <span className="logo-r logo-r--one">R</span>
        <span className="logo-r logo-r--two">R</span>
        <i />
      </span>
      {!compact && (
        <span className="logo-type">
          <strong>RAHUL</strong>
          <span>RR / 08</span>
        </span>
      )}
    </span>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, copy, index }: { eyebrow: string; title: string; copy: string; index: string }) {
  return (
    <div className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="section-copy">{copy}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project, expanded, onToggle }: { project: Project; expanded: boolean; onToggle: () => void }) {
  return (
    <motion.article
      layout
      className={`project-card ${expanded ? "project-card--expanded" : ""}`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <button className="project-card__button" onClick={onToggle} aria-expanded={expanded}>
        <div className="project-card__topline">
          <span className="project-number">{project.index}</span>
          <span className="project-signal">{project.signal}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-industry">{project.industry}</p>
        <p className="project-summary">{project.summary}</p>
        <span className="project-card__action">
          {expanded ? "Collapse brief" : "Open project brief"}
          <ChevronDown size={16} className={expanded ? "rotate-180" : ""} />
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.35, ease }}
        className="project-card__details"
      >
        <div className="project-card__details-inner">
          <p>{project.details}</p>
          <div className="tag-row">
            {project.tech.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return (localStorage.getItem("rahul-theme") as Theme) || "dark";
    } catch {
      return "dark";
    }
  });
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState("home");

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("rahul-theme", theme);
    } catch {
      // localStorage may be unavailable in privacy contexts.
    }
  }, [theme]);

  useEffect(() => {
    const sections = ["home", "about", "skills", "experience", "projects", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id && sections.includes(visible.target.id)) setActiveNav(visible.target.id);
      },
      { rootMargin: "-20% 0px -65%" },
    );
    sections.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const navItems = useMemo(
    () => [
      ["about", "About"],
      ["skills", "Skills"],
      ["experience", "Experience"],
      ["projects", "Projects"],
      ["education", "Education"],
    ],
    [],
  );

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`site-shell site-shell--${theme}`}>
      {loading && (
        <motion.div className="loader" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 0.56, duration: 0.35 }} onAnimationComplete={() => setLoading(false)}>
          <div className="loader__inner">
            <Logo compact />
            <div className="loader__line"><span /></div>
            <p>INITIALIZING / RR-08</p>
          </div>
        </motion.div>
      )}

      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <div className="grid-overlay" />

      <header className="site-header">
        <a href="#home" className="brand-link" onClick={() => scrollTo("home")}>
          <Logo />
        </a>
        <nav className={`site-nav ${mobileOpen ? "site-nav--open" : ""}`} aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? "is-active" : ""} onClick={() => scrollTo(id)}>
              {label}
            </a>
          ))}
          <a href="#contact" className="nav-contact" onClick={() => scrollTo("contact")}>
            Let’s connect <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="header-tools">
          <button className="icon-button theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero__copy">
            <Reveal>
              <p className="eyebrow eyebrow--signal"><span className="pulse-dot" /> AVAILABLE FOR THE NEXT SYSTEM</p>
              <h1>Industrial systems,<br /><span>made legible.</span></h1>
              <p className="hero__title">SR. ENGINEER — BUSINESS DEVELOPMENT <i>/</i> INDUSTRIAL AUTOMATION <i>/</i> SCADA <i>/</i> IIoT</p>
              <p className="hero__summary">Automation and IIoT professional with 8 years of experience across industrial automation, SCADA, PLC, HMI, system integration, commissioning and end-to-end project execution.</p>
              <div className="hero__actions">
                <button className="primary-button" onClick={() => scrollTo("projects")}>Explore the work <ArrowDown size={17} /></button>
                <a className="text-button" href="/Rahul_Rajpal_CV_Updated.pdf" download>Download resume <Download size={16} /></a>
              </div>
              <div className="hero__meta">
                <span><MapPin size={15} /> Ahmedabad, Gujarat</span>
                <span><BriefcaseBusiness size={15} /> Business development · IIoT</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="hero__visual" delay={0.16}>
            <div className="visual-frame">
              <div className="visual-frame__top"><span>LIVE PROFILE / 001</span><span className="visual-status"><i /> ONLINE</span></div>
              <div className="signal-orbit">
                <div className="orbit orbit--one" />
                <div className="orbit orbit--two" />
                <div className="orbit orbit--three" />
                <div className="orbit-core orbit-core--photo">
                  <img src="/assets/rahul-rajpal.png" alt="Rahul Rajpal" />
                </div>
                <span className="orbit-label orbit-label--top">PLC</span>
                <span className="orbit-label orbit-label--right">SCADA</span>
                <span className="orbit-label orbit-label--bottom">IIoT</span>
                <span className="orbit-label orbit-label--left">FAT / SAT</span>
              </div>
              <div className="visual-readout"><span>FIELD SIGNAL</span><strong>8<span> yrs</span></strong><em>experience</em></div>
              <div className="visual-bars" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>
            </div>
            <div className="hero-sticker"><Sparkles size={16} /><span>PRECISION<br />IN MOTION</span></div>
          </Reveal>
          <div className="hero__scroll"><span>SCROLL TO TRACE THE SYSTEM</span><ArrowDown size={15} /></div>
        </section>

        <section id="about" className="section-shell section-shell--border section-about">
          <Reveal><SectionHeading index="01" eyebrow="Profile / 01" title="A career built close to the signal." copy="From panel wiring to plant-wide data, the work has stayed rooted in making industrial environments more observable, reliable and ready to move." /></Reveal>
          <div className="about-grid">
            <Reveal className="about-lead" delay={0.1}>
              <p className="large-copy">Currently working in business development at Sonepar, Rahul brings an execution-first background to industrial digitalization: project planning, engineering coordination, FAT/SAT, commissioning, customer and vendor coordination, and troubleshooting across automation environments.</p>
              <div className="about-rule"><span>FIELD NOTE</span><p>Industrial communication + compliant data flows + practical delivery.</p></div>
            </Reveal>
            <Reveal className="about-stats" delay={0.18}>
              <div className="stat-card"><span>EXPERIENCE</span><strong>08</strong><em>years</em></div>
              <div className="stat-card"><span>EXECUTED PROJECTS</span><strong>08</strong><em>systems</em></div>
              <div className="stat-card"><span>CORE DOMAINS</span><strong>07</strong><em>competencies</em></div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section-shell section-shell--border">
          <Reveal><SectionHeading index="02" eyebrow="Capability map / 02" title="The stack behind the work." copy="A practical mix of automation engineering, industrial communication, data acquisition and delivery discipline." /></Reveal>
          <div className="capability-grid">
            {competencies.map((item, index) => {
              const Icon = item.icon;
              return <Reveal key={item.label} delay={index * 0.05}><div className="capability-card"><div className="capability-icon"><Icon size={19} /></div><span className="capability-number">0{index + 1}</span><h3>{item.label}</h3><p>{item.detail}</p></div></Reveal>;
            })}
          </div>
          <Reveal className="tool-cloud" delay={0.1}>
            <div className="tool-cloud__label"><Wrench size={15} /> TECHNICAL SIGNALS</div>
            <div className="tag-row">{tools.map((tool) => <span className="tag tag--large" key={tool}>{tool}</span>)}</div>
          </Reveal>
        </section>

        <section id="experience" className="section-shell section-shell--border">
          <Reveal><SectionHeading index="03" eyebrow="Career signal / 03" title="Experience in motion." copy="A progression through manufacturing utilities, panels, project engineering, IIoT and business development." /></Reveal>
          <div className="timeline">
            {experiences.map((item, index) => (
              <Reveal key={`${item.company}-${item.role}`} delay={index * 0.08} className="timeline-row">
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                <div className="timeline-main">
                  <div className="timeline-heading"><div><h3>{item.role}</h3><p>{item.company}</p></div><div className="timeline-meta">{item.dates && <span><CalendarDays size={14} /> {item.dates}</span>}{item.location && <span><MapPin size={14} /> {item.location}</span>}{item.current && <span className="current-badge"><i /> CURRENT</span>}</div></div>
                  {item.bullets.length > 0 && <ul>{item.bullets.map((bullet) => <li key={bullet}><Check size={14} /> <span>{bullet}</span></li>)}</ul>}
                  {item.bullets.length === 0 && <p className="timeline-note">Current role in business development, as listed in the resume.</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell section-shell--border">
          <Reveal><SectionHeading index="04" eyebrow="Project archive / 04" title="Systems that leave a trace." copy="Eight executed projects across power, process, pharmaceutical, oil & gas, electrical and aviation environments." /></Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => <Reveal key={project.index} delay={(index % 2) * 0.07}><ProjectCard project={project} expanded={activeProject === project.index} onToggle={() => setActiveProject(activeProject === project.index ? null : project.index)} /></Reveal>)}
          </div>
        </section>

        <section id="education" className="section-shell section-shell--border section-education">
          <Reveal><SectionHeading index="05" eyebrow="Foundation / 05" title="Built on electrical engineering." copy="The academic base and languages that support the work across technical and stakeholder-facing environments." /></Reveal>
          <div className="foundation-grid">
            <Reveal className="education-card" delay={0.1}><div className="foundation-icon"><FileText size={21} /></div><p className="eyebrow">EDUCATION / 2017</p><h3>B.Tech — Electrical Engineering</h3><p>Narnarayan Shashtri Institute of Technology</p><span className="location-line"><MapPin size={14} /> Ahmedabad</span></Reveal>
            <Reveal className="languages-card" delay={0.16}><div className="foundation-icon"><Languages size={21} /></div><p className="eyebrow">LANGUAGE MATRIX</p><div className="language-list">{languages.map((language) => <div className="language-row" key={language.name}><span className="language-code">{language.code}</span><div><strong>{language.name}</strong><small>{language.level}</small></div><ArrowUpRight size={16} /></div>)}</div></Reveal>
          </div>
        </section>

        <section id="contact" className="section-shell section-shell--border contact-section">
          <Reveal className="contact-panel">
            <div className="contact-panel__glow" />
            <div className="contact-panel__copy"><p className="eyebrow eyebrow--signal">CONTACT / OPEN CHANNEL</p><h2>Let’s connect<br /><span>on the next system.</span></h2><p>For business development conversations, industrial automation initiatives or IIoT project coordination.</p></div>
            <div className="contact-list">
              <a href="mailto:rajpalrahul1995@gmail.com" className="contact-link"><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small><strong>rajpalrahul1995@gmail.com</strong></span><ArrowUpRight size={16} /></a>
              <a href="tel:+919601989078" className="contact-link"><span className="contact-icon"><Phone size={17} /></span><span><small>PHONE</small><strong>+91-9601989078</strong></span><ArrowUpRight size={16} /></a>
              <div className="contact-link contact-link--static"><span className="contact-icon"><MapPin size={17} /></span><span><small>BASE</small><strong>Ahmedabad, Gujarat</strong></span></div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" onClick={() => scrollTo("home")}><Logo /></a>
        <p>Industrial automation · SCADA · IIoT</p>
        <a href="#home" className="back-top" onClick={() => scrollTo("home")}>BACK TO TOP <ArrowUp size={14} /></a>
      </footer>
    </div>
  );
}
