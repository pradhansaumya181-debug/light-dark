import { useEffect, useState } from "react";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="flex justify-center">
      <button
        onClick={() => setDarkMode((prev) => !prev)}
        className="relative flex items-center w-24 h-12 rounded-full p-1
        transition-all duration-500
        bg-linear-to-r from-yellow-300 via-orange-400 to-pink-500
        dark:from-gray-700 dark:via-gray-800 dark:to-black shadow-lg"
      >
        <span
          className={`absolute left-1 top-1 w-10 h-10 rounded-full
          bg-white dark:bg-gray-900 shadow-md
          flex items-center justify-center text-xl
          transform transition-all duration-500
          ${darkMode ? "translate-x-12" : "translate-x-0"}`}
        >
          {darkMode ? "🌙" : "☀️"}
        </span>
      </button>
    </div>
  );
};

export default DarkModeToggle;
