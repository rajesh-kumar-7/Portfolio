import { motion } from "motion/react";
import { useEffect, useState } from "react";

const Loader = () => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 25;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white px-4 font-sans"
    >
      <div className="w-full max-w-sm rounded-2xl border-2 border-slate-900 bg-white p-6 shadow-[6px_6px_0px_0px_#ef4444] text-center">
        {/* Pixel Block Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-slate-900 bg-red-500 text-white shadow-[3px_3px_0px_0px_#0f172a]">
          <span className="font-pixel text-xl font-bold">&lt;/&gt;</span>
        </div>

        <h2 className="font-pixel text-base font-bold text-slate-900 tracking-wide">
          CRAFTING PORTFOLIO...
        </h2>
        <p className="mt-1 font-mono text-xs text-slate-500">
          Loading chunks: Rajesh Kumar // Full Stack Dev
        </p>

        {/* Minecraft Style Chunky Health / Progress Bar */}
        <div className="mt-5 border-2 border-slate-900 bg-slate-100 p-1 rounded-lg">
          <div
            className="h-3 rounded bg-red-500 transition-all duration-300 shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between font-mono text-xs font-bold text-slate-700">
          <span className="text-red-500">● REDSTONE POWERED</span>
          <span>{percent}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
