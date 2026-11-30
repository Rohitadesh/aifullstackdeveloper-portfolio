"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/utils/animations";
import { skills } from "@/components/portfolioData";

export default function Skills() {
  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm" >
    <section
      id="skills"
      className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-2xl font-black text-slate-950">Skills</h3>
          <p className="mt-1 text-sm text-slate-500">
            Technologies I use for frontend, backend, cloud, and GenAI development.
          </p>
        </div>

      </div>

      <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => {
          const SkillIcon = skill.icon;
          const entranceOffset = index % 2 === 0 ? 26 : -26;

          return (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 28, x: entranceOffset, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
              whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.55, delay: index * 0.12, type: "spring", stiffness: 100, damping: 16 }}
              className={`min-w-0 rounded-3xl border border-slate-100 bg-slate-50 p-5 transition-colors hover:bg-white ${skill.title === "GenAI / RAG" ? "md:col-span-2" : ""}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-600">
                  <SkillIcon className="text-xl" />
                </div>

                <h4 className="text-lg font-black text-slate-950">
                  {skill.title}
                </h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => {
                  const ItemIcon = item.icon;

                  return (
                    <motion.span
                      key={item.name}
                      whileHover={{ y: -3, scale: 1.06, boxShadow: "var(--skill-hover-glow)" }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="skill-chip inline-flex cursor-default items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm"
                    >
                      <ItemIcon className="text-sm text-teal-600" />
                      {item.name}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
    </motion.section>
  );
}
