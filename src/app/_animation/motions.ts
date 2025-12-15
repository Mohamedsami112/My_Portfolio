import { Variants } from "framer-motion";

/* 🌟 BASIC */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.3, ease: "easeInOut" } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

/* 🔍 ZOOM */
export const zoomIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.3, ease: "easeOut" } },
};

/* 💫 FLOAT */
export const floatMotion: Variants = {
  hover: {
    y: -5,
    transition: { duration: 0.8, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" },
  },
};

export const floatShape: Variants = {
  animate: {
    y: [0, -20, 0],
    x: [0, 10, 0],
    rotate: [0, 10, -10, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};

/* 🖱️ HOVER */
export const rotate360: Variants = {
  initial: { rotate: 0 },
  hover: { rotate: 360, transition: { duration: 1.3, ease: "easeInOut" } },
};
export const hoverEffect: Variants = {
  initial: {
    scale: 1,
    boxShadow: "0 0 25px rgba(59,130,246,0.4)", // اللون الأساسي
  },
  hover: {
    scale: 1.4, // تكبير بسيط
    boxShadow: "0 0 45px rgba(59,130,246,0.8)", // إضاءة أقوى وقت الـ hover
    transition: {
      duration: 1.5,
      ease: "backInOut",
    },
  },
};
export const hoverScale: Variants = {
  hover: { scale: 1.05, transition: { duration: 0.4, ease: "easeInOut" } },
  tap: { scale: 0.95 },
};

/* 🔹 SCROLL */
export const scrollFadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

export const scrollFadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

export const scrollFadeInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 1.3, ease: "easeOut" } },
};
export const containerStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.25 } },
};

export const itemFade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 1.3, ease: "easeOut" } },
};
export const floatIcon: Variants = {
  animate: {
    y: [0, -15, 0],
    x: [0, 5, 0],
    rotate: [0, 15, -15, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
};
