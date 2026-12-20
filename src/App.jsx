import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingDock from "./components/FloatingDock";
import SectionIndex from "./components/SectionIndex";
import ScrollToTop from "./components/ScrollToTop";
import RabbitPet from "./components/RabbitPet";

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
];

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("portfolio-theme") || "dark";
    }
    return "dark";
  });

  const [rabbitEnabled, setRabbitEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Lightweight scroll spy for FloatingDock & SectionIndex
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const toggleRabbit = () => setRabbitEnabled((prev) => !prev);
  const toggleSound = () => setSoundEnabled((prev) => !prev);

  return (
    <div className="relative min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 bg-dotted-grid transition-colors duration-300">
      {/* Autonomous & Cursor-Following Pixel Rabbit Pet */}
      <RabbitPet enabled={rabbitEnabled} />

      {/* Top Slim Utility Bar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* Right-side Minimal Index Sidebar (desktop wide screens, karandev.in style) */}
      <SectionIndex activeSection={activeSection} soundEnabled={soundEnabled} />

      {/* Centered Editorial Column framed by subtle vertical hairline rails */}
      <main className="relative max-w-[780px] mx-auto px-4 sm:px-6 md:border-x border-zinc-200/70 dark:border-white/[0.06] bg-[#fafafa]/70 dark:bg-[#0a0a0a]/60 backdrop-blur-[1px]">
        <Hero
          rabbitEnabled={rabbitEnabled}
          onToggleRabbit={toggleRabbit}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />
        <About />
        <Skills theme={theme} />
        <Projects soundEnabled={soundEnabled} />
        <Experience />
        <Contact soundEnabled={soundEnabled} />
        <Footer soundEnabled={soundEnabled} />
      </main>

      {/* Subtle Scroll-to-Top Square Button */}
      <ScrollToTop soundEnabled={soundEnabled} />

      {/* Floating Frosted Bottom Dock (mohanx.in style) */}
      <FloatingDock
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        rabbitEnabled={rabbitEnabled}
        onToggleRabbit={toggleRabbit}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}

export default App;
