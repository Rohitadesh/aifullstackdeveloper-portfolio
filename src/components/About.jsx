"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/utils/animations";

export default function About() {
  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
    >
       <section
      id="about"
      className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
    >
      <div>
        <h3 className="mb-4 text-2xl font-black text-slate-950">About Me</h3>

        <p className="text-base leading-8 text-slate-600">
          Full Stack Developer with 4+ years of experience building scalable web
          and mobile applications. I work across frontend, backend, database,
          cloud deployment, API integration, and performance optimization.
        </p>

        <p className="mt-4 text-base leading-8 text-slate-600">
          I love turning complex business problems into clean, simple, secure,
          and efficient software solutions.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <h4 className="text-2xl font-black text-teal-600">4+</h4>
          <p className="text-xs font-semibold text-slate-500">Years Experience</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <h4 className="text-2xl font-black text-teal-600">20+</h4>
          <p className="text-xs font-semibold text-slate-500">Projects Delivered</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <h4 className="text-2xl font-black text-teal-600">85%</h4>
          <p className="text-xs font-semibold text-slate-500">Uptime Achieved</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <h4 className="text-2xl font-black text-teal-600">70%</h4>
          <p className="text-xs font-semibold text-slate-500">Performance Improved</p>
        </div>
      </div>
    </section>
    </motion.section>
  );
}
