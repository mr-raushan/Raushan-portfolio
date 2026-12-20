import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFolder,
  FiGrid,
  FiList,
  FiArrowUpRight,
  FiX,
  FiCheck,
} from "react-icons/fi";
import { FaReact, FaGithub, FaNodeJs, FaWhatsapp } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiFirebase,
  SiFramer,
  SiJavascript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { playClickSound } from "../utils/sound";

const TECH_ICONS = {
  "React.js": { icon: FaReact, bg: "bg-[#0e2a35]", color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, bg: "bg-zinc-900", color: "#ffffff" },
  TypeScript: { icon: SiTypescript, bg: "bg-[#152d4a]", color: "#3178C6" },
  "Tailwind CSS": { icon: SiTailwindcss, bg: "bg-[#0e2938]", color: "#38BDF8" },
  Redux: { icon: SiRedux, bg: "bg-[#24173a]", color: "#a78bfa" },
  "Redux Toolkit": { icon: SiRedux, bg: "bg-[#24173a]", color: "#a78bfa" },
  "React Native": { icon: TbBrandReactNative, bg: "bg-[#0e2a35]", color: "#61DAFB" },
  Firebase: { icon: SiFirebase, bg: "bg-[#2f260c]", color: "#FFCA28" },
  "Framer Motion": { icon: SiFramer, bg: "bg-[#2d1628]", color: "#f472b6" },
  JavaScript: { icon: SiJavascript, bg: "bg-[#2f2a0c]", color: "#F7DF1E" },
  "REST APIs": { icon: FaNodeJs, bg: "bg-[#14291b]", color: "#4ade80" },
  "Chart Integration": { icon: FaReact, bg: "bg-[#14291b]", color: "#34d399" },
  WhatsApp: { icon: FaWhatsapp, bg: "bg-[#112e1d]", color: "#25D366" },
};

