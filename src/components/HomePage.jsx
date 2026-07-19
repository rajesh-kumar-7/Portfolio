import React from "react";
import resume from "/resume.pdf";
import { motion } from "motion/react";
import { HiOutlineDownload } from "react-icons/hi";

const HomePage = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden px-6 py-10 md:px-16 lg:px-24"
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-red-200 blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-20 h-72 w-72 rounded-full bg-orange-200 blur-3xl opacity-30"></div>


      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10"
      >

        {/* Badge */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-red-100 rounded-full w-fit px-4 py-2 flex items-center gap-2"
        >
          <img 
            src="coding.png" 
            className="h-5" 
            alt="coding"
          />

          <p className="mouse-memoirs-regular text-red-500 text-lg">
            MERN Stack Developer
          </p>
        </motion.div>



        {/* Hero Content */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 mt-14">


          {/* Left Content */}
          <div className="text-center md:text-left">

            <motion.p
              initial={{opacity:0,x:-50}}
              whileInView={{opacity:1,x:0}}
              transition={{duration:.6}}
              className="mouse-memoirs-regular text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Hello, I'm
            </motion.p>


            <motion.p
              initial={{opacity:0,x:-50}}
              whileInView={{opacity:1,x:0}}
              transition={{duration:.7}}
              className="mouse-memoirs-regular text-red-500 text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            >
              RAJESH KUMAR
            </motion.p>


            <motion.p
              initial={{opacity:0}}
              whileInView={{opacity:1}}
              transition={{delay:.3,duration:.8}}
              className="max-w-xl mt-5 text-gray-600 text-base sm:text-lg leading-relaxed"
            >
              I craft exceptional digital experiences with modern web
              technologies. Passionate about building scalable applications
              that solve real-world problems.
            </motion.p>



            {/* Buttons */}
            <motion.div
              initial={{opacity:0,y:20}}
              whileInView={{opacity:1,y:0}}
              transition={{delay:.5}}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >

              <motion.a
                whileHover={{scale:1.05}}
                whileTap={{scale:.95}}
                href={resume}
                download="Rajesh_Resume"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-red-500 px-7 text-white shadow-lg hover:bg-red-600 transition"
              >
                <HiOutlineDownload size={20}/>
                Download Resume
              </motion.a>



              <motion.a
                whileHover={{scale:1.05}}
                whileTap={{scale:.95}}
                href="#project"
                className="flex h-12 items-center justify-center rounded-full bg-red-400 px-8 text-white shadow-lg hover:bg-red-500 transition"
              >
                View Projects
              </motion.a>


            </motion.div>

          </div>




          <motion.div
  initial={{ opacity: 0, scale: 0.9, y: 30 }}
  whileInView={{ opacity: 1, scale: 1, y: 0 }}
  transition={{
    duration: 1,
    ease: "easeOut"
  }}
  viewport={{ once: true }}
>
  <motion.img
    src="img.jpg"
    alt="Rajesh Kumar"
    animate={{
      y: [0, -8, 0]
    }}
    transition={{
      duration: 4,
      ease: "easeInOut"
    }}
    className="
    -translate-y-15
      w-60 h-60
      sm:w-72 sm:h-72
      md:w-80 md:h-80
      lg:w-96 lg:h-96
      rounded-full
      object-cover
      object-top
      border-4 border-white
      shadow-2xl
    "
  />
</motion.div>


        </div>

      </motion.div>

    </section>
  );
};

export default HomePage;