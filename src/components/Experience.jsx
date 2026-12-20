import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
  {
    number: "01",
    role: "Frontend Developer",
    company: "Where U Elevate",
    location: "India",
    duration: "Sep 2025 — Present",
    current: true,
    status: "Current",
    description:
      "Built production-grade web applications, enterprise administrative portals, and cross-platform mobile apps using React.js, Next.js, TypeScript, and React Native. Focused on frontend performance, fast page load times, better user experience, and SEO.",
    achievements: [
      "Converted a website to Next.js — optimized performance, page load time, user experience & achieved 100% SEO",
      "Built scalable web applications and enterprise administrative control centers",
      "Delivered cross-platform mobile features with push notification feeds & offline caching",
      "Optimized client state management & REST API integrations across production suites",
    ],
    tech: [
      "React.js",
      "Next.js",
      "TypeScript",
      "React Native",
      "Redux Toolkit",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    role: "Frontend Developer Intern",
    company: "Digital Guruji",
    location: "India",
    duration: "2025",
    current: false,
    status: "Completed",
    description:
      "Built responsive corporate websites and promotional landing pages using HTML5, CSS3, and JavaScript. Improved page load speeds and collaborated on frontend UI bug resolution.",
    achievements: [
      "Engineered responsive website layouts and interactive frontend components",
      "Collaborated on frontend bug fixes, cross-browser debugging, and layout polish",
      "Optimized website load times and mobile UI responsiveness",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Git", "Responsive Design"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-14 border-t border-zinc-200/80 dark:border-white/[0.08] px-2 sm:px-4"
    >
      <div className="flex items-center gap-2.5 mb-8">
        <FiBriefcase className="text-zinc-500 dark:text-zinc-400" size={20} />
        <h2 className="text-3xl sm:text-4xl font-serif italic text-zinc-900 dark:text-white tracking-tight">
          Experience
        </h2>
      </div>

      <div className="space-y-5">
        {experiences.map((exp, idx) => (
          <motion.article
            key={exp.number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.18] transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 pt-1.5">
                  {exp.number}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-white tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiMapPin size={11} />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <FiCalendar size={11} />
                      {exp.duration}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                  exp.current
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "border-zinc-200 dark:border-white/[0.1] bg-zinc-100 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    exp.current ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
                  }`}
                />
                {exp.status}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {exp.description}
            </p>

            <ul className="mt-4 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
              {exp.achievements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-zinc-400 dark:text-zinc-600 font-mono text-xs mt-1">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-white/[0.07] flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/[0.09] bg-zinc-50 dark:bg-white/[0.03] font-mono text-[11px] text-zinc-600 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
