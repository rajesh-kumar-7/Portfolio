import React, { useState } from "react";
import List from "./List";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-50/90 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group"
          onClick={closeMenu}
        >
          <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition">
            <span className="text-white font-bold text-lg">&lt;/&gt;</span>
          </div>

          <h1 className="text-3xl mouse-memoirs-regular text-slate-800 group-hover:text-red-500 transition">
            RJ.DEV
          </h1>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-slate-700 font-medium">
          <List link="#home" text="HOME" />
          <List link="#about" text="ABOUT" />
          <List link="#skills" text="SKILLS" />
          <List link="#project" text="PROJECTS" />
          <List link="#experience" text="EXPERIENCE" />
          <List link="#education" text="EDUCATION" />
          <List link="#contact" text="CONTACT" />
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl text-slate-700 hover:text-red-500 transition"
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-white border-t border-slate-200 shadow-md">
          <ul className="flex flex-col items-center py-6 gap-6 text-slate-700 font-medium">

            <li>
              <a href="#home" onClick={closeMenu} className="hover:text-red-500 transition">
                HOME
              </a>
            </li>

            <li>
              <a href="#about" onClick={closeMenu} className="hover:text-red-500 transition">
                ABOUT
              </a>
            </li>

            <li>
              <a href="#skills" onClick={closeMenu} className="hover:text-red-500 transition">
                SKILLS
              </a>
            </li>

            <li>
              <a href="#project" onClick={closeMenu} className="hover:text-red-500 transition">
                PROJECTS
              </a>
            </li>
            <li>
              <a href="#experience" onClick={closeMenu} className="hover:text-red-500 transition">
                EXPERIENCE
              </a>
            </li>


            <li>
              <a href="#education" onClick={closeMenu} className="hover:text-red-500 transition">
                EDUCATION
              </a>
            </li>

            <li>
              <a href="#contact" onClick={closeMenu} className="hover:text-red-500 transition">
                CONTACT
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;