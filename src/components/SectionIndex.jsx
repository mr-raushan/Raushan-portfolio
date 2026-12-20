import { playClickSound } from "../utils/sound";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SectionIndex = ({ activeSection, soundEnabled }) => {
  const scrollTo = (id) => {
    playClickSound(soundEnabled);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Section index"
      className="hidden xl:flex fixed right-8 2xl:right-14 top-1/2 -translate-y-1/2 z-20 flex-col gap-3"
    >
      <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-400 dark:text-zinc-600 uppercase mb-1 pl-4">
        Index
      </span>
      <ul className="space-y-2">
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <li key={sec.id}>
              <button
                type="button"
                onClick={() => scrollTo(sec.id)}
                className="group flex items-center gap-2.5 text-left focus:outline-none"
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    isActive
                      ? "w-4 bg-zinc-900 dark:bg-white"
                      : "w-1.5 bg-zinc-300 dark:bg-zinc-700 group-hover:w-3 group-hover:bg-zinc-500 dark:group-hover:bg-zinc-400"
                  }`}
                />
                <span
                  className={`text-xs transition-colors duration-200 ${
                    isActive
                      ? "text-zinc-900 dark:text-white font-medium"
                      : "text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
                  }`}
                >
                  {sec.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default SectionIndex;
