import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggleTheme}
      title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
      aria-label="Toggle Theme"
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/80 bg-base-200/80 text-base-content/80 transition hover:border-amber-500/50 hover:bg-base-200 hover:text-base-content"
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} className="text-amber-400" />}
    </button>
  );
};

export default ThemeToggle;
