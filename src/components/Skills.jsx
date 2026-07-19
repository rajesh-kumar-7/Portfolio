import React from "react";
import { motion } from "motion/react";
import Sdiv from "./Sdiv";

const Skills = () => {

  const skillGroups = [
    {
      title: "Languages",
      icon: "💻",
      skills: [
        ["JavaScript", "js-logo.webp"],
        ["C++", "cpp.png"],
        ["HTML5", "html.png"],
        ["CSS", "css.webp"],
      ],
    },

    {
      title: "Frameworks & Libraries",
      icon: "⚡",
      skills: [
        ["React", "react.webp"],
        ["Node.js", "node.png"],
        ["Express.js", "ex.png"],
        ["Tailwind CSS", "tailwind.png"],
      ],
    },

    {
      title: "Databases",
      icon: "🗄️",
      skills: [
        ["MongoDB", "mongo.png"],
      
      ],
    },

    {
      title: "Tools & Platforms",
      icon: "🛠️",
      skills: [
        ["Git/GitHub", "github.jpg"],
        ["Linux", "linux.png"],
        ["Figma", "figma.png"],
        ["VS Code", "vs.png"],
      ],
    },
  ];


  return (
    <motion.section
      id="skills"
      initial={{opacity:0,y:60}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
      viewport={{once:true}}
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
          text-5xl
          md:text-7xl
          text-red-500
          "
        >
          SKILLS & EXPERTISE
        </motion.h1>


        <p className="text-gray-600 mt-3 text-lg">
          Technologies I use to build modern and scalable applications
        </p>

      </div>



      {/* Skill Groups */}
      <div className="mt-14 grid lg:grid-cols-2 gap-8">


      {
        skillGroups.map((group,index)=>(

          <motion.div
          key={index}
          initial={{opacity:0,y:50}}
          whileInView={{opacity:1,y:0}}
          transition={{
            duration:.6,
            delay:index*.15
          }}
          viewport={{once:true}}
          className="
          rounded-3xl
          bg-white
          border
          shadow-md
          p-6
          hover:shadow-xl
          transition
          "
          >


            <div className="flex items-center gap-3 mb-6">

              <div className="
              text-3xl
              bg-red-100
              rounded-full
              p-3
              ">
                {group.icon}
              </div>


              <h2 className="
              text-xl
              md:text-2xl
              font-semibold
              ">
                {group.title}
              </h2>

            </div>



            <div className="
            grid
            grid-cols-2
            sm:grid-cols-3
            gap-4
            ">

            {
              group.skills.map((skill,i)=>(

                <motion.div
                key={i}
                whileHover={{
                  y:-8,
                  scale:1.05
                }}
                transition={{duration:.2}}
                >
                  <Sdiv
                  text={skill[0]}
                  src={skill[1]}
                  />
                </motion.div>

              ))
            }

            </div>


          </motion.div>

        ))
      }


      </div>


    </motion.section>
  );
};

export default Skills;