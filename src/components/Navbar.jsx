import React, { useState } from "react";
import List from "./List";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import resume from "/resume.pdf";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const navItems = [
    { link: "#home", text: "Home" },
    { link: "#about", text: "Story" },
    { link: "#skills", text: "Skills" },
    { link: "#project", text: "Projects" },
    { link: "#experience", text: "Experience" },
    { link: "#education", text: "Education" },
    { link: "#achievements", text: "Achievements" },
    { link: "#contact", text: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3 group"
        >
          {/* Minecraft Block Badge */}
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-500 text-white font-pixel font-bold shadow-[2px_2px_0px_0px_#0f172a] group-hover:bg-red-600 transition">
            RK
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-slate-900 text-base leading-tight flex items-center gap-1.5">
              Rajesh Kumar
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" title="Available for hire"></span>
            </span>
            <span className="text-xs font-mono font-medium text-red-600">
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <List key={item.link} link={item.link} text={item.text} />
          ))}
        </ul>

        {/* Right CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={resume}
            download="Rajesh_Kumar_Resume.pdf"
            className="block-btn-primary px-4 py-2 text-xs font-bold uppercase tracking-wider"
          >
            <FiDownload className="text-sm" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2 text-slate-900 hover:text-red-600 text-2xl transition border-2 border-slate-900 rounded-lg shadow-[2px_2px_0px_0px_#0f172a] bg-white active:translate-x-[1px] active:translate-y-[1px]"
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px] border-b-2 border-slate-900 bg-white" : "max-h-0"
        }`}
      >
        <div className="px-6 py-5 flex flex-col gap-2">
          {navItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={closeMenu}
              className="py-2 px-3 rounded-lg text-sm font-semibold text-slate-800 hover:bg-red-50 hover:text-red-600 transition"
            >
              {item.text}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-slate-200 flex justify-between items-center">
            <span className="text-xs font-mono font-semibold text-emerald-600 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Ready to hire
            </span>

            <a
              href={resume}
              download="Rajesh_Kumar_Resume.pdf"
              className="block-btn-primary px-4 py-2 text-xs uppercase"
            >
              <FiDownload />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
