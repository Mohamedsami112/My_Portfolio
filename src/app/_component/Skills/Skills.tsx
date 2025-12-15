"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";


const skills = [
  { name: "Data Cleaning" },
  { name: "Microsoft Excel" },
  { name: "Python" },
  { name: "Data Storytelling",},
  { name: "DAX" },
  { name: "Power Query" },
  { name: "Data Modeling" },
  { name: "Problem Solving" },
  { name: "Dashboards"},
  { name: "GitHub" },

];

export default function Skills() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
    >
      <motion.div style={{ scale, y, opacity }} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-3">
          My Skills
        </h2>
        <p className="text-lg">
          Technologies and tools I work with.
        </p>
      </motion.div>

      <motion.div
        style={{ scale, y, opacity }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 max-w-6xl"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}

            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex flex-col items-center justify-center bg-slate-50 text-slate-900 
         dark:bg-slate-950 dark:text-slate-100
  duration-300 dark:hover:bg-slate-800 hover:bg-slate-300 rounded-2xl shadow-2xl p-6 cursor-pointer transition-colors">
            <p className="font-bold text-lg py-5">{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
