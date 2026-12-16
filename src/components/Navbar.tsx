"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { Sparkles, Moon, Sun } from "lucide-react";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme-change", callback);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

/** Floating navigation bar with scroll progress indicator and dark mode toggle. */
export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const darkMode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const handleScroll = () => {
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setProgress(Math.round(scrolled));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50"
    >
      <div className="bg-white dark:bg-dark-card border-[3px] border-bubblegum dark:border-lavender rounded-2xl shadow-[0_6px_0_0_#cdb4db] flex items-center justify-between px-3 py-2 transition-colors">
        <div className="flex items-center gap-3">
          <div className="bg-bubblegum p-2 rounded-lg border-2 border-white shadow-sm">
            <Sparkles className="text-white" size={20} aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-pixel text-[8px] text-bubblegum dark:text-lavender leading-none uppercase">
              Exp: {progress}%
            </span>
            <span className="font-bold text-gray-700 dark:text-gray-200 tracking-tight">
              NZABBKR
            </span>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-1">
          <li>
            <NavLink href="#" num="01" label="Home" />
          </li>
          <li aria-hidden="true">
            <Divider />
          </li>
          <li>
            <NavLink href="#about" num="02" label="Profile" />
          </li>
          <li aria-hidden="true">
            <Divider />
          </li>
          <li>
            <NavLink href="#inventory" num="03" label="Equipments" />
          </li>
          <li aria-hidden="true">
            <Divider />
          </li>
          <li>
            <NavLink href="#quests" num="04" label="Quest" />
          </li>
          <li aria-hidden="true">
            <Divider />
          </li>
          <li>
            <NavLink href="#contact" num="05" label="Contact" />
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="font-pixel text-[7px] text-gray-400 uppercase">
              Progress
            </span>
            <div
              role="progressbar"
              aria-label="Page scroll progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-24 h-3 bg-pink-100 dark:bg-gray-700 rounded-full overflow-hidden border border-pink-200 dark:border-gray-600"
            >
              <div
                className="h-full bg-bubblegum transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            className="bg-bubblegum dark:bg-lavender border-2 border-white text-white p-2 rounded-xl shadow-[4px_4px_0_0_#cdb4db] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
          >
            <Sun
              size={20}
              fill="white"
              className="hidden dark:block"
              aria-hidden="true"
            />
            <Moon
              size={20}
              fill="white"
              className="block dark:hidden"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  num,
  label,
}: {
  href: string;
  num: string;
  label: string;
}) {
  return (
    <a
      href={href}
      className="group flex flex-col items-center px-4 py-1 cursor-pointer transition-all hover:-translate-y-1"
    >
      <span className="text-[10px] font-pixel text-gray-400 group-hover:text-green-400">
        {num}
      </span>
      <span className="font-bold text-gray-600 dark:text-gray-300 group-hover:text-green-400 uppercase text-xs">
        {label}
      </span>
    </a>
  );
}

function Divider() {
  return <div className="w-0.5 h-6 bg-pink-100 mx-1" />;
}
