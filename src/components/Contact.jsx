import React from 'react'
import { motion } from 'motion/react'
import { MdOutlineEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { HiOutlineUserCircle } from "react-icons/hi";
import { AiFillLinkedin } from "react-icons/ai";
import { AiFillGithub } from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";
const Contact = () => {
    return (
        <>
            <motion.section initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: false }} id="contact" className='min-h-screen'>
                <div className='flex flex-col gap-20'>

                    <div className='flex flex-col items-center'>
                        <p className=' mouse-memoirs-regular text-6xl text-red-500'>Get in Touch</p>
                        <p className='text-lg'>Have a project in mind or just want to say hello?</p>
                    </div>
                    
                </div>
                <div className='align-center items-center flex flex-col gap-10 justify-center mt-10'>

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
                                   
                                </motion.div>
                                    <div className='flex p-2 text-white rounded-lg bg-red-500 justify-center items-center gap-2 text-xl'>
                                       <MdEmail />
                                        <a href='mailto:rajeshkumarwork7@gmail.com' target='_blank'> Send me an Email</a>
                
                                    </div>

                  </div>
            </motion.section>

        </>
    )
}

export default Contact