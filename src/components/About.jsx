import { motion } from "framer-motion";
import { FiUser, FiGlobe, FiSmartphone, FiServer } from "react-icons/fi";

const metrics = [
  { value: "1.5 yrs", label: "Frontend Experience" },
  { value: "100%", label: "SEO Optimization" },
  { value: "4 web", label: "Production Web Apps" },
  { value: "1 mobile", label: "React Native App" },
];

const pillars = [
  {
    icon: FiGlobe,
    title: "Web Platforms",
    desc: "Fast, SEO-friendly web apps built with React.js, Next.js & TypeScript.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile Apps",
    desc: "Cross-platform iOS & Android apps with React Native & Redux.",
  },
  {
    icon: FiServer,
    title: "Admin Dashboards",
    desc: "Data-dense administrative dashboards with live metrics & RBAC security.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-12 border-t border-zinc-200/80 dark:border-white/[0.08] px-2 sm:px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2.5 mb-7">
          <FiUser className="text-zinc-500 dark:text-zinc-400" size={20} />
          <h2 className="text-3xl sm:text-4xl font-serif italic text-zinc-900 dark:text-white tracking-tight">
            Snapshot
          </h2>
        </div>

        {/* Hairline Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border border-zinc-200 dark:border-white/[0.09] rounded-xl overflow-hidden bg-white/60 dark:bg-white/[0.02] divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-white/[0.09]">
          {metrics.map((m) => (
            <div key={m.label} className="p-4 sm:p-5">
              <div className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-white">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Clean 3-column focus pillars */}
        <div className="mt-5 grid sm:grid-cols-3 gap-3.5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/60 dark:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2 text-zinc-900 dark:text-zinc-100">
                  <Icon size={15} className="text-zinc-500 dark:text-zinc-400" />
                  <h3 className="text-sm font-semibold">{pillar.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Minimal code profile card */}
        <div className="mt-5 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-zinc-950 text-zinc-200 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-[11px] text-zinc-400">
                developer.profile.ts
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">
              active
            </span>
          </div>
          <pre className="p-4 font-mono text-xs leading-relaxed overflow-x-auto text-zinc-300">
            <code>
              <span className="text-purple-400">export const</span>{" "}
              <span className="text-sky-400">developer</span> = &#123;
              {"\n"}  name: <span className="text-emerald-300">&quot;Raushan Kumar&quot;</span>,
              {"\n"}  role: <span className="text-emerald-300">&quot;Frontend Developer&quot;</span>,
              {"\n"}  experience: <span className="text-emerald-300">&quot;1.5 yrs&quot;</span>,
              {"\n"}  company: <span className="text-emerald-300">&quot;Where U Elevate&quot;</span>,
              {"\n"}  location: <span className="text-emerald-300">&quot;New Delhi, India&quot;</span>,
              {"\n"}  building: <span className="text-amber-300">&quot;WhatsApp AI Agent (Client)&quot;</span>
              {"\n"}&#125;;
            </code>
          </pre>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
