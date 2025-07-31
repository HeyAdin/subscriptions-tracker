import { Navbar } from "../components/Navbar"
import hero from '../assets/hero.png'
import { motion } from "motion/react"
import { Input } from "./Input"

const navText = ['Sign in', 'Contact Us']
export const Signup = () => {
    return <div className="">
        <Navbar navText={navText} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <div className="relative">
                {/* Hero Image */}
                <h1 className="text-center xl:mt-5 xl:text-2xl 2xl:text-3xl font-bold "><span className="2xl:text-4xl xl:text-3xl">Never Pay for What</span> <br /> YOU FORGOT</h1>
                <img src={hero} alt="hero" className="xl:-mt-25 xl:w-100 2xl:w-130 filter drop-shadow-[0_5px_100px_#246172] hover:drop-shadow-[0_5px_100px_#b4fccf] duration-300" />
            </div>
            <div className=" xl:w-[30%] 2xl:w-[35%] xl:px-3 shadow flex flex-col items-center gap-5 2xl:gap-8">
                {/* Form */}
                <h1 className="text-center xl:mt-2 xl:text-2xl font-bold 2xl:text-4xl ">Signup</h1>
                <div className="flex flex-col 2xl:gap-2">
                    <div className="flex gap-2">
                        <Input inputType={"text"} inputTitle={"First Name"} inputPlaceholder={"John"} inuputFunction={() => { }} />
                        <Input inputType={"text"} inputTitle={"Last Name"} inputPlaceholder={"Doe"} inuputFunction={() => { }} />
                    </div>
                    <Input inputType={"email"} inputTitle={"Email"} inputPlaceholder={"xyz@gmail.com"} inuputFunction={() => { }} />
                    <Input inputType={"password"} inputTitle={"Password"} inputPlaceholder={"Xyz@1234"} inuputFunction={() => { }} />
                    <button
                        onClick={()=>{}}
                        className="bg-[#B1C8BE] text-center xl:text-sm 2xl:text-2xl 2xl:w-[200px] xl:py-1 shadow-sm  rounded-sm mt-4 cursor-pointer hover:bg-[#456552] hover:text-[#b4fccf] xl:px-5 xl:w-[150px] m-auto transform hover:-translate-y-1 duration-300">Sign Up</button>
                </div>
                <p className="2xl:text-lg text-[12px] font-[400] -mt-2">Already have an account <a href="#" className="underline hover:text-[#234343]">Sign in</a> </p>
            </div>
        </div>
    </div>
}