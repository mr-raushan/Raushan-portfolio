import {
  FiHome,
  FiFolder,
  FiCode,
  FiBriefcase,
  FiSun,
  FiMoon,
  FiMail,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import { playClickSound, playToggleSound } from "../utils/sound";

const navItems = [
  { id: "hero", label: "Home", icon: FiHome },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "skills", label: "Stack", icon: FiCode },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "contact", label: "Contact", icon: FiMail },
];

const FloatingDock = ({
  activeSection,
  theme,
  onToggleTheme,
  rabbitEnabled,
  onToggleRabbit,
  soundEnabled,
}) => {
  const scrollTo = (id) => {
    playClickSound(soundEnabled);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-2">
      <nav
        aria-label="Primary dock navigation"
        className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-2xl bg-white/85 dark:bg-[#171717]/85 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.65)]"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeSection === item.id ||
            (item.id === "hero" && activeSection === "about");
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              title={item.label}
              aria-label={item.label}
              className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-white/[0.14] dark:text-white shadow-sm"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.08]"
              }`}
            >
              <Icon size={17} strokeWidth={1.9} />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Hairline divider */}
        <span className="w-px h-6 bg-zinc-200 dark:bg-white/[0.12] mx-1" />

        {/* Toggle Running Rabbit Companion */}
        <button
          type="button"
          onClick={() => {
            playToggleSound(soundEnabled, !rabbitEnabled);
            onToggleRabbit();
          }}
          title={rabbitEnabled ? "Hide running rabbit" : "Show running rabbit"}
          aria-label={rabbitEnabled ? "Hide running rabbit" : "Show running rabbit"}
          className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
            rabbitEnabled
              ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.08]"
          }`}
        >
          <HiOutlineSparkles size={18} />
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
            {rabbitEnabled ? "Rabbit: ON" : "Rabbit: OFF"}
          </span>
        </button>

        {/* Theme Switcher */}
        <button
          type="button"
          onClick={() => {
            playToggleSound(soundEnabled, theme === "dark");
            onToggleTheme();
          }}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
          aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
          className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-all duration-200"
        >
          {theme === "dark" ? <FiSun size={17} /> : <FiMoon size={17} />}
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </button>
      </nav>
    </div>
  );
};

export default FloatingDock;
