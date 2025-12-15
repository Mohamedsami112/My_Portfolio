"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Home, User, FolderGit2, Mail, Code } from "lucide-react";
import ThemeToggle from "../ThemeSwitcher/ThemeSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [radius, setRadius] = useState(120);
  const menuRef = useRef<HTMLDivElement>(null);

  const links = [
    { href: "#hero", icon: <Home size={22} />, label: "Home" },
    { href: "#about", icon: <User size={22} />, label: "About" },
    { href: "#skills", icon: <Code size={22} />, label: "Skills" },
    { href: "#projects", icon: <FolderGit2 size={22} />, label: "Projects" },
    { href: "#contact", icon: <Mail size={22} />, label: "Contact" },
    { type: "theme", component: <ThemeToggle /> },
  ];

  // 👇 تتبع حركة الماوس
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = menuRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 👇 تغيير المسافة حسب حجم الشاشة
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) setRadius(80); // موبايل
      else if (window.innerWidth < 768) setRadius(100); // تابلت
      else setRadius(120); // كمبيوتر
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSmoothScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <div
      ref={menuRef}
      className="fixed bottom-8 right-6 md:bottom-12 md:right-12 z-50 perspective-[1000px]"
    >
      <AnimatePresence>
        {open &&
          links.map((link, i) => {
            const startAngle = 60;
            const endAngle = 210;
            const angleStep = (endAngle - startAngle) / (links.length - 1);
            const angle = (startAngle + i * angleStep) * (Math.PI / 180);
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            return (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x,
                  y: -y,
                  opacity: 1,
                  scale: 1,
                  rotateY: mousePos.x * 0.05,
                  rotateX: -mousePos.y * 0.05,
                }}
                exit={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute"
              >
                {link.type === "theme" ? (
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full 
                               bg-slate-400 dark:bg-slate-950 hover:bg-slate-100 
                               hover:border hover:border-slate-400 
                               dark:border dark:border-slate-400
                               dark:hover:bg-slate-800 text-gray-800 dark:text-white font-bold
                               shadow-lg md:hover:scale-125 transition-all duration-300"
                  >
                    {link.component}
                  </div>
                ) : (
                  <button
                    onClick={() => handleSmoothScroll(link.href!)}
                    title={link.label}
                    className="cursor-pointer w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full 
                               bg-slate-400 hover:bg-slate-100 border border-slate-400 
                               dark:bg-slate-950 dark:hover:bg-slate-800 dark:border-slate-400 
                               text-gray-800 dark:text-white font-bold shadow-lg 
                               transition-all duration-300 md:hover:scale-125"
                  >
                    {link.icon}
                  </button>
                )}
              </motion.div>
            );
          })}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
        animate={{
          rotate: open ? 180 : 0,
        }}
        transition={{ duration: 0.4 }}
        className= {`${open?'bg-slate-100 border  dark:border dark:bg-slate-800 ':'bg-slate-400 border-slate-400 dark:bg-slate-950 dark:border-slate-400'}w-15 h-15 p-6 md:p-0 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all font-bold cursor-pointer`}
      >
        {open ? "✖" : "☰"}
      </motion.button> 
    </div>
  );
}
