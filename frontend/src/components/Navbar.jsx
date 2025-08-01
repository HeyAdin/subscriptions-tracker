import logo from '../assets/logo.png';
import { motion } from "motion/react";
import { memo } from 'react';
export const Navbar = memo(({ navText }) => {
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
            duration: 1
        }}
        className="xl:max-w-[70%] 2xl:max-w-[70%] px-1 xl:py-1 flex justify-between items-center m-auto rounded-xl shadow-sm mb-7">
        {/* left navbar content logo */}
        <div className=' cursor-pointer'>
            <img src={logo} alt="logo" className='w-10 h-10 2xl:w-12 2xl:h-12 object-cover hover:drop-shadow-[0_5px_10px_#b4fccf] duration-300' />
        </div>
        {/* right navbar content */}
        <div className='flex gap-1 xl:gap-2 2xl:gap-3 ' >
            {navText.map((title, index) => {
                return <div key={index} className='cursor-pointer text-sm 2xl:text-lg font-[500] lg:px-4 lg:py-1 px-1 hover:bg-[#456552] duration-300 transform hover:-translate-y-1 rounded-sm hover:text-[#b4fccf]' >
                    {title}
                </div>
            })}
        </div>

    </motion.div >
})