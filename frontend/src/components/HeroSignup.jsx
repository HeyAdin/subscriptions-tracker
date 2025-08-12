import { memo } from "react";
import hero from '../assets/hero.png'
import { motion } from "motion/react";
export const HeroSignup = memo(() => {
    return <motion.div
        initial={{
            x: -500,
            opacity: 0
        }}
        animate={{
            x: 0,
            opacity: 1
        }}
        transition={{
            duration: 0.7
        }}
        className="relative hidden lg:block">
        {/* Hero Image */}
        <h1 className="text-center text-white xl:mt-5 xl:text-2xl 2xl:text-3xl font-bold "><span className="2xl:text-4xl xl:text-3xl">Never Pay for What</span> <br /> YOU FORGOT</h1>
        <img src={hero} alt="hero" className="xl:-mt-25 xl:w-100 2xl:w-130 filter drop-shadow-[0_5px_100px_#423e47] hover:drop-shadow-[0_5px_100px_#f4fccf] duration-300" />
    </motion.div>
})