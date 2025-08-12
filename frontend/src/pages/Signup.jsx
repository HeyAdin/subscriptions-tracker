import { Navbar } from "../components/Navbar"
import { HeroSignup } from "../components/HeroSignup"
import { SignupForm } from "../components/SignupForm"
import { useNavigate } from "react-router-dom"
import { useCallback } from "react"
const navText = ['Sign in', 'Contact Us']
export default function Signup(){
    const navigate = useNavigate();
    const handleOnClick = useCallback(()=>{navigate('/sign-in')},[]);
    return <div className="">
        <Navbar navText={navText} handleOnClick={handleOnClick} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <HeroSignup />
            <SignupForm />
        </div>
    </div>
}
