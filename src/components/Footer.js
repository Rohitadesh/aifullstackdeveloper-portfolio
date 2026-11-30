"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/utils/animations";
export default function Footer() {
  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} >
    <footer className="mt-5 rounded-3xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-3 text-center ite sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-sm text-slate-500">
          © 2026 Adeshkumar S. Nagalikar. All rights reserved.
        </p>

        
      </div>
    </footer>
    </motion.section>
  );
}