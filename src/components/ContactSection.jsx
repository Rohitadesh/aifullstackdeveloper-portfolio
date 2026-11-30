"use client";
import { Button } from "@mui/material";
import {
  
  Phone,
  LocationOn,
} from "@mui/icons-material";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';

// import { motion } from "framer-motion";
// import { fadeUp } from "@/utils/animations";
export default function ContactSection() {
  return (

    <section
      id="contact"
      className="mt-5 grid gap-5 lg:grid-cols-12"
    >
      {/* Left */}
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm lg:col-span-3">
        <h3 className="text-2xl font-black text-slate-950">Let’s Connect</h3>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          I’m open to new opportunities, collaborations, and full stack
          development roles.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/adeshkumar-s-nagalikar-b145b3219/"
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-teal-50 hover:text-teal-600"
          >
            <FaLinkedin className="text-lg" />
          </a>

          <a
            href="https://github.com/Rohitadesh"
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-teal-50 hover:text-teal-600"
          >
            <FaGithub className="text-lg" />
          </a>

          <a
            href="#"
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-teal-50 hover:text-teal-600"
          >
            <FaInstagram className="text-lg" />
          </a>
        </div>
      </div>

      {/* Middle */}
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm lg:col-span-4">
        <h3 className="text-2xl font-black text-slate-950">Contact Info</h3>

        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-600">
              <MailOutlineOutlinedIcon fontSize="small" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Email
              </p>
              <p className="text-sm font-semibold text-slate-700">
                adeshnagalikar2000@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
              <Phone fontSize="small" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Phone
              </p>
              <p className="text-sm font-semibold text-slate-700">
                +91 72599 26393
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600">
              <LocationOn fontSize="small" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Location
              </p>
              <p className="text-sm font-semibold text-slate-700">
                Bangalore, Karnataka, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right CTA */}
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-teal-500 via-blue-500 to-violet-500 p-[1px] shadow-sm lg:col-span-5">
        <div className="h-full rounded-3xl bg-white/95 p-6">
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-bold uppercase tracking-widest text-teal-600">
                Available for opportunities
              </p>

              <h3 className="mt-3 text-3xl font-black leading-tight text-slate-950">
                Have a project in mind?
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                Let’s build scalable web, mobile, cloud, or AI-powered
                applications together.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="contained"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=adeshnagalikar2000%40gmail.com&su=Portfolio%20Contact&body=Hi%20Adesh%2C"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-primary-button !rounded-2xl !bg-teal-600 !px-6 !py-3 !font-bold !normal-case"
              >
                Contact Me
              </Button>

              <Button
                href="https://drive.google.com/uc?export=download&id=1xZ2d2U307ouBzLY3sriEWBz0zBvVfJdH"
                variant="outlined"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-resume-button !rounded-2xl !border-slate-300 !px-6 !py-3 !font-bold !normal-case !text-slate-800"
              >
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
    // </motion.section>
  );
}
