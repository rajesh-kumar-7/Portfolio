import React from 'react'
import useState from 'react'
import List from './List'
import resume from '/resume.pdf'

import {motion} from 'motion/react'
import { HiOutlineDownload } from "react-icons/hi";
const HomePage = () => {
  return (
    <>
      <motion.section initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeIn" }}
      viewport={{ once: false }}  id="home" className='   p-0 min-h-screen '>
       
        <div className="bg-red-200 rounded-full w-fit p-2 gap-1 flex mt-5 ml-30">
          <img src="coding.png" className=' h-5'></img>
          <p className="mouse-memoirs-regular text-red-400"> MERN stack developer</p>
        </div>
        <div className="flex gap-50">
          
        <div className='ml-30 mt-20'>
          <p className='mouse-memoirs-regular text-black text-8xl'> Hello, i'm </p>
          <p className='mouse-memoirs-regular text-red-500 text-8xl'> RAJESH KUMAR </p>
          <p className='w-80 mt-2 texr-5xl mouse-memoirs-regular '> I craft exceptional digital experiences with modern web technologies. Passionate about building scalable applications that make an impact.</p>
          <div className=' mt-20 flex gap-5'>

            <a href={resume} download="resume">

              <button className=' flex items-center p-3 gap-2 rounded-full w-50 h-10 bg-red-500 text-white hover:bg-red-200' >
                <HiOutlineDownload />Download Resume</button>
            </a>
            <a href="#project">

            <button className=' rounded-full w-30 h-10 bg-red-400 text-white hover:bg-red-500'>
              View Projects
            </button>
            </a>
          </div>
        </div>
        <div className=" mt-17 right-[16vw]" >
          <img src='img.jpg' className="rounded-full object-cover object-top items-center w-90 h-90"></img>
        </div>
        </div>
      </motion.section>
    </>
  )
}

export default HomePage;