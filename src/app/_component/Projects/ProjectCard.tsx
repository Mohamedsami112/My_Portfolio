"use client";
import { motion, MotionValue } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

import { BiRocket } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    image: string;
    live: string;
    code: string;
  };
  scale: MotionValue<number>;
  y: MotionValue<number>;
  opacity: MotionValue<number>;
}

export default function ProjectCard({ project, scale, y, opacity }: ProjectCardProps) {
  const [isHover, setIsHover] = useState(false);

  return (
    <motion.div
      style={{ scale, y, opacity }}
      className="relative rounded-2xl shadow-2xl overflow-hidden cursor-pointer
      bg-slate-50 text-slate-900 
         dark:bg-slate-950 dark:text-slate-100 
  duration-300"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <motion.div className="h-full w-full relative" transition={{ duration: 0.3, ease: "easeOut" }}>
        {/* صورة المشروع */}
        <motion.div
          animate={isHover ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="overflow-hidden rounded-t-2xl relative"
        >
          <Image
            src={project.image}
            alt={project.title}
            width={400}
            height={240}
            className="w-full h-60 object-cover"
          />
          <motion.div
          animate={isHover ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 dark:bg-slate-800/60 bg-slate-300/60 rounded-2xl pointer-events-none"
        />
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none gap-2">
          <motion.a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: -50, opacity: 0 }}
            animate={isHover ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-3 px-5 py-2 rounded-lg font-semibold shadow-md pointer-events-auto dark:bg-slate-950 bg-slate-50 dark:hover:bg-slate-800 hover:bg-slate-300"
          >
          <FaLinkedin className="text-3xl"/>
          </motion.a>

          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 50, opacity: 0 }}
            animate={isHover ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-3 px-5 py-2 rounded-lg font-semibold shadow-md pointer-events-auto dark:bg-slate-800 bg-slate-300 dark:hover:bg-slate-950 hover:bg-slate-50"
          >
            <BiRocket className="text-3xl"/> 
          </motion.a>
        </div>
        </motion.div>

        <div className="p-6">
          <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
        </div>
        
       
      </motion.div>
    </motion.div>
  );
}
