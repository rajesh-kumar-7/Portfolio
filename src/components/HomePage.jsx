import React from "react";
import resume from "/resume.pdf";
import { motion } from "motion/react";
import { HiOutlineDownload } from "react-icons/hi";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { FaHeart, FaTrophy, FaGraduationCap, FaCode } from "react-icons/fa6";

const HomePage = () => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4.5rem)] px-4 sm:px-8 md:px-16 lg:px-24 py-12 md:py-20 bg-voxel-grid flex items-center"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Human Story Intro (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Minecraft Block Quest Pill */}
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 text-xs font-mono font-bold text-slate-800 shadow-[2px_2px_0px_0px_#ef4444] w-fit mb-5">
              <span className="flex items-center gap-1 text-red-500">
                <FaHeart className="text-xs" />
                <FaHeart className="text-xs" />
                <FaHeart className="text-xs" />
              </span>
              <span className="text-slate-400">|</span>
              <span className="text-red-600 font-pixel uppercase tracking-wide">
                CHAPTER 01: THE BUILDER
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Hi, I'm{" "}
              <span className="relative inline-block text-red-600">
                Rajesh Kumar
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-red-100 -z-10 rounded"></span>
              </span>
            </h1>

            {/* Professional Role */}
            <p className="mt-3 text-2xl sm:text-3xl font-bold text-slate-800 font-sans">
              Full Stack Developer &amp; Software Builder
            </p>

            {/* Human & Recruiter-Friendly Intro */}
            <p className="mt-5 max-w-2xl text-slate-600 text-base sm:text-lg leading-relaxed">
              I love turning real-world challenges into clean, accessible web applications. 
              From designing relational and document databases to engineering secure REST APIs and responsive frontends, 
              I build reliable digital products that are fast, intuitive, and built to scale.
            </p>

            {/* Action Buttons (Minecraft Tactile Style) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#project"
                className="block-btn-primary px-6 py-3.5 text-sm sm:text-base"
              >
                <span>View Featured Projects</span>
                <FiArrowRight className="text-lg" />
              </a>

              <a
                href={resume}
                download="Rajesh_Kumar_Resume.pdf"
                className="block-btn-secondary px-6 py-3.5 text-sm sm:text-base"
              >
                <HiOutlineDownload className="text-lg text-red-500" />
                <span>Download Resume</span>
              </a>

              {/* Social Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/rajesh-kumar-7"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-slate-900 bg-white text-slate-800 shadow-[3px_3px_0px_0px_#0f172a] hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition"
                >
                  <AiFillGithub className="text-2xl" />
                </a>

                <a
                  href="https://www.linkedin.com/in/rajeshkumar57/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-slate-900 bg-white text-slate-800 shadow-[3px_3px_0px_0px_#0f172a] hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition"
                >
                  <AiFillLinkedin className="text-2xl text-blue-600" />
                </a>
              </div>
            </div>

            {/* Recruiter Storyboard Metrics */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border-2 border-slate-900 bg-white p-3.5 shadow-[3px_3px_0px_0px_#0f172a]">
                <div className="flex items-center gap-1.5 text-red-500 mb-1">
                  <FaTrophy className="text-sm" />
                  <span className="font-pixel text-[10px] uppercase font-bold">Hackathon</span>
                </div>
                <p className="text-lg font-extrabold text-slate-900">3rd / 40</p>
                <p className="text-xs text-slate-500">HACKORBIT Winner</p>
              </div>

              <div className="rounded-xl border-2 border-slate-900 bg-white p-3.5 shadow-[3px_3px_0px_0px_#0f172a]">
                <div className="flex items-center gap-1.5 text-red-500 mb-1">
                  <FaGraduationCap className="text-sm" />
                  <span className="font-pixel text-[10px] uppercase font-bold">Academic</span>
                </div>
                <p className="text-lg font-extrabold text-slate-900">9.26 CGPA</p>
                <p className="text-xs text-slate-500">BCA (Semester IV)</p>
              </div>

              <div className="rounded-xl border-2 border-slate-900 bg-white p-3.5 shadow-[3px_3px_0px_0px_#0f172a]">
                <div className="flex items-center gap-1.5 text-red-500 mb-1">
                  <FaCode className="text-sm" />
                  <span className="font-pixel text-[10px] uppercase font-bold">Coding</span>
                </div>
                <p className="text-lg font-extrabold text-slate-900">100+ Solved</p>
                <p className="text-xs text-slate-500">DSA / LeetCode</p>
              </div>

              <div className="rounded-xl border-2 border-slate-900 bg-white p-3.5 shadow-[3px_3px_0px_0px_#0f172a]">
                <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                  <FiCheckCircle className="text-sm" />
                  <span className="font-pixel text-[10px] uppercase font-bold">Experience</span>
                </div>
                <p className="text-lg font-extrabold text-slate-900">Internship</p>
                <p className="text-xs text-slate-500">The Falcon Tech</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minecraft-Inspired Character Block Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-sm rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[8px_8px_0px_0px_#ef4444] text-center">
              
              {/* Photo Frame */}
              <div className="relative mx-auto overflow-hidden rounded-xl border-2 border-slate-900 bg-slate-100 shadow-[3px_3px_0px_0px_#0f172a]">
                <img
                  src="img.jpg"
                  alt="Rajesh Kumar - Full Stack Developer"
                  className="h-80 w-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
                
                {/* Status Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border-2 border-slate-900 bg-white/95 px-3 py-1.5 text-xs font-mono shadow-[2px_2px_0px_0px_#0f172a]">
                  <span className="font-bold text-slate-900">Rajesh Kumar</span>
                  <span className="flex items-center gap-1 text-emerald-600 font-bold">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Available
                  </span>
                </div>
              </div>

              {/* Minecraft Style Attributes */}
              <div className="mt-4 pt-4 border-t-2 border-dashed border-slate-200 text-left font-mono text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Class:</span>
                  <span className="font-bold text-red-600">Full Stack Developer</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Core Specialty:</span>
                  <span className="font-bold text-slate-800">Web Apps &amp; REST APIs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-bold text-slate-800">India 🇮🇳 (Open to Relocate)</span>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-2 text-center text-xs font-pixel text-red-600">
                [ READY TO CRAFT PRODUCTION CODE ]
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HomePage;
