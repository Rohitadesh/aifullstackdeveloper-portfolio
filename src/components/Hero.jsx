import { Button, Chip } from "@mui/material";
import {  Send } from "@mui/icons-material";
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import { SiReact, SiPython, SiNodedotjs, SiLangchain, SiOpenai } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "@/utils/animations";
export default function Hero({ onOpenProjects }) {
  return (
    <section
      id="home"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl sm:p-6 md:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-[11px] font-black uppercase text-teal-700 sm:text-xs">
            ● AI Full Stack Developer
          </div>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I’m <br />
            <span className="bg-gradient-to-r from-teal-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              Adeshkumar S Nagalikar
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Full Stack Developer building scalable web, mobile and cloud
            applications with modern technologies and AI-powered solutions.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                    {[
            { name: "React.js", icon: SiReact },
            { name: "Python", icon: SiPython },
            { name: "Node.js", icon: SiNodedotjs },
            { name: "AWS", icon: FaAws },
            { name: "LangGraph", icon: SiLangchain },
            { name: "LangChain", icon: SiLangchain },
            { name: "OpenAI", icon: SiOpenai },
            { name: "LLM Integration", icon: SiOpenai },
            { name: "RAG Development", icon: SiLangchain },
            { name: "Embeddings", icon: SiOpenai },
            { name: "ChromaDB", icon: SiOpenai },
            { name: "Vector Search", icon: SiOpenai },
            { name: "Retrieval Optimization", icon: SiOpenai },
            { name: "Prompt Engineering", icon: SiOpenai },
            { name: "Tool Calling", icon: SiOpenai },
            { name: "Evaluation", icon: SiOpenai },
            ].map((item) => {
            const Icon = item.icon;

            return (
                <span
                key={item.name}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm"
                >
                <Icon className="text-base text-teal-600" />
                {item.name}
                </span>
            );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button
              fullWidth
              onClick={onOpenProjects}
              variant="contained"
              endIcon={<Send />}
              className="!rounded-2xl !bg-teal-600 !px-7 !py-3 !font-bold !normal-case sm:!w-auto"
            >
              View My Work
            </Button>

            <Button
              fullWidth
              variant="outlined"
              href="mailto:adeshnagalikar2000@gmail.com?subject=Portfolio%20Contact&body=Hi%20Adesh,"
              endIcon={<MailOutlineOutlinedIcon />}
              className="home-contact-button !rounded-2xl !border-slate-300 !px-7 !py-3 !font-bold !normal-case !text-slate-800 sm:!w-auto"
            >
              Contact Me
            </Button>
          </div>
        </div>

        <div className="relative min-h-[300px] rounded-[2rem] bg-gradient-to-br from-teal-50 via-white to-blue-50 p-4 sm:min-h-[360px] sm:p-6">
          <div className="absolute left-4 top-5 w-[78%] rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-sm sm:left-6 sm:top-8 sm:w-64 sm:p-5">
            <h3 className="mb-4 text-sm font-bold sm:text-base">✨ AI Assistant</h3>

            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-500 sm:p-4 sm:text-sm">
              How can I help you today?
            </div>

            <div className="mt-4 flex rounded-2xl border border-slate-200 bg-white p-2">
              <span className="flex-1 text-xs text-slate-400 sm:text-sm">
                Ask me anything...
              </span>
              <button className="grid h-8 w-8 place-items-center rounded-xl bg-teal-600 text-white sm:h-9 sm:w-9">
                ↗
              </button>
            </div>
          </div>

          <div className="absolute bottom-5 right-4 w-[78%] rounded-[1.5rem] bg-slate-900 p-4 shadow-2xl sm:bottom-8 sm:right-8 sm:w-[65%] sm:rounded-[2rem] sm:p-5">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="mb-3 flex gap-3">
                <span className="w-5 text-xs text-slate-500">{item}</span>
                <span className="h-2 w-24 rounded bg-teal-400 sm:w-40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
