"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import {
  SiReact,
  SiDjango,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiLangchain,
} from "react-icons/si";
import { FaRobot, FaDatabase, FaMobileAlt } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
const stackIcons = {
  "React.js": SiReact,
  "React Native": FaMobileAlt,
  Django: SiDjango,
  Flask: SiFlask,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MySQL: SiMysql,
  AWS: FaAws ,
  LangChain: SiLangchain,
  RAG: FaRobot,
  FAISS: FaDatabase,
  LLM: FaRobot,
};
export default function ProjectCard({ project }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
    <div className="h-full rounded-3xl border border-slate-200 bg-white/80 p-3 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl">
      {project.image ? (
        <div className="relative h-40 overflow-hidden rounded-2xl bg-slate-100 sm:h-44">
          <Image
            src={project.image}
            alt={`${project.title} dashboard screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className={`h-28 rounded-2xl bg-gradient-to-br ${project.color} p-4 sm:h-32`}>
          <div className="h-full rounded-xl bg-white/25 p-3">
            <div className="mb-2 h-2 w-20 rounded bg-white/80 sm:w-24" />
            <div className="mb-2 h-2 w-28 rounded bg-white/60 sm:w-32" />
            <div className="h-2 w-16 rounded bg-white/50 sm:w-20" />
          </div>
        </div>
      )}

      <div className="p-2 sm:p-3">
        <p className="mb-2 text-xs font-bold text-teal-600">
          {project.category}
        </p>

        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">{project.desc}</p>

        <div className="mt-4 flex flex-wrap gap-2">
      {project.stack.map((item) => {
            const Icon = stackIcons[item];

            return (
                <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700"
                >
                {Icon && <Icon className="text-xs" />}
                {item}
                </span>
            );
        })}
        </div>

        <button onClick={() => setDetailsOpen(true)} className="mt-5 text-sm font-bold text-teal-600">
          View Project →
        </button>
      </div>
    </div>
    <Dialog
      open={detailsOpen}
      onClose={() => setDetailsOpen(false)}
      maxWidth="md"
      fullWidth
      slotProps={{ paper: { className: "!rounded-3xl" } }}
      aria-labelledby={`project-title-${project.title.replaceAll(" ", "-")}`}
    >
      <DialogContent className="!p-0">
        <div className="relative p-5 sm:p-8">
          <IconButton
            onClick={() => setDetailsOpen(false)}
            aria-label="Close project details"
            className="!absolute !right-3 !top-3 z-10"
          >
            <Close />
          </IconButton>

          {project.image ? (
            <div className="relative mb-6 h-56 overflow-hidden rounded-2xl bg-slate-100 sm:h-80">
              <Image
                src={project.image}
                alt={`${project.title} project screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
          ) : (
            <div className={`mb-6 h-32 rounded-2xl bg-gradient-to-br ${project.color} sm:h-40`} />
          )}

          <p className="text-xs font-bold uppercase tracking-wide text-teal-600">
            {project.category}
          </p>
          <h2 id={`project-title-${project.title.replaceAll(" ", "-")}`} className="mt-2 pr-8 text-2xl font-black text-slate-950 sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            {project.desc}
          </p>

          {project.details?.length > 0 && (
            <div className="mt-5">
              <h3 className="text-base font-black text-slate-900">Project Details</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          )}

          <h3 className="mt-6 text-base font-black text-slate-900">Tools &amp; Technologies</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700">
                {item}
              </span>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}
