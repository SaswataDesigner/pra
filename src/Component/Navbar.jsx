import React from 'react'

const Navbar = () => {
  return (
    <div className="main-nav bg-[#1D1A29] py-4">


        <div className='w-7xl flex justify-between m-auto'>

            <div className="logo text-2xl text-white font-bold"><h2>Saswata</h2></div>
        <div className="nav">
            <ul className='flex'>
                <li className='text-white text-lg px-4'>
                    <a href="">Home</a>
                </li>
                <li className='text-white text-lg px-4'>
                    <a href="">About Me</a>
                </li>
                <li className='text-white text-lg px-4'>
                    <a href="">Skills</a>
                </li>
                <li className='text-white text-lg px-4'>
                    <a href="">Portfolio</a>
                </li>
                <li className='text-white text-lg px-4'>
                    <a href="">Contact Me</a>
                </li>
            </ul>
        </div>

        </div>
        
    </div>
  )
}

export default Navbar