// Isometric line-art SVG diagrams matched to each real project
function BlueprintArtwork({ type }) {
  if (type === "whatsapp-ai") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          {/* Left incoming chat bubble */}
          <rect x="26" y="34" width="66" height="40" rx="8" fill="#ffffff" stroke="#52525b" />
          <path d="M36 48 H78 M36 56 H68" stroke="#71717a" />
          <circle cx="40" cy="66" r="2.5" fill="#25D366" stroke="none" />
          <path d="M47 66 H66" stroke="#25D366" />
          <path d="M92 54 H112" stroke="#a1a1aa" strokeDasharray="3 2" />

          {/* Center AI Agent node */}
          <rect x="112" y="28" width="46" height="52" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.3" />
          <circle cx="135" cy="48" r="9" fill="#ffffff" stroke="#10b981" />
          <path d="M135 42 V54 M129 48 H141" stroke="#10b981" strokeWidth="1.2" />
          <text
            x="135"
            y="71"
            textAnchor="middle"
            fill="#065f46"
            stroke="none"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            AI
          </text>

          {/* Right automated reply bubble */}
          <path d="M158 54 H178" stroke="#a1a1aa" strokeDasharray="3 2" />
          <rect x="178" y="34" width="60" height="40" rx="8" fill="#f4f4f5" stroke="#52525b" />
          <path d="M188 48 H228 M188 56 H220 M188 64 H210" stroke="#3f3f46" />
        </g>
      </svg>
    );
  }
  if (type === "nextjs-migration") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          {/* Browser card */}
          <rect x="30" y="18" width="122" height="74" rx="6" fill="#ffffff" />
          <path d="M30 31 H152" stroke="#d4d4d8" />
          <circle cx="40" cy="24.5" r="1.5" fill="#a1a1aa" />
          <circle cx="47" cy="24.5" r="1.5" fill="#a1a1aa" />
          <circle cx="54" cy="24.5" r="1.5" fill="#a1a1aa" />
          <text
            x="91"
            y="54"
            textAnchor="middle"
            fill="#18181b"
            stroke="none"
            fontSize="12"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            NEXT.JS
          </text>
          <path d="M52 65 H130" stroke="#71717a" />
          <rect x="64" y="72" width="54" height="10" rx="3" fill="#ecfdf5" stroke="#10b981" />
          <text
            x="91"
            y="79.5"
            textAnchor="middle"
            fill="#047857"
            stroke="none"
            fontSize="6.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            FAST LOAD
          </text>

          {/* Dashed arrow */}
          <path d="M154 55 H174" stroke="#52525b" strokeDasharray="3 2" />
          <path d="M170 51 L175 55 L170 59" stroke="#52525b" />

          {/* 100 SEO Score ring */}
          <circle cx="206" cy="55" r="28" fill="#ffffff" stroke="#e4e4e7" strokeWidth="5" />
          <circle cx="206" cy="55" r="28" stroke="#10b981" strokeWidth="4" />
          <text
            x="206"
            y="54"
            textAnchor="middle"
            fill="#18181b"
            stroke="none"
            fontSize="14"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            100
          </text>
          <text
            x="206"
            y="66"
            textAnchor="middle"
            fill="#047857"
            stroke="none"
            fontSize="7.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            SEO
          </text>
        </g>
      </svg>
    );
  }
  if (type === "web-dashboard") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M55 68 L108 42 L152 64 L99 90 Z" fill="#ffffff" />
          <path d="M68 67 L104 49" stroke="#3f3f46" />
          <path d="M76 72 L120 50" stroke="#71717a" strokeDasharray="2 2" />
          <path d="M84 77 L112 63" stroke="#a1a1aa" />
          <path d="M118 42 L176 14 L216 34 L158 62 Z" fill="#f4f4f5" />
          <path d="M132 41 L168 23" stroke="#18181b" />
          <path d="M142 46 L186 24" stroke="#71717a" />
          <rect x="148" y="34" width="22" height="10" rx="2" transform="rotate(-26 148 34)" fill="#dbeafe" stroke="#3b82f6" />
          <circle cx="80" cy="40" r="8" stroke="#52525b" strokeDasharray="2 2" />
          <path d="M76 40 L84 40 M80 36 L80 44" stroke="#52525b" />
          <path d="M188 76 L216 62 L232 70 L204 84 Z" fill="#ffffff" />
          <path d="M112 88 L142 74 L168 87 L138 101 Z" fill="#f4f4f5" />
        </g>
      </svg>
    );
  }
  if (type === "analytics-grid") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M72 28 L188 12 L202 82 L86 98 Z" fill="#ffffff" />
          <path d="M72 28 L188 12 L190 22 L74 38 Z" fill="#f4f4f5" />
          <path d="M98 84 L106 83 L104 60 L96 61 Z" fill="#d1fae5" stroke="#10b981" />
          <path d="M116 81 L124 80 L121 48 L113 49 Z" fill="#f4f4f5" />
          <path d="M134 79 L142 78 L138 40 L130 41 Z" fill="#dbeafe" stroke="#3b82f6" />
          <path d="M152 76 L160 75 L157 52 L149 53 Z" fill="#f4f4f5" />
          <path d="M170 74 L178 73 L174 36 L166 37 Z" fill="#d1fae5" stroke="#10b981" />
          <rect x="28" y="48" width="38" height="24" rx="4" fill="#ffffff" stroke="#52525b" />
          <path d="M35 57 H58 M35 63 H50" stroke="#71717a" />
          <rect x="198" y="34" width="38" height="24" rx="4" fill="#ffffff" stroke="#52525b" />
          <path d="M205 44 L214 50 L228 40" stroke="#10b981" strokeWidth="1.4" />
        </g>
      </svg>
    );
  }
  if (type === "landing-preview") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="64" y="16" width="132" height="78" rx="6" fill="#ffffff" />
          <path d="M64 30 H196" stroke="#d4d4d8" />
          <circle cx="74" cy="23" r="1.5" fill="#a1a1aa" />
          <circle cx="81" cy="23" r="1.5" fill="#a1a1aa" />
          <rect x="78" y="40" width="54" height="8" rx="2" fill="#e4e4e7" stroke="#52525b" />
          <path d="M78 56 H124 M78 63 H114" stroke="#a1a1aa" />
          <rect x="78" y="72" width="32" height="12" rx="3" fill="#dbeafe" stroke="#3b82f6" />
          <circle cx="164" cy="60" r="19" stroke="#e4e4e7" strokeWidth="4" />
          <path d="M164 41 A19 19 0 1 1 146 66" stroke="#10b981" strokeWidth="3.5" />
          <text x="164" y="64" textAnchor="middle" fill="#18181b" stroke="none" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            95+
          </text>
        </g>
      </svg>
    );
  }
  if (type === "ecommerce-suite") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="24" width="54" height="66" rx="5" fill="#ffffff" />
          <rect x="52" y="32" width="38" height="24" rx="2" fill="#f4f4f5" stroke="#71717a" />
          <path d="M52 66 H84 M52 73 H74" stroke="#a1a1aa" />
          <rect x="52" y="79" width="24" height="6" rx="2" fill="#dbeafe" stroke="#3b82f6" />
          <rect x="108" y="18" width="58" height="72" rx="5" fill="#ffffff" />
          <rect x="116" y="26" width="42" height="26" rx="2" fill="#e0f2fe" stroke="#0284c7" />
          <path d="M116 62 H152 M116 69 H142" stroke="#71717a" />
          <rect x="176" y="30" width="46" height="58" rx="5" fill="#f4f4f5" />
          <circle cx="199" cy="48" r="10" fill="#ffffff" stroke="#52525b" />
          <path d="M195 48 L198 51 L204 45" stroke="#10b981" strokeWidth="1.5" />
          <path d="M186 68 H212 M186 75 H204" stroke="#71717a" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 110" className="w-full h-24 sm:h-28 text-zinc-700" fill="none">
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="106" y="10" width="48" height="90" rx="8" fill="#ffffff" strokeWidth="1.2" />
        <path d="M122 16 H138" stroke="#a1a1aa" strokeWidth="1.5" />
        <rect x="113" y="24" width="34" height="22" rx="3" fill="#ede9fe" stroke="#7c3aed" />
        <path d="M115 54 H145 M115 61 H136" stroke="#71717a" />
        <rect x="114" y="68" width="32" height="10" rx="2" fill="#f4f4f5" />
        <path d="M122 92 H138" stroke="#52525b" strokeWidth="1.5" />
        <rect x="34" y="28" width="56" height="22" rx="4" fill="#ffffff" stroke="#52525b" />
        <circle cx="44" cy="39" r="3.5" fill="#10b981" stroke="none" />
        <path d="M52 36 H82 M52 42 H74" stroke="#71717a" />
        <rect x="170" y="56" width="58" height="22" rx="4" fill="#ffffff" stroke="#52525b" />
        <path d="M178 64 H216 M178 70 H206" stroke="#71717a" />
      </g>
    </svg>
  );
}

