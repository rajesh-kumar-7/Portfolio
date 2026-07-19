import React from "react";
import { motion } from "motion/react";

const Project = () => {

  const projects = [
    {
      image: "medicare.png",
      title: "MediCare - Doctor Appointment System",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      description:
        "MediCare is a modern MERN stack healthcare platform that makes it easier for patients to connect with doctors and schedule appointments online.",
      live: "https://medi-care-frontend-five.vercel.app/",
      code: "https://github.com/rajesh-kumar-7/MediCare-frontend",
    },

    {
      image: "petzone.png",
      title: "PetZone - Pet Adoption Site",
      tech: ["React", "Node","Express", "MongoDB"],
      description:
        "PetZone is a full-stack web application developed using the MERN stack that allows users to list their pets for sale or adoption and enables others to browse and adopt pets easily.",
      live: "https://petzone.vercel.app/",
      code: "https://github.com/rajesh-kumar-7/Petzone-frontend",
    },

    {
      image: "postly.png",
      title: "Postly - Blogging Platform",
      tech: ["EJS", "Node", "MongoDB"],
      description:
        "Postly is a web-based blogging application built using Node.js and MongoDB that allows users to create, publish, and manage blog posts with images.",
      live: "https://postly-vsis.onrender.com/",
      code: "https://github.com/rajesh-kumar-7/postly",
    },
  ];


  return (
    <motion.section
      id="project"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen px-6 md:px-16 lg:px-24 py-20"
    >


      {/* Heading */}
      <div className="text-center">

        <motion.h1
          initial={{opacity:0,y:-40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:.7}}
          viewport={{once:true}}
          className="
          mouse-memoirs-regular
          text-red-500
          text-6xl
          "
        >
          PROJECTS
        </motion.h1>


        <p className="text-gray-500 mt-2">
          A selection of my recent work
        </p>

      </div>




      {/* Projects */}
      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-8
        mt-12
        "
      >


        {
          projects.map((project,index)=>(

            <motion.div
  key={index}
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    delay: index * 0.15
  }}
  viewport={{ once: true }}

  whileHover={{
    y: -10
  }}

  className="
  group
  relative
  overflow-hidden
  bg-white
  rounded-3xl
  border
  border-gray-200
  shadow-md
  hover:shadow-2xl
  transition-all
  duration-300
  p-4
  flex
  flex-col
  "
>


  {/* Image */}
  <div className="
  overflow-hidden
  rounded-2xl
  h-48
  ">

    <img
      src={project.image}
      alt={project.title}
      className="
      w-full
      h-full
      object-cover
      group-hover:scale-110
      transition
      duration-500
      "
    />

  </div>




  {/* Content */}

  <div className="mt-4 flex flex-col flex-1">


    <h2 className="
    text-xl
    font-bold
    text-gray-800
    group-hover:text-red-500
    transition
    ">
      {project.title}
    </h2>



    {/* Tech badges */}

    <div className="
    flex
    flex-wrap
    gap-2
    mt-3
    ">

      {
        project.tech.map((item,i)=>(

          <span
            key={i}
            className="
            bg-red-100
            text-red-500
            text-xs
            font-medium
            px-3
            py-1
            rounded-full
            "
          >
            {item}
          </span>

        ))
      }

    </div>




    <p className="
    text-sm
    text-gray-600
    mt-4
    leading-relaxed
    ">
      {project.description}
    </p>




    {/* Buttons */}

    <div className="
    flex
    gap-3
    mt-5
    ">


      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
      >

        <button
          className="
          bg-red-500
          text-white
          px-5
          py-2
          rounded-full
          text-sm
          hover:bg-red-600
          transition
          "
        >
          Live Demo
        </button>

      </a>



      <a
        href={project.code}
        target="_blank"
        rel="noreferrer"
      >

        <button
          className="
          border
          border-red-400
          text-red-500
          px-5
          py-2
          rounded-full
          text-sm
          hover:bg-red-500
          hover:text-white
          transition
          "
        >
          Code
        </button>

      </a>


    </div>


  </div>


</motion.div>

          ))
        }


      </div>


    </motion.section>
  );
};

export default Project;