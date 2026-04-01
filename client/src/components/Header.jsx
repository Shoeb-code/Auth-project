import React, { useContext } from 'react'
import { assets } from '../assets/assets.js'
import { AppContent } from '../context/AppContext.jsx'

function Header() {

  const{userData} =useContext(AppContent);

  return (
    <div className='flex flex-col items-center text-center mt-40 px-4 text-gray-800'>
          <img src={assets.header_img} alt="" className='w-36 h-26 rounded-full mb-6'/>

          <h2 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey {userData ? userData.name : "Developer" } <img src={assets.hand_wave} alt="" className='w-8 aspect-square' /></h2>

        <h1 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to Our App</h1>

        <p className='mb-8 max-w-md'>Let's start with a quick product tour and we will have you up and running in no time </p>

        <button className='border border-gray-500 rounded-full px-8 py-2.5
        hover:bg-gray-100'>Get Started </button>

    </div>
  )
}

export default Header
