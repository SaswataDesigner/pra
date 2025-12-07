import React from 'react'
import Heroimg from '../assets/Saswata-Profile.png'

const Hero = () => {
  return (
    <div className='hero flex justify-between items-center w-7xl m-auto'>

        <div className="left-text text-white pt-8">
            <p><strong className='text-2xl text-[#03A9F4] py-2'>Hello, My name is</strong></p>
            <h1 className='text-5xl font-semibold py-2'>Saswata Saha</h1>
            <h3 className='text-2xl py-2'>Wordpress Developer</h3>
            <button className='bg-[#03a9f4] py-2 px-6 my-2 rounded-xl'>Hire Me</button>
        </div>

        <div className="right-img pt-8">
           <img src={Heroimg} />
        </div>

    </div>
  )
}

export default Hero