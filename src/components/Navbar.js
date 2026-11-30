"use client";

import { useEffect, useState } from "react";
import {
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Download, GitHub, LinkedIn, Menu, Close, DarkMode, LightMode } from "@mui/icons-material";
import { navItems } from "@/components/portfolioData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;
    setDarkMode(nextDarkMode);
    document.documentElement.classList.toggle("dark", nextDarkMode);
    window.localStorage.setItem("portfolio-theme", nextDarkMode ? "dark" : "light");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 text-sm font-black text-white sm:h-11 sm:w-11 sm:rounded-2xl">
              AN
            </div>

            <div>
              <h1 className="text-sm font-black sm:text-base">
                Adeshkumar S. Nagalikar
              </h1>
              <p className="text-[11px] text-slate-500 sm:text-xs">
                AI Full Stack Developer
              </p>
            </div>
          </div>

          <div className="hidden gap-8 text-sm font-semibold text-slate-600 lg:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-teal-600"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <IconButton size="small" onClick={toggleTheme} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
              {darkMode ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>
            <IconButton size="small" href="https://github.com/Rohitadesh">
              <GitHub fontSize="small" />
            </IconButton>

            <IconButton size="small" href="https://www.linkedin.com/in/adeshkumar-s-nagalikar-b145b3219/">
              <LinkedIn fontSize="small"  />
            </IconButton>

            <Button
              variant="contained"
              href="https://drive.google.com/uc?export=download&id=1xZ2d2U307ouBzLY3sriEWBz0zBvVfJdH"
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<Download />}
              className="!rounded-xl !bg-teal-600 !normal-case"
            >
              Download Resume
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            <IconButton size="small" onClick={toggleTheme} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
              {darkMode ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>
            <IconButton className="!flex lg:!hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu />
            </IconButton>
          </div>
        </div>
      </nav>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <div className="w-72 p-4">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-black">Menu</h2>
            <IconButton onClick={() => setOpen(false)}>
              <Close />
            </IconButton>
          </div>

          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item}
                component="a"
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
              >
                <ListItemText primary={item} />
              </ListItemButton>
            ))}
          </List>

          <Button
            fullWidth
            variant="contained"
            href="https://drive.google.com/uc?export=download&id=1xZ2d2U307ouBzLY3sriEWBz0zBvVfJdH"
            target="_blank"
             rel="noopener noreferrer"
            endIcon={<Download />}
            className="!mt-4 !rounded-xl !bg-teal-600 !normal-case"
          >
            Download Resume
          </Button>
        </div>
      </Drawer>
    </>
  );
}
