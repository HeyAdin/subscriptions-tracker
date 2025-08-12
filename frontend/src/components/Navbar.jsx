import logo from '../assets/logo.png';
import { motion } from "motion/react";
import { memo } from 'react';
export const Navbar = memo(({ navText ,handleOnClick}) => {
    console.log("navbar")
    return <motion.div
        initial={{
            y: -10,
            scale: 0.5,
            opacity: 0
        }}
        animate={{
            opacity: 1,
            scale: 1,
            y: 0
        }}
        transition={{
            duration: 0.7
        }}
        className="xl:max-w-[70%] 2xl:max-w-[70%] px-1 xl:py-1 flex justify-between items-center m-auto rounded-3xl shadow-sm  bg-[#7d5bd3]/20 backdrop-blur-7xl mb-7 ">
        {/* left navbar content logo */}
        <div className=' cursor-pointer'>
            <img src={logo} alt="logo" className='w-10 h-10 2xl:w-12 2xl:h-12 object-cover hover:drop-shadow-[0_5px_10px_#b4fccf] duration-300 filter invert' />
        </div>
        {/* right navbar content */}
        <div className='flex gap-1 xl:gap-2 2xl:gap-3 ' >
            {navText.map((title, index) => {
                {
                    if (title === 'Sign in' || title === 'Sign up') {
                        return <div onClick={handleOnClick} key={index} className='cursor-pointer text-sm 2xl:text-lg font-[700] lg:px-6 lg:py-1 px-1 hover:bg-[#ffffff] duration-300 transform hover:-translate-y-1 rounded-2xl bg-[#E3B616] hover:text-[#7d5bd3]' >
                            {title}
                        </div>
                    }
                }
                return <div key={index} className='cursor-pointer text-sm 2xl:text-lg font-[700] lg:px-4 lg:py-1 px-1 hover:bg-[#ffff] duration-300 transform hover:-translate-y-1 rounded-2xl hover:text-[#7d5bd3]' >
                    {title}
                </div>
            })}
        </div>

    </motion.div >
})