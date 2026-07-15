import React from 'react'
import { assets } from "../assets/assets"
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='w-full flex justify-between items-center font-semibold'>
        <div className='flex items-center gap-4'>
            <img onClick={()=>navigate(-1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_left} alt="" />
            <img onClick={()=>navigate(1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_right} alt="" />
        </div>
        <div className='flex gap-6 items-center'>
            <p className='bg-white text-black rounded-full px-2 font-bold cursor-pointer text-[15px] hidden md:block'>Explore Premium</p>
            <p className='bg-black rounded-full px-2 cursor-pointer text-[15px]'>Install App</p>
            <p className='bg-green-400 text-black font-bold w-7 h-7 rounded-full flex items-center justify-center'>K</p>
        </div>
      </div>

      <div className='flex gap-2 items-center mt-4'>
        <p className='bg-white text-black px-4 py-1 rounded-2xl cursor-pointer'>All</p>
        <p className='bg-black text-white px-4 py-1 rounded-2xl cursor-pointer'>Music</p>
        <p className='bg-black text-white px-4 py-1 rounded-2xl cursor-pointer'>Podcast</p>
      </div>
    </>
  )
}

export default Navbar