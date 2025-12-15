"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title="Toggle Theme"
      className="
        cursor-pointer w-10 h-10 flex items-center justify-center 
        rounded-full  
        shadow-lg hover:scale-110 transition-all duration-300
      "
    >
      {isDark ? <IoSunnyOutline size={20} /> : <IoMoonOutline size={20} />}
    </button>
  );
}
