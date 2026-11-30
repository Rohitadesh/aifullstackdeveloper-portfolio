"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/utils/animations";
import { projects } from "@/components/portfolioData";
import ProjectCard from "./ProjectCard";
export default function Projects({ onOpenProjects }) {
  const professionalProjects = projects.filter((project) => !project.personal);
  const personalProjects = projects.filter((project) => project.personal);

  return (
    <motion.section
  id="projects"
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="mt-5">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-2xl font-black">Projects</h3>

          <button onClick={()=>onOpenProjects(true)} className="text-left font-bold text-teal-600">
            View All Projects →
          </button>
        </div>

        <div className="space-y-8">
          <section>
            <h4 className="mb-4 text-lg font-black text-slate-800">Professional Projects</h4>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {professionalProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </motion.div>
          </section>

          <section>
            <h4 className="mb-4 text-lg font-black text-slate-800">Personal Projects</h4>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {personalProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </motion.div>
          </section>
        </div>
        {/* </div> */}
      </div>
    </motion.section>
  );
}
