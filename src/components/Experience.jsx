"use client"
import { motion } from "framer-motion";
import { fadeUp } from "@/utils/animations";

export default function Experience() {
  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}  className="h-full rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
    <section
      id="experience"
      className="h-full rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
    >
      <h3 className="mb-6 text-2xl font-black text-slate-950">
        Experience Timeline
      </h3>

      <div className="space-y-6 border-l-2 border-teal-100 pl-6">
        <div className="relative">
          <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-white bg-teal-500" />

          <p className="text-sm font-bold text-slate-500">Jul 2022 – Present</p>

          <h4 className="mt-2 text-xl font-black text-slate-950">
            Full Stack Developer
          </h4>

          <p className="mt-1 text-base font-bold text-teal-600">
            Samarth Meditech Pvt. Ltd. | Hubli, India
          </p>

          <p className="mt-3 text-base leading-7 text-slate-600">
            Leading end-to-end web and mobile application development using
            React.js, React Native, Python, Django, Flask, Node.js, MySQL, and
            AWS cloud services.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["React.js", "Python", "Django", "Node.js", "AWS", "MySQL"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <div className="relative">
          <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-white bg-violet-500" />

          <p className="text-sm font-bold text-slate-500">Dec 2021 – May 2022</p>

          <h4 className="mt-2 text-xl font-black text-slate-950">
            Software Developer Intern
          </h4>

          <p className="mt-1 text-base font-bold text-teal-600">
            Sathvik Softech | Hubli, India
          </p>

          <p className="mt-3 text-base leading-7 text-slate-600">
            Contributed to enterprise web applications using Python, Flask, and
            React.js. Assisted in API development, debugging, testing, and
            reusable UI component development.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Python", "Flask", "React.js", "APIs"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
    </motion.section>
  );
}