import React from 'react'
import { motion } from 'motion/react'
const Project = () => {
  return (
    <>
      <motion.section initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeIn" }}
        viewport={{ once: false }} className="min-h-screen" id='project'>

        <div className='flex flex-col align-center justify-center items-center'>

          <p className=" mouse-memoirs-regular text-red-500 mt-5 text-6xl ml-10 ">PROJECTS</p>
          <p className='ml-8'>A selection of my recent work</p>
        </div>
        <div className='flex gap-5 flex-wrap mt-10'>
        <motion.div initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeIn" }}
        viewport={{ once: false }} className=' flex flex-col  gap-2 ml-10 w-70 bg-gray-200 p-3 rounded-lg'>
          <img src='petzone.png' className='w-70 rounded'></img>
          <p className='text-xl'> PetZone - Pet Adoption Site</p>
          <div className='flex flex-wrap gap-3'>

            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>React</p>
            </div>
            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>Node</p>
            </div>
            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>MongoDB</p>
            </div>
          </div>
          <div >
            <p className='text-sm'>PetZone is a full-stack web application developed using the MERN stack that allows users to list their pets for sale or adoption and enables others to browse and adopt pets easily.</p>
          </div>
          <div className='flex gap-3'>
            <a href='https://petzone.vercel.app/' target='_blank'><button className='bg-red-400 rounded-lg text-white text-sm p-1'>Live</button></a>
            <a href='https://github.com/rajesh-kumar-7/Petzone-frontend' target='_blank'><button className='bg-red-400 rounded-lg text-white text-sm p-1'>Code</button></a>
          </div>

        </motion.div>

        <motion.div initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeIn" }}
        viewport={{ once: false }} className=' flex flex-col  gap-2 ml-10 w-70 bg-gray-200 p-3 rounded-lg'>
          <img src='postly.png' className='w-70 rounded'></img>
          <p className='text-xl'>Postly - Blogging Platform</p>
          <div className='flex flex-wrap gap-3'>

            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>EJS</p>
            </div>
            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>Node</p>
            </div>
            <div className='bg-red-300 rounded-lg p-1 text-sm text-white'>
              <p>MongoDB</p>
            </div>
          </div>
          <div >
            <p className='text-sm'>Postly is a web-based blogging application built using Node.js and MongoDB that allows users to create, publish, and manage blog posts with images.</p>
          </div>
          <div className='flex gap-3'>
            <a href='https://postly-vsis.onrender.com/' target='_blank'><button className='bg-red-400 rounded-lg text-white text-sm p-1'>Live </button></a>
            <a href='https://github.com/rajesh-kumar-7/postly' target='_blank'><button className='bg-red-400 rounded-lg text-white text-sm p-1'>Code</button></a>
          </div>

        </motion.div>


        </div>
      </motion.section>
    </>
  )
}

export default Project