import React from "react";
import { motion } from "motion/react";
import { FaTrophy, FaCode, FaUsersGear } from "react-icons/fa6";
import { FiAward } from "react-icons/fi";

const Achievements = () => {
  const achievements = [
    {
      icon: <FaTrophy className="text-xl text-amber-500" />,
      badge: "HACKATHON WINNER",
      title: "3rd Prize among 40 Teams @ HACKORBIT",
      description:
        "Won 3rd prize at the HACKORBIT Inter-College Hackathon by building SafeSphere — a real-time, location-based community threat detection and safety intelligence platform.",
      tag: "SafeSphere Project",
    },
    {
      icon: <FaCode className="text-xl text-red-500" />,
      badge: "DSA & CODING",
      title: "100+ Algorithmic Problems Solved",
      description:
        "Consistent problem solving on LeetCode and GeeksforGeeks, focusing on Data Structures, Algorithms, Time Complexity Optimization, and OOP paradigms.",
      tag: "LeetCode & GFG",
    },
    {
      icon: <FaUsersGear className="text-xl text-blue-500" />,
      badge: "CAMPUS LEADERSHIP",
      title: "Core Member @ Tech Warrior Coding Team",
      description:
        "Active member of the technical coding team at Tech Warrior, the premier technical club of Tilak Raj Chadha Institute of Management & Technology.",
      tag: "Tech Warrior Club",
    },
  ];

  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-voxel-grid"
    >
      <div className="max-w-5xl mx-auto">
        {/* Storyboard Chapter Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiAward className="text-sm" />
            <span>CHAPTER 07: ACHIEVEMENTS UNLOCKED</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Honors <span className="text-red-600">&amp; Activities</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Hackathons, algorithmic problem solving, and technical club contributions.
          </p>
        </div>

        {/* 3 Block Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="block-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-50 shadow-[2px_2px_0px_0px_#0f172a]">
                    {item.icon}
                  </div>
                  <span className="font-pixel text-[10px] text-red-600 font-bold">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-sans text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  {item.tag}
                </span>
                <span className="text-xs text-emerald-600 font-bold font-mono">
                  ● Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Achievements;
