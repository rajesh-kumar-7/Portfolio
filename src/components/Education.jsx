import React from "react";
import { motion } from "motion/react";
import { BsFillMortarboardFill } from "react-icons/bs";

const Education = () => {

  const education = [
    {
      title: "Bachelor of Computer Applications",
      institute: "Tilak Raj Chadha Institute of Management & Technology",
      year: "2024 - Present",
      score: "BCA"
    },
    {
      title: "12th - Commerce with Mathematics",
      institute: "HBSE Board",
      year: "2024",
      score: "82%"
    },
    {
      title: "10th Standard",
      institute: "HBSE Board",
      year: "2022",
      score: "94.8%"
    }
  ];


  return (
    <motion.section
      id="education"
      initial={{opacity:0,y:60}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
      viewport={{once:true}}
      className="min-h-screen px-6 md:px-16 lg:px-24 py-20"
    >


      {/* Heading */}
      <div className="text-center">

        <h1 className="
        mouse-memoirs-regular
        text-red-500
        text-6xl
        ">
          EDUCATION
        </h1>

        <p className="text-gray-500 mt-2">
          My academic journey
        </p>

      </div>



      {/* Cards */}
      <div className="mt-12 max-w-3xl mx-auto space-y-6">


      {
        education.map((item,index)=>(

          <motion.div
          key={index}
          initial={{opacity:0,x:-50}}
          whileInView={{opacity:1,x:0}}
          transition={{
            duration:.6,
            delay:index*.2
          }}
          viewport={{once:true}}
          className="
          bg-white
          border
          rounded-2xl
          p-6
          shadow-md
          hover:shadow-xl
          hover:border-red-400
          transition
          "
          >


            <div className="flex gap-5">


              <div className="
              bg-red-100
              p-3
              rounded-full
              h-fit
              ">
                <BsFillMortarboardFill 
                className="text-red-500 text-3xl"
                />
              </div>



              <div>

                <h2 className="
                text-xl
                md:text-2xl
                font-semibold
                ">
                  {item.title}
                </h2>


                <p className="text-gray-600 mt-1">
                  {item.institute}
                </p>


                <div className="
                mt-4
                inline-block
                bg-red-400
                text-white
                px-4
                py-1
                rounded-full
                text-sm
                ">
                  {item.year}
                </div>


                <div className="
                mt-3
                text-gray-700
                font-medium
                ">
                  {item.score}
                </div>


              </div>


            </div>


          </motion.div>

        ))
      }


      </div>


    </motion.section>
  );
};

export default Education;