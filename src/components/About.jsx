import React from "react";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { MdEmail, MdMusicNote } from "react-icons/md";
import { FiExternalLink, FiCompass, FiTerminal } from "react-icons/fi";
import { FaGraduationCap, FaCode } from "react-icons/fa6";
import { motion } from "motion/react";

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative min-h-screen px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-white border-t-2 border-b-2 border-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* Storyboard Chapter Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiCompass className="text-sm" />
            <span>CHAPTER 02: THE HUMAN STORY</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            The Developer <span className="text-red-600">Behind The Screen</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            A quick walk through my journey, development philosophy, and what fuels my curiosity.
          </p>
        </div>

        {/* Storyboard Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Story Panels (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Story Panel 1 */}
            <div className="block-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-red-600 font-bold">
                  <FiTerminal className="text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">
                    Building Practical Software by Doing
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    Full Stack Engineering &amp; Problem Solving
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Most of what I know comes from building real applications, breaking things, fixing bugs, and iterating. 
                Whether creating <strong className="text-slate-900">MediCare</strong> during my internship at The Falcon Technology or building <strong className="text-slate-900">SafeSphere</strong> for an inter-college hackathon, I love creating software that real people can rely on.
              </p>
            </div>

            {/* Story Panel 2 */}
            <div className="block-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-red-600 font-bold">
                  <FaCode className="text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">
                    Strong Algorithmic &amp; CS Foundation
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    BCA at Kurukshetra University • 9.26 CGPA
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Academic discipline matters to me. Maintaining a <strong className="text-slate-900">9.26 CGPA</strong> throughout my BCA program goes hand-in-hand with active problem solving. I have solved over 100+ coding challenges on LeetCode and GeeksforGeeks and regularly collaborate as part of our college's Tech Warrior coding team.
              </p>
            </div>

            {/* Story Panel 3 */}
            <div className="block-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-red-600 font-bold">
                  <MdMusicNote className="text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">
                    The Creative Engine: Music &amp; Songwriting
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    Cadence, Rhythm &amp; Expression
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Outside of coding, I'm into rapping and writing songs. Composing lyrics requires rhythm, word economy, and mental clarity — qualities that directly carry over into writing clean, maintainable, and well-structured code.
              </p>
            </div>

          </div>

          {/* Quick Recruiter Factsheet (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-2xl border-2 border-slate-900 bg-[#fff5f5] p-6 shadow-[5px_5px_0px_0px_#0f172a]">
              <div className="flex items-center justify-between pb-4 border-b-2 border-slate-900 mb-4">
                <span className="font-pixel text-xs font-bold text-red-600 uppercase">
                  [ RECRUITER CHEAT-SHEET ]
                </span>
                <span className="font-mono text-xs font-bold text-slate-700">STATUS: READY</span>
              </div>

              <div className="space-y-3 font-mono text-xs sm:text-sm">
                <div className="flex justify-between items-center py-1.5 border-b border-red-200">
                  <span className="text-slate-500">Target Role:</span>
                  <span className="font-bold text-slate-900">Full Stack Developer</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-red-200">
                  <span className="text-slate-500">Degree:</span>
                  <span className="font-bold text-slate-900">BCA (2024 - 2027)</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-red-200">
                  <span className="text-slate-500">CGPA:</span>
                  <span className="font-bold text-red-600">9.26 / 10.0</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-red-200">
                  <span className="text-slate-500">Internship:</span>
                  <span className="font-bold text-slate-900">The Falcon Technology</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-red-200">
                  <span className="text-slate-500">Availability:</span>
                  <span className="font-bold text-emerald-600">Immediate</span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-slate-500">Relocation:</span>
                  <span className="font-bold text-slate-900">Open (Remote / Onsite)</span>
                </div>
              </div>

              {/* Quick Connect Links */}
              <div className="mt-6 pt-4 border-t-2 border-slate-900 flex flex-col gap-2.5">
                <a
                  href="https://github.com/rajesh-kumar-7"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border-2 border-slate-900 bg-white p-2.5 text-xs font-mono font-bold text-slate-800 shadow-[2px_2px_0px_0px_#0f172a] hover:bg-red-50 hover:text-red-600 transition"
                >
                  <span className="flex items-center gap-2">
                    <AiFillGithub className="text-base" /> github.com/rajesh-kumar-7
                  </span>
                  <FiExternalLink />
                </a>

                <a
                  href="https://www.linkedin.com/in/rajeshkumar57/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border-2 border-slate-900 bg-white p-2.5 text-xs font-mono font-bold text-slate-800 shadow-[2px_2px_0px_0px_#0f172a] hover:bg-red-50 hover:text-red-600 transition"
                >
                  <span className="flex items-center gap-2">
                    <AiFillLinkedin className="text-base text-blue-600" /> linkedin.com/in/rajeshkumar57
                  </span>
                  <FiExternalLink />
                </a>

                <a
                  href="mailto:rajeshkumarwork7@gmail.com"
                  className="flex items-center justify-between rounded-lg border-2 border-slate-900 bg-white p-2.5 text-xs font-mono font-bold text-slate-800 shadow-[2px_2px_0px_0px_#0f172a] hover:bg-red-50 hover:text-red-600 transition"
                >
                  <span className="flex items-center gap-2">
                    <MdEmail className="text-base text-red-500" /> rajeshkumarwork7@gmail.com
                  </span>
                  <FiExternalLink />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;
