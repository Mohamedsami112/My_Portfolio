"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import ProjectCard from "./ProjectCard";
import { projects } from "./ProjectsData";

export default function Projects() {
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
      id="projects"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20  overflow-hidden"
    >
      <motion.div style={{ scale, y, opacity }} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Featured Projects</h2>
        <p className="text-lg">
          Discover my latest web projects, crafted with modern technologies and clean design.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-y-12 gap-x-12 lg:gap-x-44 max-w-7xl">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} scale={scale} y={y} opacity={opacity} />
        ))}
      </div>
    </section>
  );
}
