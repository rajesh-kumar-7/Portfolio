import React from 'react'
import { HiOutlineUserCircle } from "react-icons/hi";
import { AiFillLinkedin } from "react-icons/ai";
import { AiFillGithub } from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import {motion} from "motion/react"

const About = () => {
    return (
        <>
            <motion.section initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false}}
      
      id="about" className='min-h-screen  '>
                <div className='flex  align-center justify-center'>
                    <div className='flex-grid align-center justify-center'>
                        <p className=' mouse-memoirs-regular text-red-500 mt-20 text-6xl ml-10 '> About me</p>
                        <p className='text-lg'> My Journey in Web Development</p>
                    </div>
                </div>
                <div className='bg-red-300 ml-20 w-35 p-2  flex items-center gap-1 text-sm text-white rounded-full h-7'>
                    <HiOutlineUserCircle />
                    <p >Personal journey</p>
                </div>
                <div className='flex items-center gap-50 '> 

               <div className='flex flex-col gap-5 ml-10 mt-10 w-150'>
                <p className='w-150 text-xl text-gray-500'>
                    I'm a MERN stack developer who enjoys building websites that actually feel good to use. I work with MongoDB, Express, React, and Node, and I like turning ideas into real, working projects. Most of what I know comes from learning by doing — building, breaking things, fixing them, and improving along the way. I'm always trying to get better and write cleaner, smarter code every time.

                </p>
                <p className='w-150 text-xl text-gray-500'>
                     Outside of coding, I'm into rapping and writing songs. Music is my way of expressing thoughts and emotions. It keeps me creative and sharp, and honestly, that creativity helps me in development too. Whether it's writing code or writing lyrics, I'm all about improving my craft and pushing myself to the next level.
                </p>
                </div>
                <motion.div initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.9 }} className='bg-gray-100 w-70  rounded flex  p-5 flex-col items-center justify-center'>
                    <p className='text-black text-lg'> Connect with me on</p>
                    <div className='flex justify-center items-center gap-5 text-xl'>
                        <AiFillLinkedin />
                        <a href='https://www.linkedin.com/in/rajeshkumar57/' target='_blank'> Linkedin</a>
                    </div>
                    <div className='flex justify-center items-center gap-7 text-xl'>
                        <AiFillGithub />
                        <a href='https://github.com/rajesh-kumar-7' target='_blank'> Github</a>

                    </div>
                    <div className='flex justify-center items-center gap-3 text-xl'>
                       <SiLeetcode />
                        <a href='https://github.com/rajesh-kumar-7' target='_blank'> Leetcode</a>

                    </div>
                    <div className='flex justify-center items-center gap-8 text-xl'>
                       <MdEmail />
                        <a href='mailto:rajeshkumarwork7@gmail.com' target='_blank'> Email</a>

                    </div>
                </motion.div>
                </div>
                  
            </motion.section>
        </>
    )
}

export default About