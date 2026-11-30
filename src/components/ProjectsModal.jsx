"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  TextField,
  InputAdornment,
  useMediaQuery,
} from "@mui/material";
import { Close, Search } from "@mui/icons-material";
import { projects } from "@/components/portfolioData";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";
export default function ProjectsModal({ open, onClose }) {
  const [search, setSearch] = useState("");

  const isMobile = useMediaQuery("(max-width:640px)");

  const filteredProjects = projects.filter((project) =>
    `${project.title} ${project.category} ${project.stack.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  const companyProjects = filteredProjects.filter((project) => !project.personal);
  const personalProjects = filteredProjects.filter((project) => project.personal);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      fullScreen={isMobile}
      slotProps={{
        paper: {
          className: "!rounded-none sm:!rounded-[2rem]",
        },
      }}
    >
      <DialogContent className="!p-0">
        <motion.div
  initial={{ opacity: 0, scale: 0.96, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
  className="relative min-h-screen bg-white p-5 sm:min-h-0 sm:p-8"
>
          <IconButton onClick={onClose} className="!absolute !right-4 !top-4">
            <Close />
          </IconButton>

          <h2 className="pr-10 text-2xl font-black text-slate-900 sm:text-3xl">
            All Projects
          </h2>

          <p className="mt-2 pr-8 text-sm leading-6 text-slate-600 sm:text-base">
            Explore my work. Each project is built using modern technologies.
          </p>

          <div className="my-5 sm:my-6">
            <TextField
              fullWidth
              size="small"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" className="text-slate-400" />
                    </InputAdornment>
                  ),
                },
              }}
              className="[&_.MuiOutlinedInput-root]:!rounded-2xl"
            />
          </div>

          <div className="max-h-none space-y-8 overflow-y-visible pr-0 sm:max-h-[65vh] sm:overflow-y-auto sm:pr-2">
            {companyProjects.length > 0 && (
              <section>
                <h3 className="mb-4 text-lg font-black text-slate-900">Company Projects</h3>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {companyProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </div>
              </section>
            )}

            {personalProjects.length > 0 && (
              <section>
                <h3 className="mb-4 text-lg font-black text-slate-900">Personal Projects</h3>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {personalProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </div>
              </section>
            )}

            {filteredProjects.length === 0 && (
              <div className="rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                No projects found.
              </div>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
