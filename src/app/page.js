"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStrip from "@/components/TechStrip";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import ProjectsModal from "@/components/ProjectsModal";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [openProjects, setOpenProjects] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8fbff] text-slate-900">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-5 sm:py-8">
        <Hero onOpenProjects={() => setOpenProjects(true)} />

        <TechStrip />

          <section className="mt-5 grid items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <About />
          </div>

          <div className="lg:col-span-7">
            <Experience />
          </div>
        </section>

        <section className="mt-5">
          <Skills />
        </section>


        <Projects onOpenProjects={setOpenProjects} />
           <ContactSection />
        <Footer />
      </div>

      <ProjectsModal
        open={openProjects}
        onClose={() => setOpenProjects(false)}
      />
    </main>
  );
}