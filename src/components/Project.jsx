import React from "react";
import { motion } from "motion/react";
import { FiExternalLink, FiFolder, FiCheck } from "react-icons/fi";
import { AiFillGithub } from "react-icons/ai";
import { FaTrophy } from "react-icons/fa6";

const Project = () => {
  const projects = [
    {
      title: "SafeSphere — Community Safety Platform",
      tagline: "Location-Based Incident Reporting & Real-Time Threat Heatmaps",
      hackathonBadge: "🏆 3rd Prize at HACKORBIT (40 Teams)",
      image: "safesphere.jpg",
      featured: true,
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Leaflet Maps", "Cloudinary"],
      highlights: [
        "Community-driven threat detection system for reporting suspicious activity, hazards, and safety concerns.",
        "Interactive Leaflet maps displaying community reports filtered by severity and real-time location radius.",
        "Admin role pipeline that moderates and verifies reported incidents to ensure data integrity.",
        "Built RESTful APIs with Express & MongoDB and integrated Cloudinary for incident photo uploads.",
      ],
      live: "https://safesphere-five-xi.vercel.app/",
      code: "https://github.com/rajesh-kumar-7/Safesphere",
    },
    {
      title: "MediCare — Doctor Appointment System",
      tagline: "Full-Stack Healthcare Consultation & Booking Platform",
      hackathonBadge: "🏥 Built during Falcon Tech Internship",
      image: "medicare.png",
      featured: false,
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS"],
      highlights: [
        "Full-stack appointment booking platform supporting three distinct user roles: Patient, Doctor, and Admin.",
        "Engineered 10+ REST endpoints covering authentication, appointment scheduling, and doctor availability.",
        "Secured routes with JSON Web Token (JWT) authentication and Role-Based Access Control (RBAC).",
        "Modeled scalable MongoDB schemas for appointments, medical profiles, and doctor directories.",
      ],
      live: "https://medi-care-frontend-five.vercel.app/",
      code: "https://github.com/rajesh-kumar-7/MediCare-frontend",
    },
    {
      title: "PetZone — Pet Adoption Marketplace",
      tagline: "Shelter & Pet Rehoming Community Platform",
      image: "petzone.png",
      featured: false,
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      highlights: [
        "Full-stack adoption portal enabling animal shelters and owners to list pets with medical details.",
        "Multi-criteria filtering by breed, age, and location for adoptive families.",
        "Streamlined adoption request and communication workflows.",
      ],
      live: "https://petzone.vercel.app/",
      code: "https://github.com/rajesh-kumar-7/Petzone-frontend",
    },
    {
      title: "Postly — Dynamic Content Publishing Engine",
      tagline: "Multimedia Blogging & Community Publishing",
      image: "postly.png",
      featured: false,
      tech: ["Node.js", "Express.js", "EJS", "MongoDB", "Multer"],
      highlights: [
        "Server-rendered publishing platform with rich text and multimedia post creation.",
        "Multer-based media handling for secure image storage and dynamic feed categorization.",
        "User profile views and author attribution system.",
      ],
      live: "https://postly-vsis.onrender.com/",
      code: "https://github.com/rajesh-kumar-7/postly",
    },
  ];

  return (
    <motion.section
      id="project"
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
            <FiFolder className="text-sm" />
            <span>CHAPTER 04: FEATURED BUILDS</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Featured <span className="text-red-600">Projects</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Real-world applications built with clean architecture, deployed live, and open for review.
          </p>
        </div>

        {/* Storyboard Projects List */}
        <div className="mt-12 space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-2xl border-2 border-slate-900 bg-white p-6 sm:p-8 shadow-[6px_6px_0px_0px_#0f172a] hover:shadow-[8px_8px_0px_0px_#ef4444] transition-all duration-200 ${
                project.featured ? "ring-2 ring-red-400" : ""
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Project Image & Badge (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <div className="relative overflow-hidden rounded-xl border-2 border-slate-900 bg-slate-100 shadow-[3px_3px_0px_0px_#0f172a] group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-56 sm:h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {project.hackathonBadge && (
                    <div className="flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-red-50 px-3 py-1.5 text-xs font-mono font-bold text-red-700 shadow-[2px_2px_0px_0px_#0f172a]">
                      <FaTrophy className="text-red-500 shrink-0" />
                      <span>{project.hackathonBadge}</span>
                    </div>
                  )}
                </div>

                {/* Project Details (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-pixel text-xs text-red-600 font-bold">
                        BUILD #{String(index + 1).padStart(2, "0")}
                      </span>
                      {project.featured && (
                        <span className="rounded-md border border-red-500 bg-red-100 px-2 py-0.5 font-mono text-[11px] font-bold text-red-700">
                          ★ Highlighted System
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-extrabold text-slate-900 font-sans mt-1">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 mt-0.5">
                      {project.tagline}
                    </p>

                    {/* Bullet Highlights from Resume */}
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700 font-sans">
                      {project.highlights.map((bullet, bIndex) => (
                        <li key={bIndex} className="flex items-start gap-2.5">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-red-500 bg-red-100 text-red-600 text-[10px]">
                            <FiCheck />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t, tIndex) => (
                        <span
                          key={tIndex}
                          className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-mono font-medium text-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="block-btn-primary px-5 py-2.5 text-xs sm:text-sm"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="text-sm" />
                    </a>

                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      className="block-btn-secondary px-5 py-2.5 text-xs sm:text-sm"
                    >
                      <AiFillGithub className="text-base" />
                      <span>Source Code</span>
                    </a>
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

export default Project;
