import React from "react";
import { motion } from "motion/react";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial={{opacity:0,y:60}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
      viewport={{once:true}}
      className="
      min-h-screen
      px-6
      md:px-16
      lg:px-24
      py-20
      "
    >

      {/* Heading */}
      <div className="text-center">

        <motion.h1
          initial={{opacity:0,y:-40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:.6}}
          viewport={{once:true}}
          className="
          mouse-memoirs-regular
          text-6xl
          text-red-500
          "
        >
          Get in Touch
        </motion.h1>


        <p className="text-gray-500 mt-3 text-lg">
          Have a project in mind or just want to say hello?
        </p>

      </div>




      {/* Contact Card */}

      <div className="
      mt-12
      flex
      justify-center
      ">


        <motion.div
          initial={{opacity:0,scale:.8}}
          whileInView={{opacity:1,scale:1}}
          transition={{duration:.7}}
          viewport={{once:true}}
          className="
          w-full
          max-w-md
          bg-white
          border
          rounded-3xl
          p-8
          shadow-lg
          hover:shadow-xl
          transition
          "
        >


          <h2 className="
          text-2xl
          font-semibold
          text-center
          ">
            Connect with me
          </h2>



          {/* Social Links */}

          <div className="mt-6 space-y-4">


            <a
              href="https://www.linkedin.com/in/rajeshkumar57/"
              target="_blank"
              className="
              flex
              items-center
              gap-4
              text-lg
              hover:text-red-500
              transition
              "
            >
              <AiFillLinkedin size={25}/>
              LinkedIn
            </a>



            <a
              href="https://github.com/rajesh-kumar-7"
              target="_blank"
              className="
              flex
              items-center
              gap-4
              text-lg
              hover:text-red-500
              transition
              "
            >
              <AiFillGithub size={25}/>
              GitHub
            </a>






          </div>




          {/* Info */}

          <div className="
          mt-8
          border-t
          pt-5
          space-y-3
          text-gray-600
          ">


            <div className="flex items-center gap-3">
              <MdEmail/>
              <span>
                rajeshkumarwork7@gmail.com
              </span>
            </div>


            <div className="flex items-center gap-3">
              <FaLocationDot/>
              <span>
                India
              </span>
            </div>


          </div>




          {/* Email Button */}

          <a
            href="mailto:rajeshkumarwork7@gmail.com"
            className="
            mt-8
            flex
            justify-center
            items-center
            gap-2
            bg-red-500
            text-white
            py-3
            rounded-full
            hover:bg-red-600
            transition
            "
          >
            <MdEmail/>
            Send me an Email
          </a>



        </motion.div>


      </div>


    </motion.section>
  );
};

export default Contact;