import React from 'react'
import {motion} from 'motion/react'
import { BsFillMortarboardFill } from "react-icons/bs";

const Education = () => {
  return (
    
    <>
    <motion.section
    initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeIn" }}
      viewport={{ once: false }} 
       id="education" className="min-h-screen">
      <div className='flex flex-col items-center justify-center align-center'>
        <p className=' mouse-memoirs-regular text-red-500 text-6xl ml-10 mt-30'>EDUCATION</p>
        <p className='ml-9 text-gray-400'>My academic journey</p>
      </div>
      <div className='flex justify-center align-center mt-10'>

      <motion.div 
       initial={{ opacity: 0, y: 60 }}
       whileInView={{ opacity: 1, y: 0 }}
       transition={{ duration: 0.8, ease: "easeIn" }}
      viewport={{ once: false }} 
      className=" hover:bg-gray-100 bg-gray-200 rounded w-130 p-4 m-10 gap-10">
        <div className='flex gap-5'>

        <div>
          
        <BsFillMortarboardFill className='text-5xl' />
        </div>
        <div>

        <p className='text-2xl'>Bachelor of Computer Applications</p>
        <p>
Tilak Raj Chadha Institute of Management & Technology</p>
        </div>
        </div>
<div className='bg-red-400 mt-3 ml-15 rounded w-30 items-center align-center justify-center flex p-1 '> <p>2024-present</p></div>
      </motion.div>
       </div>
    </motion.section>
    </>
  )
}

export default Education;