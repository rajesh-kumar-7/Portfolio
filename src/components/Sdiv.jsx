import React from "react";

const Sdiv = ({ src, icon, text, level }) => {
  return (
    <div className="group flex items-center gap-3 rounded-xl border-2 border-slate-900 bg-white p-2.5 sm:p-3 shadow-[2px_2px_0px_0px_#0f172a] hover:border-red-600 hover:shadow-[3px_3px_0px_0px_#ef4444] hover:-translate-y-0.5 transition-all duration-150">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1.5 group-hover:bg-red-50 transition-colors">
        {src ? (
          <img
            src={src}
            alt={text}
            className="h-full w-full object-contain filter group-hover:scale-110 transition duration-200"
          />
        ) : (
          <span className="text-xl text-slate-700 group-hover:text-red-600 transition">
            {icon}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-sans text-xs sm:text-sm font-bold text-slate-800 group-hover:text-red-600 transition truncate">
          {text}
        </p>
        {level && (
          <p className="font-mono text-[10px] text-slate-400 group-hover:text-red-400 transition truncate">
            {level}
          </p>
        )}
      </div>
    </div>
  );
};

export default Sdiv;
