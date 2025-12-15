'use client'
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {

 
  FaLinkedin,
  FaFacebook,
  FaChartBar,
  FaProjectDiagram,
  FaPython,
  FaWhatsapp,
} from "react-icons/fa";
import { floatShape, floatIcon } from "../../_animation/motions";
import {  MdFilterAlt } from "react-icons/md";






export default function Hero() {
  const heroRef = useRef(null);

  const name = "Mohamed Sami Abdelbasat";
  const roles = ["Data Analyst ", "Power BI Developer "];

  const [displayedRole, setDisplayedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // typing effect
  useEffect(() => {
    const typingSpeed = 150;
    const deletingSpeed = 100;

    const timeout = setTimeout(() => {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        setDisplayedRole(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        setDisplayedRole(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex - 1 === 0) {
          setDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, deleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex, roles]);



  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden  px-4 md:px-16`}
    >



      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        variants={floatShape}
        animate="animate"
      >

        <motion.div
          className="absolute top-20 left-1/2 text-white"
          variants={floatIcon}
          animate="animate"
        >

          <FaChartBar className="w-10 h-10 text-blue-400" />
        </motion.div>


        <motion.div
          className="absolute top-1/2 left-5 md:left-16 lg:left-32  text-white"
          variants={floatIcon}
          animate="animate"
        >

          <FaProjectDiagram className="w-10 h-10 text-black dark:text-white" />
        </motion.div>


        <motion.div
          className="absolute top-1/2 right-10 text-white"
          variants={floatIcon}
          animate="animate"
        >
          <FaPython className="w-10 h-10 text-yellow-400/70" />
        </motion.div>


        <motion.div
          className="absolute bottom-20 left-1/2 text-white"
          variants={floatIcon}
          animate="animate"
        >
          <MdFilterAlt className="w-10 h-10 text-blue-600" />
        </motion.div>


      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center gap-6">
        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-widest drop-shadow-lg">
          {name}
        </h1>

        {/* Animated Role */}
        <p className="text-xl md:text-2xl drop-shadow-md mt-2">
          {displayedRole}
          <span className="blinking-cursor">|</span>
        </p>

        {/* Social Media Icons */}
        <div className="flex gap-6 mt-4">
          {[
            { icon: FaWhatsapp, link: "https://wa.me/201211186953" },
            { icon: FaLinkedin, link: "https://www.linkedin.com/in/mohamed-sami-600849224/" },
            { icon: FaFacebook, link: "https://www.facebook.com/mohamed.sami.570999/" },
          ].map(({ icon: Icon, link }, index) => (
            <motion.a
              key={index}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <Icon className="w-7 h-7 transition-all" />
            </motion.a>
          ))}
        </div>


        <motion.button
          onClick={() => {
            const section = document.getElementById("contact");
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="cursor-pointer px-6 py-3 bg-slate-400 hover:bg-slate-100 hover:border border-slate-400 dark:bg-slate-950 dark:hover:border dark:hover:bg-slate-800 dark:border-slate-400  font-bold rounded-xl shadow-lg mt-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Connect Me
        </motion.button>
      </div>

      {/* Blinking Cursor Animation */}
      <style jsx>{`
        .blinking-cursor {
          display: inline-block;
          width: 1ch;
          background-color: currentColor;
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0%,
          50%,
          100% {
            opacity: 1;
          }
          25%,
          75% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
