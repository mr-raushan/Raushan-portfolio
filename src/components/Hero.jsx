import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiVolume2,
  FiVolumeX,
  FiZap,
  FiFileText,
  FiMail,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiCheckBadge } from "react-icons/hi2";
import { RiMapPin2Line } from "react-icons/ri";
import heroBanner from "../assets/hero-banner.jpg";
import landingPageAvatar from "../assets/landingPage_avatar.jpg";
import resume from "../assets/raushan.pdf";
import { playClickSound, playToggleSound } from "../utils/sound";

const roles = [
  "React Developer",
  "Next.js Developer",
  "Frontend Developer",
  "Web Developer",
];

const Hero = ({
  rabbitEnabled,
  onToggleRabbit,
  soundEnabled,
  onToggleSound,
}) => {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="pt-6 sm:pt-8 pb-8">
      {/* Banner Container */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative"
      >
        <div className="relative h-40 sm:h-48 md:h-52 w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.09] bg-zinc-900">
          <img
            src={heroBanner}
            alt="Atmospheric developer banner"
            className="w-full h-full object-cover object-center scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10 font-mono text-[10px] text-zinc-200 flex items-center gap-1.5">
            <RiMapPin2Line size={11} className="text-amber-400" />
            <span>New Delhi, India</span>
          </div>
        </div>

        {/* Handwritten "HIRE ME" curved arrow annotation */}
        <div className="hidden sm:flex flex-col items-center absolute -left-16 md:-left-20 bottom-[-28px] select-none pointer-events-none">
          <span className="font-hand text-lg font-semibold tracking-wide text-zinc-500 dark:text-zinc-400 -rotate-12">
            HIRE ME
          </span>
          <svg
            width="44"
            height="48"
            viewBox="0 0 44 48"
            fill="none"
            className="text-zinc-400 dark:text-zinc-500 ml-5 -mt-1"
          >
            <path
              d="M8 4C6 22 14 34 36 40"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M29 33L37 40L27 43"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Overlapping Avatar + Utility Buttons + Status Pill */}
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4 -mt-14 sm:-mt-16 relative z-10">
          <div className="flex items-end gap-3">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#fafafa] dark:border-[#0a0a0a] bg-[#f1f0eb] dark:bg-[#e9e8e3] overflow-hidden shadow-xl ring-1 ring-zinc-300/70 dark:ring-white/15 shrink-0"
            >
              <img
                src={landingPageAvatar}
                alt="Raushan Kumar avatar"
                className="w-full h-full object-cover object-top scale-125 translate-y-2"
              />
            </motion.div>

            {/* Mini circular utility toggles right beside avatar */}
            <div className="flex items-center gap-2 pb-1.5">
              <button
                type="button"
                onClick={() => {
                  playToggleSound(soundEnabled, !rabbitEnabled);
                  onToggleRabbit();
                }}
                title={
                  rabbitEnabled
                    ? "Running rabbit is active (click to pause)"
                    : "Show running rabbit"
                }
                aria-label={rabbitEnabled ? "Disable rabbit pet" : "Enable rabbit pet"}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${rabbitEnabled
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-zinc-900/90 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
              >
                <FiZap size={14} />
              </button>

              <button
                type="button"
                onClick={() => {
                  playToggleSound(true, !soundEnabled);
                  onToggleSound();
                }}
                title={soundEnabled ? "Sound FX on" : "Sound FX off"}
                aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
                className="w-8 h-8 rounded-full border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-zinc-900/90 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {soundEnabled ? <FiVolume2 size={14} /> : <FiVolumeX size={14} />}
              </button>
            </div>
          </div>

          {/* Right-aligned green availability pill */}
          <div className="pb-1.5">
            <a
              href="#contact"
              onClick={() => playClickSound(soundEnabled)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-zinc-900/90 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/50 transition-colors shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Work</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Name, Fixed Frontend Developer Role Box & Intro Copy */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="mt-5 px-2 sm:px-4"
      >
        <h1 className="flex items-center gap-2.5 text-4xl sm:text-5xl font-serif italic tracking-tight text-zinc-900 dark:text-white leading-none">
          <span>Raushan Kumar</span>
          <HiCheckBadge
            className="text-[#1d9bf0] text-2xl sm:text-[26px] shrink-0 mt-1"
            aria-label="Verified"
          />
        </h1>

        {/* Cycling Role Text inside Figma-style Selection Box */}
        <div className="mt-3 flex flex-wrap items-center gap-y-2 text-lg sm:text-xl text-zinc-500 dark:text-zinc-400">
          <span className="mr-2">I&apos;m a</span>
          <span className="relative inline-flex items-center px-2.5 py-0.5 border border-[#3b82f6] text-zinc-900 dark:text-white font-semibold tracking-tight bg-blue-500/[0.06]">
            <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white dark:bg-[#0a0a0a] border border-[#3b82f6]" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white dark:bg-[#0a0a0a] border border-[#3b82f6]" />
            <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white dark:bg-[#0a0a0a] border border-[#3b82f6]" />
            <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white dark:bg-[#0a0a0a] border border-[#3b82f6]" />
            <span className="inline-flex overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="inline-block whitespace-nowrap"
                >
                  {roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </div>

        {/* Crisp "about me." copy — strictly Raushan's real work */}
        <div className="mt-6 space-y-3.5 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm tracking-tight">
            about me.
          </p>

          <p>
            Hey! I&apos;m{" "}
            <strong className="text-zinc-900 dark:text-white font-semibold editorial-underline">
              Raushan
            </strong>{" "}
            — a{" "}
            <strong className="text-zinc-900 dark:text-white font-semibold">
              Frontend Developer
            </strong>{" "}
            at{" "}
            <strong className="text-zinc-900 dark:text-white font-semibold">
              Where U Elevate
            </strong>{" "}
            with{" "}
            <strong className="text-zinc-900 dark:text-white font-semibold">
              1.5 yrs of experience
            </strong>{" "}
            working with{" "}
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">
              React.js, Next.js, TypeScript
            </span>{" "}
            and{" "}
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">
              React Native
            </span>
            .
          </p>

          <p>
            Currently building a{" "}
            <a
              href="#projects"
              onClick={() => playClickSound(soundEnabled)}
              className="text-zinc-900 dark:text-zinc-100 font-medium editorial-underline"
            >
              WhatsApp AI Agent
            </a>{" "}
            for a client. Recently converted a website to{" "}
            <a
              href="#projects"
              onClick={() => playClickSound(soundEnabled)}
              className="text-zinc-900 dark:text-zinc-100 font-medium editorial-underline"
            >
              Next.js
            </a>{" "}
            — optimizing performance, achieving fast page load time, better user experience, and{" "}
            <strong className="text-zinc-900 dark:text-white font-semibold">
              100% SEO
            </strong>
            .
          </p>

          <p>
            Get my formal resume{" "}
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => playClickSound(soundEnabled)}
              className="text-zinc-900 dark:text-white font-semibold editorial-underline"
            >
              here.
            </a>
          </p>
        </div>

        {/* Action CTAs */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            onClick={() => playClickSound(soundEnabled)}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-medium shadow-sm transition-all duration-200 active:scale-[0.98]"
          >
            <span>Get in touch</span>
            <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClickSound(soundEnabled)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-white/[0.14] bg-white dark:bg-white/[0.04] hover:bg-zinc-100 dark:hover:bg-white/[0.09] text-zinc-800 dark:text-zinc-200 text-sm font-medium transition-all duration-200 active:scale-[0.98]"
          >
            <FiFileText size={15} className="text-zinc-500 dark:text-zinc-400" />
            <span>Resume</span>
          </a>
        </div>

        {/* Clean Monochrome Social Row */}
        <div className="mt-6 flex items-center gap-5 text-zinc-500 dark:text-zinc-400">
          <a
            href="https://github.com/mr-raushan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            onClick={() => playClickSound(soundEnabled)}
            className="hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/raushan-kumar-ba0a28273/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            onClick={() => playClickSound(soundEnabled)}
            className="hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:kraushan9056@gmail.com"
            aria-label="Email"
            title="kraushan9056@gmail.com"
            onClick={() => playClickSound(soundEnabled)}
            className="hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <FiMail size={20} />
          </a>
        </div>

        {/* Compact Currently Building Strip */}
        <div className="mt-6 flex items-center justify-between gap-4 px-4 py-3 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/75 dark:bg-white/[0.025]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <div className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                <span className="w-[2.5px] h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span
                  className="w-[2.5px] h-3.5 bg-emerald-500 rounded-full animate-pulse"
                  style={{ animationDelay: "180ms" }}
                />
                <span
                  className="w-[2.5px] h-2.5 bg-emerald-500 rounded-full animate-pulse"
                  style={{ animationDelay: "360ms" }}
                />
              </div>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Currently building
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                WhatsApp AI Agent
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                Client Project · In Progress
              </div>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Building
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
