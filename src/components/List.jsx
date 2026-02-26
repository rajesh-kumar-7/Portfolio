import React from 'react'

const List = (t) => {
  return (
   <li className="hover:bg-red-500 hover:text-white cursor-pointer  text-2xl text-gray-300 rounded mouse-memoirs-regular p-1"><a href={t.link}>{t.text}</a></li>
  )
}

export default List;