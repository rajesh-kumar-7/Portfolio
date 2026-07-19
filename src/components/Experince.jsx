import React from "react";
import { motion } from "motion/react";
import { FaBriefcase } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";

const Experience = () => {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen px-6 md:px-16 lg:px-24 py-20"
    >
      {/* Heading */}
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mouse-memoirs-regular text-red-500 text-6xl"
        >
          EXPERIENCE
        </motion.h1>

        <p className="text-gray-500 mt-2">
          My professional journey
        </p>
      </div>

      {/* Experience Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        whileHover={{ y: -8 }}
        className="max-w-4xl mx-auto mt-12 bg-white border border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-8"
      >
        {/* Top */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

          <div className="flex gap-5">
            <div className="bg-red-100 p-4 rounded-2xl h-fit">
              <FaBriefcase className="text-red-500 text-3xl" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                MERN Stack Developer Intern
              </h2>

              <p className="text-red-500 font-semibold text-lg mt-1">
                The Falcon Technology
              </p>

              <div className="flex items-center gap-2 text-gray-600 mt-2">
                <FaLocationDot />
                <span>Mohali, Punjab</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600 mt-2">
                <MdDateRange />
                <span>15 June 2026 – 30 July 2026 • 45 Days</span>
              </div>
            </div>
          </div>

          <span className="bg-red-100 text-red-500 px-4 py-2 rounded-full text-sm font-medium w-fit">
            Internship
          </span>
        </div>

        {/* Description */}
        <div className="mt-8">
          <p className="text-gray-700 leading-7">
            Completed a 45-day internship as a <strong>MERN Stack Developer</strong>,
            where I worked on developing <strong>MediCare</strong>, a full-stack
            doctor appointment booking system. During the internship, I gained
            hands-on experience in building responsive user interfaces, developing
            REST APIs, integrating MongoDB, implementing authentication, and
            creating real-world web applications using the MERN stack.
          </p>
        </div>

        {/* Responsibilities */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">
            Key Responsibilities
          </h3>

          <ul className="space-y-3 text-gray-700 list-disc pl-5">
            <li>Built the MediCare Doctor Appointment System using the MERN stack.</li>
            <li>Developed responsive UI with React and Tailwind CSS.</li>
            <li>Created RESTful APIs using Node.js and Express.js.</li>
            <li>Integrated MongoDB for data storage and management.</li>
            <li>Implemented authentication and appointment booking features.</li>
            <li>Used Git and GitHub for version control.</li>
          </ul>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Experience;