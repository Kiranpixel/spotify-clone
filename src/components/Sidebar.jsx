import React from 'react'
import { assets } from '../assets/assets.js'

const Sidebar = () => {
  return (
   <div className='w-[25%] hidden h-full flex-col p-2 gap-2 text-white lg:flex'>
    <div className='bg-[#121212] h-[15%] rounded flex flex-col justify-around'>
        <div className='flex items-center gap-3 pl-8 cursor-pointer'>
            <img className='w-6' src={assets.home_icon} alt="" />
            <p className='font-bold'>Home</p>
        </div>

        <div className='flex items-center gap-3 pl-8 cursor-pointer'>
            <img className='w-6' src={assets.search_icon} alt="" />
            <p className='font-bold'>Search</p>
        </div>
    </div>
    <div className='bg-[#121212] h-[85%] rounded'>
        <div className='p-4 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
                <img className='w-8' src={assets.stack_icon} alt="" />
                <p className='font-semibold'>Your Library</p>
            </div>
             <div className='flex items-center gap-3'>
                <img className='w-5' src={assets.arrow_icon} alt="" />
                <img className='w-5' src={assets.plus_icon} alt="" />
               
            </div>
        </div>
        <div className='flex flex-col items-start justify-start gap-1 pl-4 m-2 bg-[#242424] p-4 font-semibold rounded'>
            <h1>Create Your First Playlist</h1>
            <p className='font-light'>it's easy, we will help you</p>
            <button className='px-4 py-1.5 bg-white text-black text-[15px] rounded-full mt-4'>Create Playlist</button>
        </div>

        <div className='flex flex-col items-start justify-start gap-1 pl-4 m-2 bg-[#242424] p-4 font-semibold rounded mt-4'>
            <h1>Let's find some podcast to follow</h1>
            <p className='font-light'>we will keep you updated on new episodes</p>
            <button className='px-4 py-1.5 bg-white text-black text-[15px] rounded-full mt-4'>Browse Podcasts</button>
        </div>

    </div>


   </div>
  )
}

export default Sidebar