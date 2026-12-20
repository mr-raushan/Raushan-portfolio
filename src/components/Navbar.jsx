import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiVolume2, FiVolumeX } from "react-icons/fi";
import { playToggleSound } from "../utils/sound";

const COUNTER_BASE = "https://api.counterapi.dev/v1/raushan-portfolio-mr-raushan/visits";
const SESSION_KEY = "rk_portfolio_visit_counted";
const CACHE_KEY = "rk_portfolio_visit_count";

const Navbar = ({ theme, onToggleTheme, soundEnabled, onToggleSound }) => {
  const [istTime, setIstTime] = useState("");
  const [views, setViews] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      return cached ? Number(cached) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Real persistent visitor counter via CounterAPI (increments once per browser session)
  useEffect(() => {
    let active = true;

    const trackVisit = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
        const url = alreadyCounted ? `${COUNTER_BASE}/` : `${COUNTER_BASE}/up`;
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        const count =
          typeof data?.count === "number"
            ? data.count
            : typeof data?.value === "number"
            ? data.value
            : null;
        if (count !== null && active) {
          setViews(count);
          localStorage.setItem(CACHE_KEY, String(count));
          if (!alreadyCounted) {
            sessionStorage.setItem(SESSION_KEY, "1");
          }
        }
      } catch {
        // Keep cached value if network/adblocker blocks counter API
      }
    };

    trackVisit();
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-[#fafafa]/80 dark:bg-[#0a0a0a]/80 border-b border-zinc-200/80 dark:border-white/[0.07]">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Monogram */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 focus:outline-none shrink-0"
          aria-label="Raushan Kumar Home"
        >
          <span className="inline-flex items-center justify-center font-mono font-bold text-sm tracking-tighter bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 px-2 py-0.5 rounded-[4px] group-hover:scale-105 transition-transform">
            RK
          </span>
          <span className="hidden sm:inline font-mono text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
            raushan.dev
          </span>
        </a>

        {/* Right slim status: Visitor Counter + IST + Sound + Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* karandev.in-inspired live views badge */}
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.03] font-mono text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums"
            title="Total portfolio visits"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-zinc-900 dark:text-white">
              {views !== null ? views.toLocaleString() : "—"}
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">
              {views === 1 ? "view" : "views"}
            </span>
          </div>

          {istTime && (
            <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              <span>IN · {istTime}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              playToggleSound(true, !soundEnabled);
              onToggleSound();
            }}
            className="w-8 h-8 rounded-md border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
            title={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
            aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
          >
            {soundEnabled ? <FiVolume2 size={14} /> : <FiVolumeX size={14} />}
          </button>

          <button
            type="button"
            onClick={() => {
              playToggleSound(soundEnabled, theme === "dark");
              onToggleTheme();
            }}
            className="w-8 h-8 rounded-md border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <FiSun size={14} /> : <FiMoon size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
