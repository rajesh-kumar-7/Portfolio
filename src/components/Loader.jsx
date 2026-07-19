import { motion } from "motion/react";
import { useEffect, useState } from "react";

const Loader = () => {
  const text = "RJ.DEV_";

  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index + 1));
      index++;

      if (index === text.length) {
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black"
    >
      <h1 className="text-6xl font-bold text-red-500 font-mono">
        {displayText}
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 0.8,
          }}
        >
          |
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-5 text-lg text-gray-300"
      >
        Loading Portfolio...
      </motion.p>
    </motion.div>
  );
};

export default Loader;