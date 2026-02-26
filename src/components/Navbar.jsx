import React from 'react'
import List from './List'
const Navbar = () => {
  return (
    <>
    <div className='sticky h-16 top-0 bg-white w-full  flex'>
          <div className='flex justify-center items-center gap-2 ml-[5vw] '>
            <div className='bg-red-500 w-[3vw] h-[6vh] rounded  flex justify-center items-center'>
              <p className="text-white md:text-xl text-[2vw]"> &lt;/&gt; </p>
            </div>
            <p className="text-3xl mouse-memoirs-regular hover:text-gray-200">RJ.DEV</p>
          </div>
          <div className="gap-98% flex justify-center  items-center border-gray-10 md:ml-60">
            <ul className="flex gap-10 ">
              <List link={"#home"} text={"HOME"} />
              <List  link={"#about"}text={"ABOUT"} />
              <List  link={"#skills"}text={"SKILLS"} />
              <List link={"#education"} text={"EDUCATION"} />
              <List link={"#project"} text={"PROJECT"} />
              <List link={"#contact"} text={"CONTACT"} />
            </ul>
          </div>
        </div>
    </>
  )
}

export default Navbar