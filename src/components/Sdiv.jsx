import React from 'react'
import {motion} from 'motion/react'
const Sdiv = (e) => {
  return (
    <>
        <motion.div
        initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false}}
       className="hover:bg-gray-200  flex gap-1 items-center bg-gray-100 border-solid border-gray-400 border-1 p-2 rounded">
            <img src={e.src} className="w-5 h-5"></img>
            <p className=" text-black ">{e.text}</p>
          </motion.div>
    </>
  )
}

export default Sdiv