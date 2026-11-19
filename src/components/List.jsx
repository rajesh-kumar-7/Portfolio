import React from 'react';

const List = ({ link, text, onClick }) => {
  return (
    <li>
      <a
        href={link}
        onClick={onClick}
        className="flex items-center px-3.5 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-red-600 hover:bg-red-50/80 transition-all duration-150"
      >
        {text}
      </a>
    </li>
  );
};

export default List;
