import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { playClickSound } from "../utils/sound";

const ScrollToTop = ({ soundEnabled }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        playClickSound(soundEnabled);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      aria-label="Scroll to top"
      title="Back to top"
      className={`fixed bottom-6 right-5 sm:right-8 z-30 w-9 h-9 rounded-md border border-zinc-300 dark:border-white/[0.12] bg-white/85 dark:bg-[#141414]/90 backdrop-blur-md flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-white/25 transition-all duration-200 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <FiArrowUp size={15} />
    </button>
  );
};

export default ScrollToTop;
