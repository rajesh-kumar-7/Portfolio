import React from "react";
import { motion } from "motion/react";
import { BsFillMortarboardFill } from "react-icons/bs";
import { FiCalendar, FiBookOpen } from "react-icons/fi";

const Education = () => {
  const education = [
    {
      title: "Bachelor of Computer Applications (BCA)",
      university: "Kurukshetra University",
      institute: "Tilak Raj Chadha Institute of Management & Technology",
      year: "2024 – Expected 2027",
      score: "CGPA: 9.26 / 10",
      scoreNote: "Up to Semester IV",
      badge: "In Progress",
      details: "Comprehensive coursework in Computer Science, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, and Web Engineering.",
    },
    {
      title: "Class XII (Commerce with Mathematics)",
      university: "HBSE Board",
      institute: "Dayanand Senior Secondary School",
      year: "2024",
      score: "82.0%",
      scoreNote: "HBSE Board Examination",
      badge: "Completed",
      details: "Strong quantitative foundations in Mathematics, Accountancy, Statistics, and Analytical Reasoning.",
    },
    {
      title: "Class X (Secondary School Examination)",
      university: "HBSE Board",
      institute: "Dayanand Senior Secondary School",
      year: "2022",
      score: "94.8%",
      scoreNote: "High Distinction",
      badge: "Completed",
      details: "Academic distinction with top honors across Science, Mathematics, and English foundational subjects.",
    },
  ];

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative min-h-screen px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-white border-t-2 border-b-2 border-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        {/* Storyboard Chapter Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiBookOpen className="text-sm" />
            <span>CHAPTER 06: ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Education <span className="text-red-600">&amp; Degrees</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Consistent academic excellence and formal computer applications training.
          </p>
        </div>

        {/* Education Stack Cards */}
        <div className="mt-12 space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="block-card p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                
                {/* Details */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-red-100 text-red-600 text-2xl shadow-[2px_2px_0px_0px_#0f172a]">
                    <BsFillMortarboardFill />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-sans text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-red-600 mt-0.5">
                      {item.institute}
                    </p>
                    <p className="text-xs font-mono text-slate-500">
                      {item.university}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 font-sans leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>

                {/* Score & Year Badge */}
                <div className="sm:text-right shrink-0 font-mono space-y-2 pl-16 sm:pl-0">
                  <div className="flex sm:justify-end items-center gap-1.5 text-xs text-slate-500">
                    <FiCalendar className="text-red-500" />
                    <span>{item.year}</span>
                  </div>

                  <div className="inline-block rounded-lg border-2 border-slate-900 bg-red-50 px-3 py-1 text-center shadow-[2px_2px_0px_0px_#0f172a]">
                    <p className="text-sm font-extrabold text-red-600">
                      {item.score}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {item.scoreNote}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Education;
