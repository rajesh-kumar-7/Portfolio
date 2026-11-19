import React from "react";
import { motion } from "motion/react";
import Sdiv from "./Sdiv";
import { FiCode, FiLayers, FiServer, FiDatabase, FiTool, FiCpu } from "react-icons/fi";
import { SiPostman, SiVercel, SiRender } from "react-icons/si";

const Skills = () => {
  const skillGroups = [
    {
      title: "Languages",
      badge: "SLOT 01",
      icon: <FiCode className="text-red-500" />,
      skills: [
        { text: "C++", src: "cpp.png", level: "OOP & DSA" },
        { text: "JavaScript (ES6+)", src: "js-logo.webp", level: "Core Logic" },
        { text: "SQL", src: "sql.png", level: "Relational Queries" },
        { text: "HTML5", src: "html.png", level: "Semantic Markup" },
        { text: "CSS3", src: "css.webp", level: "Modern Layouts" },
      ],
    },
    {
      title: "Frontend Engineering",
      badge: "SLOT 02",
      icon: <FiLayers className="text-red-500" />,
      skills: [
        { text: "React.js", src: "react.webp", level: "Hooks & State" },
        { text: "Tailwind CSS", src: "tailwind.png", level: "Modern Styling" },
        { text: "Responsive UI", icon: <FiLayers />, level: "Mobile-First" },
      ],
    },
    {
      title: "Backend & APIs",
      badge: "SLOT 03",
      icon: <FiServer className="text-red-500" />,
      skills: [
        { text: "Node.js", src: "node.png", level: "Event-driven Runtime" },
        { text: "Express.js", src: "ex.png", level: "REST API Architecture" },
        { text: "RESTful APIs", icon: <FiServer />, level: "Endpoint Design" },
      ],
    },
    {
      title: "Databases & Cloud",
      badge: "SLOT 04",
      icon: <FiDatabase className="text-red-500" />,
      skills: [
        { text: "MongoDB", src: "mongo.png", level: "Document Storage" },
        { text: "SQL / RDBMS", src: "sql.png", level: "Schema Design" },
        { text: "Vercel", icon: <SiVercel />, level: "Production CI/CD" },
        { text: "Render", icon: <SiRender />, level: "Cloud Hosting" },
      ],
    },
    {
      title: "Tools & Deployment",
      badge: "SLOT 05",
      icon: <FiTool className="text-red-500" />,
      skills: [
        { text: "Git & GitHub", src: "github.jpg", level: "Version Control" },
        { text: "VS Code", src: "vs.png", level: "Development Environment" },
        { text: "Postman", icon: <SiPostman />, level: "API Testing" },
        { text: "Figma", src: "figma.png", level: "UI/UX Prototyping" },
        { text: "Linux", src: "linux.png", level: "CLI & Scripts" },
      ],
    },
    {
      title: "Core Computer Science",
      badge: "SLOT 06",
      icon: <FiCpu className="text-red-500" />,
      skills: [
        { text: "Data Structures & Algorithms", icon: <FiCpu />, level: "Problem Solving" },
        { text: "Object-Oriented Programming (OOP)", icon: <FiCode />, level: "Clean Architecture" },
        { text: "DBMS & Operating Systems", icon: <FiDatabase />, level: "System Concepts" },
        { text: "Computer Networks", icon: <FiServer />, level: "Protocols & Web" },
      ],
    },
  ];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative min-h-screen px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-voxel-grid"
    >
      <div className="max-w-6xl mx-auto">
        {/* Storyboard Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiTool className="text-sm" />
            <span>CHAPTER 03: CRAFTING INVENTORY</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Technical <span className="text-red-600">Skills &amp; Tooling</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Technologies and concepts I utilize to design, build, and deploy full stack web systems.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="block-card p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-base">
                      {group.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-pixel text-[10px] text-red-600 font-bold">
                    {group.badge}
                  </span>
                </div>

                {/* Skills Inside Category */}
                <div className="space-y-2.5">
                  {group.skills.map((skill, i) => (
                    <Sdiv
                      key={i}
                      text={skill.text}
                      src={skill.src}
                      icon={skill.icon}
                      level={skill.level}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-right">
                <span className="font-mono text-[10px] text-slate-400">
                  {group.skills.length} skills mastered
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
