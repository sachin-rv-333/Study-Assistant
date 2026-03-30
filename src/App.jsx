import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import { motion } from "framer-motion";

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const storedPrefs = window.localStorage.getItem("theme");
      if (typeof storedPrefs === "string") {
        return storedPrefs;
      }
      const userMedia = window.matchMedia("(prefers-color-scheme: dark)");
      if (userMedia.matches) {
        return "dark";
      }
    }
    return "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === "dark" ? "light" : "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-indigo-200 dark:selection:bg-indigo-900">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <Hero />
        <Dashboard />
      </main>
      <footer className="w-full text-center p-6 text-sm text-gray-500 dark:text-gray-400 mt-20 border-t border-gray-200 dark:border-gray-800">
        <p>&copy; {new Date().getFullYear()} AI Study Assistant. All rights reserved.</p>
        <p className="mt-1">Built with React, Vite & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
