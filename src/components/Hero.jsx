import { Button } from "@mui/material";
import { GitHub, LinkedIn, Send } from "@mui/icons-material";
import LanguageIcon from "@mui/icons-material/Language";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import {
  SiExercism,
  SiHackerearth,
  SiHackerrank,
  SiLangchain,
  SiLeetcode,
  SiNodedotjs,
  SiPython,
  SiReact,
} from "react-icons/si";
import { FaAws, FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeRight } from "@/utils/animations";

const skills = [
  { name: "React.js", icon: SiReact },
  { name: "Python", icon: SiPython },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "AWS", icon: FaAws },
  { name: "LangGraph", icon: SiLangchain },
  { name: "LangChain", icon: SiLangchain },
  { name: "OpenAI", icon: FaBrain },
  { name: "LLM Integration", icon: FaBrain },
  { name: "RAG Development", icon: SiLangchain },
  { name: "Embeddings", icon: FaBrain },
  { name: "ChromaDB", icon: FaBrain },
  { name: "Vector Search", icon: FaBrain },
  { name: "Retrieval Optimization", icon: FaBrain },
  { name: "Prompt Engineering", icon: FaBrain },
  { name: "Tool Calling", icon: FaBrain },
  { name: "Evaluation", icon: FaBrain },
];

const profileLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/adeshkumar-s-nagalikar-b145b3219/",
    icon: LinkedIn,
  },
  { name: "GitHub", href: "https://github.com/Rohitadesh", icon: GitHub },
  {
    name: "Portfolio",
    href: "https://adeshnagalikarportfolio.vercel.app/",
    icon: LanguageIcon,
  },
  { name: "LeetCode", href: "https://leetcode.com/u/ro_12/", icon: SiLeetcode },
  {
    name: "HackerRank",
    href: "https://www.hackerrank.com/profile/adeshknagalikar21",
    icon: SiHackerrank,
  },
  {
    name: "HackerEarth",
    href: "https://www.hackerearth.com/@adeshkumar2/",
    icon: SiHackerearth,
  },
  {
    name: "Exercism",
    href: "https://exercism.org/profiles/Rohitadesh",
    icon: SiExercism,
  },
];

export default function Hero({ onOpenProjects }) {
  return (
    <section
      id="home"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur-xl sm:p-7 lg:p-10 xl:p-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8 xl:gap-12">
        <div className="min-w-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-800 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
            AI Full Stack Developer
          </div>

          <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-6xl xl:text-7xl">
            <span className="mb-2 flex items-center gap-3 text-slate-900">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-teal-500 text-white sm:h-16 sm:w-16">
                H
              </span>
              <span>i, I’m</span>
            </span>
            <span className="mt-3 block bg-gradient-to-r from-teal-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              Adeshkumar
              <br />S Nagalikar
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Full Stack Developer building scalable web, mobile and cloud
            applications with modern technologies and AI-powered solutions.
          </p>

          <div className="mt-7 flex flex-wrap gap-2 sm:gap-2.5">
            {skills.map(({ name, icon: Icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-sm sm:px-3.5 sm:text-sm"
              >
                <Icon aria-hidden="true" className="shrink-0 text-base text-teal-600 sm:text-lg" />
                {name}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Button
              onClick={onOpenProjects}
              variant="contained"
              endIcon={<Send />}
              className="!rounded-2xl !bg-teal-600 !px-6 !py-3 !font-bold !normal-case hover:!bg-teal-700"
            >
              View My Work
            </Button>
            <Button
              variant="outlined"
              href="mailto:adeshnagalikar2000@gmail.com?subject=Portfolio%20Contact&body=Hi%20Adesh,"
              endIcon={<MailOutlineOutlinedIcon />}
              className="home-contact-button !rounded-2xl !border-slate-300 !px-6 !py-3 !font-bold !normal-case !text-slate-800"
            >
              Contact Me
            </Button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-50 via-white to-blue-50 p-4 sm:min-h-[430px] sm:p-6 lg:min-h-[450px]">
            <div className="absolute right-8 top-8 flex rotate-12 gap-2" aria-hidden="true">
              <span className="h-5 w-2 rounded-full bg-teal-400" />
              <span className="mt-3 h-5 w-2 rounded-full bg-teal-400" />
              <span className="mt-6 h-5 w-2 rounded-full bg-teal-400" />
            </div>

            <div className="absolute left-[8%] top-[8%] z-10 w-[86%] rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl sm:p-7">
              <h2 className="mb-5 flex items-center gap-3 text-lg font-extrabold text-slate-900 sm:text-2xl">
                <span aria-hidden="true" className="text-2xl text-amber-500 sm:text-3xl">✦</span>
                AI Assistant
              </h2>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600 sm:text-base">
                How can I help you today?
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3">
                <span className="flex-1 px-2 text-sm text-slate-500 sm:text-base">
                  Ask me anything...
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500 text-lg text-white" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>

            <div className="absolute bottom-[8%] right-[5%] z-20 w-[88%] rounded-[1.75rem] bg-slate-900 p-5 shadow-2xl sm:p-7">
              <div className="mb-5 flex gap-2.5" aria-hidden="true">
                <span className="h-3.5 w-3.5 rounded-full bg-red-400" />
                <span className="h-3.5 w-3.5 rounded-full bg-amber-400" />
                <span className="h-3.5 w-3.5 rounded-full bg-green-400" />
              </div>
              {[1, 2, 3, 4, 5, 6].map((line) => (
                <div key={line} className="mb-3 flex items-center gap-4 last:mb-0">
                  <span className="w-4 text-sm font-semibold text-slate-500">{line}</span>
                  <span className="h-2.5 flex-1 rounded-full bg-teal-400" />
                </div>
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="rounded-3xl border border-teal-300 bg-gradient-to-br from-teal-50/90 to-white p-5 shadow-sm sm:p-6"
          >
            <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              <span className="h-3 w-3 rounded-full bg-teal-500" aria-hidden="true" />
              Find Me Online
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {profileLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile (opens in a new tab)`}
                  className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:px-3 sm:text-sm"
                >
                  <Icon aria-hidden="true" className="shrink-0 text-lg" />
                  <span className="truncate">{name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