// Strictly Raushan's real projects (from his prompt + original repo titles, zero invented names)
const projectsData = [
  {
    id: "01",
    catId: "client",
    name: "WhatsApp AI Agent",
    subtitle: "Client Project · In Development",
    role: "Frontend Developer",
    badge: "Client Project",
    status: "Building",
    summary:
      "Currently building a WhatsApp AI Agent for a client.",
    description:
      "Currently developing a WhatsApp AI Agent solution for a client, focused on clean user flows and real-world automation.",
    highlights: [
      "Currently building for a client (in active development)",
    ],
    tech: ["WhatsApp"],
    mockType: "whatsapp-ai",
  },
  {
    id: "02",
    catId: "web",
    name: "Next.js Website Migration",
    subtitle: "Performance & 100% SEO",
    role: "Frontend Developer",
    badge: "Next.js Conversion",
    status: "Completed",
    summary:
      "Converted an existing website to Next.js — optimized performance, made page load time fast, improved user experience, and achieved 100% SEO.",
    description:
      "Converted an existing website to Next.js with a complete focus on performance optimization, fast page load time, improved user experience, and 100% SEO.",
    highlights: [
      "Converted existing website to Next.js",
      "Optimized overall performance and made page load time fast",
      "Improved user experience across devices",
      "Achieved 100% SEO score",
    ],
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    mockType: "nextjs-migration",
  },
  {
    id: "03",
    catId: "web",
    name: "EdTech & Mentorship Web Platform",
    subtitle: "Web Application",
    role: "Frontend Developer",
    badge: "Web Application",
    status: "Working",
    summary:
      "Scalable self-discovery & e-learning platform with dynamic mentorship dashboards, course catalogs, and state-driven progress trackers.",
    description:
      "Architected and delivered a modern digital learning & mentorship web platform. Designed modular user interfaces, interactive mentorship workflows, dynamic course catalogs, and state-driven progress trackers.",
    highlights: [
      "Built dynamic user mentorship dashboards & course flows",
      "Integrated secure REST API endpoints with Redux state management",
      "Optimized load times with sleek dark-mode UI",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    mockType: "web-dashboard",
  },
  {
    id: "04",
    catId: "web",
    name: "Enterprise Admin & Analytics Portal",
    subtitle: "Internal Operations Tool",
    role: "Frontend Developer",
    badge: "Internal Operations Tool",
    status: "Working",
    summary:
      "Real-time data visualization & SaaS management center for monitoring live metrics, managing user permissions, and operational reporting.",
    description:
      "Engineered an enterprise administrative control center for monitoring live application metrics, managing user permissions, managing content feeds, and analyzing real-time operational reporting.",
    highlights: [
      "Role-based access control & granular authorization UI",
      "Integrated real-time interactive analytical charts & metrics",
      "Optimized data grid rendering for large dataset handling",
    ],
    tech: ["React.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Chart Integration"],
    mockType: "analytics-grid",
  },
  {
    id: "05",
    catId: "web",
    name: "High-Conversion Corporate Web Suite",
    subtitle: "SEO & Web Vitals 95+",
    role: "Frontend Developer",
    badge: "SEO & Web Vitals 95+",
    status: "Working",
    summary:
      "Conversion-focused brand landing experience with sub-second page performance, search engine indexing, and responsive micro-animations.",
    description:
      "Designed and developed pixel-perfect corporate web suites tailored for maximum user engagement, sub-second page performance, search engine indexing, and responsive micro-animations.",
    highlights: [
      "Top-tier Lighthouse performance score (95+)",
      "Fluid micro-animations built with Framer Motion",
      "Pixel-perfect responsive design across all screen sizes",
    ],
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Framer Motion"],
    mockType: "landing-preview",
  },
  {
    id: "06",
    catId: "web",
    name: "Full-Stack E-Commerce & Marketplace Suite",
    subtitle: "Marketplace Platform",
    role: "Frontend Developer",
    badge: "Marketplace Platform",
    status: "Working",
    summary:
      "Shopping & digital store engine with product search filters, cart persistence, secure payment gateway integrations, and order views.",
    description:
      "Contributed to building a scalable e-commerce & marketplace web suite. Developed product search filters, shopping cart persistence, secure payment gateway integrations, and order management views.",
    highlights: [
      "Built dynamic product search filter engine & catalog views",
      "Integrated secure payment API & checkout workflows",
      "Designed responsive cart management & order status feeds",
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Redux"],
    mockType: "ecommerce-suite",
  },
  {
    id: "07",
    catId: "mobile",
    name: "Cross-Platform Mobile Application",
    subtitle: "iOS & Android App",
    role: "Frontend Developer",
    badge: "iOS & Android App",
    status: "Working",
    summary:
      "React Native mobile app with real-time push notification feeds, infinite scroll pagination, native touch interactions, and offline caching.",
    description:
      "Architected and built core mobile app features from scratch using React Native. Implemented real-time push notification feeds, infinite scroll pagination, native touch interactions, and offline caching.",
    highlights: [
      "Cross-platform React Native app architecture",
      "Implemented push notifications lifecycle & offline caching",
      "Smooth 60 FPS UI transitions & native gesture handling",
    ],
    tech: ["React Native", "TypeScript", "Redux", "Firebase", "REST APIs"],
    mockType: "mobile-frame",
  },
];

const categories = [
  { id: "all", label: "All (7)" },
  { id: "client", label: "Client / AI (1)" },
  { id: "web", label: "Web (5)" },
  { id: "mobile", label: "Mobile (1)" },
];

const Projects = ({ soundEnabled }) => {
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.catId === activeTab);

  return (
    <section
      id="projects"
      className="py-14 border-t border-zinc-200/80 dark:border-white/[0.08] px-2 sm:px-4"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2.5">
          <FiFolder className="text-zinc-500 dark:text-zinc-400" size={22} />
          <h2 className="text-3xl sm:text-4xl font-serif italic text-zinc-900 dark:text-white tracking-tight">
            Projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03]">
            {categories.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setActiveTab(tab.id);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-white/[0.14] dark:text-white"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03]">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setViewMode("list");
              }}
              aria-label="List view"
              title="List view"
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-zinc-900 text-white dark:bg-white/[0.14] dark:text-white"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <FiList size={15} />
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setViewMode("grid");
              }}
              aria-label="Grid view"
              title="Grid view"
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === "grid"
                  ? "bg-zinc-900 text-white dark:bg-white/[0.14] dark:text-white"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <FiGrid size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Grid / List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 gap-6"
            : "flex flex-col gap-5"
        }
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const visibleTech = project.tech.slice(0, 3);
            const remainingCount = project.tech.length - visibleTech.length;
            const isBuilding = project.status === "Building";
            const isCompleted = project.status === "Completed";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setSelectedProject(project);
                }}
                className={`group cursor-pointer rounded-2xl border border-transparent hover:border-zinc-300/80 dark:hover:border-white/[0.12] transition-all duration-300 ${
                  viewMode === "list"
                    ? "grid sm:grid-cols-12 gap-5 p-3 border-zinc-200 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02]"
                    : "flex flex-col p-1.5 -mx-1.5 hover:bg-zinc-100/60 dark:hover:bg-white/[0.02]"
                }`}
              >
                {/* Blueprint Isometric Preview Thumbnail */}
                <div
                  className={`relative rounded-2xl bg-blueprint-grid border border-zinc-200 dark:border-white/[0.09] overflow-hidden flex flex-col justify-between p-4 select-none ${
                    viewMode === "list" ? "sm:col-span-5 aspect-[16/10]" : "aspect-[16/10]"
                  }`}
                >
                  <div className="text-center pt-0.5">
                    <div className="font-serif text-lg sm:text-xl text-zinc-900 leading-tight line-clamp-1">
                      {project.name}
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5 tracking-tight">
                      {project.subtitle}
                    </div>
                  </div>

                  <div className="transition-transform duration-500 group-hover:scale-[1.04]">
                    <BlueprintArtwork type={project.mockType} />
                  </div>

                  <span className="absolute bottom-2 right-3 font-mono text-[9px] text-zinc-400">
                    @mr-raushan
                  </span>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span className="w-8 h-8 rounded-full bg-white border border-zinc-300 shadow flex items-center justify-center text-zinc-900">
                      <FiArrowUpRight size={15} />
                    </span>
                    <a
                      href="https://github.com/mr-raushan"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="View GitHub"
                      className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 shadow flex items-center justify-center text-white hover:bg-zinc-700"
                    >
                      <FaGithub size={14} />
                    </a>
                  </div>
                </div>

                {/* Card Meta Below Preview */}
                <div
                  className={`flex flex-col justify-between ${
                    viewMode === "list" ? "sm:col-span-7 py-1" : "pt-3.5 px-1 pb-1 flex-1"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-white tracking-tight group-hover:text-[#2563eb] dark:group-hover:text-sky-400 transition-colors leading-snug">
                        {project.name}
                      </h3>
                      <FiArrowUpRight
                        size={18}
                        className="text-zinc-400 dark:text-zinc-500 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-white transition-all shrink-0"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech icons + status badge row */}
                  <div className="mt-4 pt-1 flex items-center justify-between gap-3">
                    <div className="flex items-center">
                      <div className="flex items-center -space-x-1.5">
                        {visibleTech.map((techName) => {
                          const meta = TECH_ICONS[techName] || {
                            icon: FaReact,
                            bg: "bg-zinc-800",
                            color: "#e4e4e7",
                          };
                          const Icon = meta.icon;
                          return (
                            <span
                              key={techName}
                              title={techName}
                              className={`w-7 h-7 rounded-full ${meta.bg} border border-white dark:border-[#0a0a0a] ring-1 ring-zinc-200 dark:ring-white/[0.1] flex items-center justify-center`}
                            >
                              <Icon size={13} style={{ color: meta.color }} />
                            </span>
                          );
                        })}
                      </div>
                      {remainingCount > 0 && (
                        <span className="ml-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                          +{remainingCount} more
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${
                        isBuilding
                          ? "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                          : isCompleted
                          ? "border-blue-500/35 bg-blue-500/10 text-blue-700 dark:text-blue-400"
                          : "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isBuilding
                            ? "bg-rose-500 animate-pulse"
                            : isCompleted
                            ? "bg-blue-500"
                            : "bg-emerald-500"
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#111111] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:scale-105 transition-transform"
              >
                <FiX size={16} />
              </button>

              <div className="bg-blueprint-grid border-b border-zinc-200 dark:border-white/[0.08] p-5">
                <div className="text-center mb-2">
                  <div className="font-serif text-2xl sm:text-3xl text-zinc-900">
                    {selectedProject.name}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {selectedProject.subtitle}
                  </div>
                </div>
                <BlueprintArtwork type={selectedProject.mockType} />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]">
                    {selectedProject.badge}
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    {selectedProject.role}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {selectedProject.description}
                </p>

                <div className="mt-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                    Key Highlights
                  </div>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <FiCheck className="text-emerald-500 mt-1 shrink-0" size={14} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-white/[0.08]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-white/[0.04] font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
