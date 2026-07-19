import React from "react";
import { HiOutlineUserCircle } from "react-icons/hi";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { motion } from "motion/react";

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen px-6 md:px-16 lg:px-24 py-20"
    >

      
      <div className="text-center">
        <h1 className="mouse-memoirs-regular text-red-500 text-6xl md:text-7xl">
          About me
        </h1>

        <p className="text-gray-600 text-lg mt-2">
          My Journey in Web Development
        </p>
      </div>




      <div className="mt-10 flex justify-center md:justify-start">
        <div className="bg-red-300 px-4 py-2 flex items-center gap-2 text-white rounded-full">
          <HiOutlineUserCircle size={20}/>
          <p className="text-sm">
            Personal journey
          </p>
        </div>
      </div>



      <div className="
        mt-10
        flex 
        flex-col 
        lg:flex-row
        items-center
        justify-between
        gap-10
      ">


       
        <motion.div
          initial={{opacity:0,x:-50}}
          whileInView={{opacity:1,x:0}}
          transition={{duration:.7}}
          viewport={{once:true}}
          className="max-w-3xl space-y-5"
        >

          <p className="text-lg md:text-xl text-gray-500 leading-relaxed">
            I'm a MERN stack developer who enjoys building websites that
            actually feel good to use. I work with MongoDB, Express, React,
            and Node, and I like turning ideas into real, working projects.
            Most of what I know comes from learning by doing — building,
            breaking things, fixing them, and improving along the way.
          </p>


          <p className="text-lg md:text-xl text-gray-500 leading-relaxed">
            Outside of coding, I'm into rapping and writing songs. Music is
            my way of expressing thoughts and emotions. It keeps me creative
            and sharp, and that creativity helps me in development too.
          </p>

        </motion.div>




     
        <motion.div
          initial={{opacity:0,scale:.8}}
          whileInView={{opacity:1,scale:1}}
          transition={{duration:.6}}
          viewport={{once:true}}
          className="
          bg-gray-100
          w-full
          sm:w-80
          rounded-2xl
          p-6
          shadow-lg
          "
        >

          <p className="text-center text-xl font-semibold mb-5">
            Connect with me
          </p>


          <div className="space-y-4 text-lg">


            <a
              href="https://www.linkedin.com/in/rajeshkumar57/"
              target="_blank"
              className="flex items-center gap-4 hover:text-red-500 transition"
            >
              <AiFillLinkedin/>
              Linkedin
            </a>


            <a
              href="https://github.com/rajesh-kumar-7"
              target="_blank"
              className="flex items-center gap-4 hover:text-red-500 transition"
            >
              <AiFillGithub/>
              Github
            </a>


           


            <a
              href="mailto:rajeshkumarwork7@gmail.com"
              className="flex items-center gap-4 hover:text-red-500 transition"
            >
              <MdEmail/>
              Email
            </a>


          </div>

        </motion.div>


      </div>


    </motion.section>
  );
};

export default About;