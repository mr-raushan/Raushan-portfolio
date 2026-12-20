import { FiArrowUp } from "react-icons/fi";
import { playClickSound } from "../utils/sound";

const Footer = ({ soundEnabled }) => {
  const scrollToTop = () => {
    playClickSound(soundEnabled);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.08] mt-6 pt-8 pb-28 px-2 sm:px-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
            Raushan Kumar
          </span>
          <span>·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <p className="font-mono text-[11px] text-center">
          Built with React &amp; Tailwind CSS.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <span>Back to top</span>
          <FiArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
