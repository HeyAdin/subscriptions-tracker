import { Navbar } from "../components/Navbar"
import hero from '../assets/hero.png'
const navText = ['Sign in', 'Contact Us']
export const Signup = () => {
    return <div className="">
        <Navbar navText={navText} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <div className="relative">
                {/* Hero Image */}
                <h1 className="text-center absolute 2xl:top-[5%] 2xl:left-[25%] xl:left-[18%] xl:top-[4%] xl:text-2xl 2xl:text-3xl font-bold ">Never Pay for What <br /> YOU FORGOT</h1>
                <img src={hero} alt="hero" className="xl:w-100 2xl:w-130 filter drop-shadow-[0_5px_100px_#246172] hover:drop-shadow-[0_5px_100px_#1038b2] duration-300"/>
            </div>
            <div className=" border w-[40%] relative">
                {/* Form */}
                <h1 className="text-center mt-5 xl:text-2xl font-bold 2xl:text-4xl ">Signup</h1>
            </div>
        </div>
    </div>
}