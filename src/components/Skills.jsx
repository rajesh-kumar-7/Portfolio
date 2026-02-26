import React from 'react'
import {motion} from 'motion/react'
import Sdiv from './Sdiv'

const Skills = () => {
  return (
    <>
    <motion.section initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false}} id="skills" className='min-h-screen'>

    <div className='flex items-center justify-center align-center flex-col'>
        <p className=" md:text-red-500 mouse-memoirs-regular mt-20 text-5xl ml-10">SKILLS & EXPERTISE</p>
        <p className='p-2'> A collection of technologies I'm proficient with, from languages to frameworks and tools</p>
    </div>
    <div>
      <p className="text-sm md:text-2xl ml-30 mt-10">Languages</p>
        <div className="flex gap-5 ml-30 mt-5">
          
          <Sdiv text="JavaScript" src="js-logo.webp" />
          <Sdiv text="C++" src="cpp.png"/>
          <Sdiv text="HTML5" src="html.png"/>
          <Sdiv text="CSS" src="css.webp"/>
          
        </div>
        <div>
          <p className="text-sm md:text-2xl ml-30 mt-10"> Frameworks & Libraries </p>
           <div className="flex gap-5 ml-30 mt-5">
          
          <Sdiv text="React" src="react.webp" />
          <Sdiv text="Node.js" src="node.png"/>
          <Sdiv text="Express.js" src="ex.png"/>
          <Sdiv text="Tailwind CSS" src="tailwind.png"/>
          
        </div>
        </div>
         <div>
          <p className="text-sm md:text-2xl ml-30 mt-10">Databases</p>
           <div className="flex gap-5 ml-30 mt-5">
          
          <Sdiv text="MongoDB" src="mongo.png" />
          <Sdiv text="MySQL" src="sql.png"/>
         
          
        </div>
        </div>
         <div>
          <p className="text-sm md:text-2xl ml-30 mt-10">Tools & Platforms</p>
           <div className="flex gap-5 ml-30 mt-5">
          
          <Sdiv text="Git/GitHub" src="github.jpg" />
          <Sdiv text="Linux" src="linux.png"/>
          <Sdiv text="Figma" src="figma.png"/>
          <Sdiv text="VS Code" src="vs.png"/>
         
          
        </div>
        </div>
      </div>
    </motion.section>
    </>
  )
}

export default Skills