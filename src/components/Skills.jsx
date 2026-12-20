import { motion } from "framer-motion";
import { FiCode, FiSmartphone, FiLayers, FiZap } from "react-icons/fi";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiPostman,
  SiMui,
  SiShadcnui,
  SiReactquery,
  SiFirebase,
  SiFramer,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

const marqueeItems = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", lightColor: "#111111" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React Native", icon: TbBrandReactNative, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Redux", icon: SiRedux, color: "#9B72CF" },
  { name: "Express.js", icon: SiExpress, color: "#a1a1aa", lightColor: "#27272a" },
  { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "React Query", icon: SiReactquery, color: "#FF4154" },
];

// Categorized Stack Matrix (exact karandev.in screenshot 4 structure)
const stackCategories = [
  {
    index: "01",
    label: "Language",
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: FaJsSquare, color: "#F7DF1E" },
    ],
  },
  {
    index: "02",
    label: "Frontend",
    items: [
      { name: "HTML", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#264DE4" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#e4e4e7", lightColor: "#111111" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    index: "03",
    label: "Mobile",
    items: [
      { name: "React Native", icon: TbBrandReactNative, color: "#61DAFB" },
      { name: "iOS & Android", icon: FiSmartphone, color: "#a78bfa" },
    ],
  },
  {
    index: "04",
    label: "State & Data",
    items: [
      { name: "Redux Toolkit", icon: SiRedux, color: "#9B72CF" },
      { name: "React Query", icon: SiReactquery, color: "#FF4154" },
      { name: "REST APIs", icon: FiZap, color: "#34d399" },
    ],
  },
  {
    index: "05",
    label: "Backend & DB",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
      { name: "Express.js", icon: SiExpress, color: "#a1a1aa", lightColor: "#27272a" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    index: "06",
    label: "UI Libraries",
    items: [
      { name: "shadcn/ui", icon: SiShadcnui, color: "#e4e4e7", lightColor: "#18181b" },
      { name: "Material UI", icon: SiMui, color: "#007FFF" },
      { name: "Framer Motion", icon: SiFramer, color: "#f472b6" },
    ],
  },
  {
    index: "07",
    label: "Tools & Workflow",
    items: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#e4e4e7", lightColor: "#18181b" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Responsive UI", icon: FiLayers, color: "#60a5fa" },
    ],
  },
];

const Skills = ({ theme = "dark" }) => {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <section
      id="skills"
      className="py-14 border-t border-zinc-200/80 dark:border-white/[0.08] px-2 sm:px-4"
    >
      {/* Heading: exact mohanx.in `</> Tech Stack` style */}
      <div className="flex items-center gap-2.5 mb-7">
        <FiCode className="text-zinc-500 dark:text-zinc-400" size={22} />
        <h2 className="text-3xl sm:text-4xl font-serif italic text-zinc-900 dark:text-white tracking-tight">
          Tech Stack
        </h2>
      </div>

      {/* Smooth Infinite Pill Marquee (mohanx.in screenshot 1) */}
      <div className="marquee-track mask-fade-x overflow-hidden py-2 mb-10">
        <div className="flex w-max gap-3 animate-marquee">
          {repeated.map((item, idx) => {
            const Icon = item.icon;
            const iconColor =
              theme === "light" && item.lightColor ? item.lightColor : item.color;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.03] text-sm font-medium text-zinc-700 dark:text-zinc-200 whitespace-nowrap hover:border-zinc-400 dark:hover:border-white/25 transition-colors"
              >
                <Icon size={16} style={{ color: iconColor }} />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categorized Stack Matrix (karandev.in screenshot 4) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="border-t border-zinc-200 dark:border-white/[0.08] divide-y divide-zinc-200 dark:divide-white/[0.08]"
      >
        {stackCategories.map((cat) => (
          <div
            key={cat.index}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 py-4 items-start sm:items-center"
          >
            {/* Left index + label */}
            <div className="sm:col-span-4 flex items-center gap-3">
              <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-600 tabular-nums">
                {cat.index}
              </span>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {cat.label}
              </span>
            </div>

            {/* Right bordered tech chips */}
            <div className="sm:col-span-8 flex flex-wrap gap-2">
              {cat.items.map((item) => {
                const Icon = item.icon;
                const iconColor =
                  theme === "light" && item.lightColor
                    ? item.lightColor
                    : item.color;
                return (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border border-zinc-200 dark:border-white/[0.1] bg-white/75 dark:bg-white/[0.025] text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25 hover:text-zinc-900 dark:hover:text-white transition-all cursor-default"
                  >
                    <Icon size={13} style={{ color: iconColor }} />
                    <span>{item.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
