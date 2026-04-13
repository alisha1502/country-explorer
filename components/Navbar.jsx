"use client"

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="bg-blue-600 dark:bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-md transition-colors duration-300">
      
      <Link href="/" className="text-2xl font-bold tracking-wide hover:opacity-80">
        🌍 Country Explorer
      </Link>

      {/* Toggle Switch */}
      <div className="flex items-center gap-3">
        
        {/* Sun icon */}
        <span className="text-lg">☀️</span>

        {/* The Switch Track */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none
            ${darkMode ? "bg-indigo-500" : "bg-white/30"}`}
        >
          {/* The Switch Knob */}
          <span
            className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md 
              transform transition-transform duration-300
              ${darkMode ? "translate-x-7" : "translate-x-0"}`}
          />
        </button>

        {/* Moon icon */}
        <span className="text-lg">🌙</span>

      </div>
    </nav>
  );
}