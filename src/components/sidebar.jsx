import React, { useState } from 'react'
import { Menus } from '../collection/Menu'
import { Link } from 'react-router-dom'

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false)
  return (
    <>
    <button className='fixed top-5 rounded-lg left-4 z-50 md:hidden cursor-pointer p-2 text-2xl bg-[#1E1E2E] text-white'
    onClick={()=> setIsOpen(!isOpen)}>
        ☰
    </button>


    <div className={`fixed border-r-2 border-gray-200  top-0 left-0 w-64 p-5 flex flex-col h-screen justify-between z-40 bg-[#1E1E2E] md:bg-transparent py-10 transition-transform duration-300
        ${isOpen ? `translate-x-0`: `-translate-x-full`} md:translate-x-0
        `}>
      
      <div className='flex flex-col gap-2 pt-15'>
        <p className='text-white text-xl font-bold text-center mb-6 tracking-widest uppercase'>
          To Do
        </p>

        {Menus.map((a, index) => (
            <Link to={a.to} key={index} className='flex items-center gap-3 px-4 py-3 rounded-lg text-black hover:bg-black/10 hover:text-black duration-300 transition-all cursor-pointer font-medium'>
                {a.menu_name}
            </Link>
        ))}
      </div>

      <button className='w-full py-3 rounded-lg border border-red-400 text-red-400 hover:bg-red-400 hover:text-white transition-all duration-300 font-semibold'>
        Logout
      </button>

    </div>
    </>
    
  )
}

export default Sidebar