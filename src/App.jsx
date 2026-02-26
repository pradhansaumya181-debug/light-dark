import React from "react";
import DarkModeToggle from "./DarkModeToggle";

function App() {
  return (
    <div
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden
      bg-linear-to-r from-purple-500 via-pink-500 to-yellow-500
      dark:from-gray-900 dark:via-black dark:to-gray-800
      transition-all duration-700"
    >
      {/* Floating Glow Circles */}
      <div className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-300/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* Glass Card */}
      <div
        className="relative backdrop-blur-2xl bg-white/20 dark:bg-white/10
        border border-white/30 dark:border-white/20
        shadow-2xl rounded-3xl p-12 text-center
        transform transition duration-700 hover:scale-105"
      >
        <DarkModeToggle />

        <h1
          className="mt-6 text-5xl font-extrabold tracking-wide
          bg-linear-to-r from-white via-yellow-200 to-white
          dark:from-yellow-400 dark:via-orange-500 dark:to-yellow-400
          bg-clip-text text-transparent"
        >
          HELLO , SAUMYA
        </h1>

        <p className="mt-4 text-white/90 dark:text-gray-300">

        </p>
      </div>
    </div>
  );
}

export default App;
