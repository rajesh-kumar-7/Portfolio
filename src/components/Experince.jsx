import React from "react";
import { motion } from "motion/react";
import { FiBriefcase, FiMapPin, FiCalendar, FiCheck } from "react-icons/fi";

const Experience = () => {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative min-h-screen px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-voxel-grid"
    >
      <div className="max-w-5xl mx-auto">
        {/* Storyboard Chapter Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiBriefcase className="text-sm" />
            <span>CHAPTER 05: QUEST LOG</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Work <span className="text-red-600">Experience</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Professional software development internship with end-to-end production ownership.
          </p>
        </div>

        {/* Experience Story Card */}
        <div className="mt-12 block-card p-6 sm:p-8">
          {/* Top Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-red-500 text-white shadow-[2px_2px_0px_0px_#0f172a]">
                <FiBriefcase className="text-xl" />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
                  Full Stack Developer Intern
                </h3>
                <p className="text-base font-semibold text-red-600">
                  The Falcon Technology
                </p>
              </div>
            </div>

            <div className="font-mono text-xs text-slate-600 space-y-1 sm:text-right">
              <div className="flex sm:justify-end items-center gap-1.5 font-bold text-slate-900">
                <FiCalendar className="text-red-500" />
                <span>Jun 2026 – Jul 2026</span>
              </div>
              <div className="flex sm:justify-end items-center gap-1.5">
                <FiMapPin className="text-slate-400" />
                <span>Mohali, Punjab • 6-Week Internship</span>
              </div>
            </div>
          </div>

          {/* Context Paragraph */}
          <div className="mt-6 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Completed a hands-on software development internship focused on end-to-end web engineering. 
              Primary owner of <strong className="text-slate-900">MediCare</strong>, a production doctor appointment system, managing all stages from schema architecture to cloud deployment.
            </p>
          </div>

          {/* Bulleted Achievements from Resume */}
          <div className="mt-6">
            <h4 className="font-pixel text-xs text-red-600 font-bold uppercase tracking-wider mb-3">
              [ KEY RESPONSIBILITIES &amp; IMPACT ]
            </h4>

            <div className="space-y-3 font-sans text-xs sm:text-sm text-slate-800">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-red-100 text-red-600 text-xs font-bold">
                  <FiCheck />
                </span>
                <p>
                  <strong>Full Product Ownership:</strong> Developed MediCare, a full-stack doctor appointment platform, owning the complete engineering cycle from MongoDB schema modeling to live deployment on Vercel.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-red-100 text-red-600 text-xs font-bold">
                  <FiCheck />
                </span>
                <p>
                  <strong>Secure RESTful APIs:</strong> Engineered robust backend endpoints with Node.js &amp; Express.js, implementing JWT authentication with role-based access control (RBAC) across patient, doctor, and admin portals.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-red-100 text-red-600 text-xs font-bold">
                  <FiCheck />
                </span>
                <p>
                  <strong>Responsive Interface:</strong> Designed and built mobile-first, component-based user interfaces with React.js and Tailwind CSS.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-red-100 text-red-600 text-xs font-bold">
                  <FiCheck />
                </span>
                <p>
                  <strong>DevOps &amp; Version Control:</strong> Maintained team code with Git and GitHub, integrating automated continuous deployment to Vercel.
                </p>
              </div>
            </div>
          </div>

          {/* Tech Badges */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            {["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS", "Vercel", "Git"].map((tech, i) => (
              <span
                key={i}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-mono font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
