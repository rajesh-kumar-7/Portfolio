import React from "react";
import { motion } from "motion/react";

const Sdiv = ({ src, text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -6,
        scale: 1.05,
      }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
      viewport={{ once: true }}

      className="
      group
      flex
      items-center
      gap-3
      bg-white
      border
      border-gray-200
      rounded-xl
      p-3
      shadow-sm
      cursor-pointer
      hover:shadow-lg
      hover:border-red-400
      transition-all
      duration-300
      "
    >

      <div className="
        bg-gray-100
        rounded-lg
        p-2
        group-hover:bg-red-100
        transition
      ">
        <img
          src={src}
          alt={text}
          className="
          w-8
          h-8
          object-contain
          "
        />
      </div>


      <p className="
        font-medium
        text-gray-700
        group-hover:text-red-500
        transition
      ">
        {text}
      </p>


    </motion.div>
  );
};

export default Sdiv;