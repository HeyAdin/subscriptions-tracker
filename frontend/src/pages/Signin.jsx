import { HeroSignup } from "../components/HeroSignup"
import { Navbar } from "../components/Navbar"
import { SigninForm } from "../components/SigninForm"
import { useCallback  } from "react"
import { useNavigate } from "react-router-dom"
const navText = ['Sign up', 'Contact Us']
export default function Signin(){
    const navigate = useNavigate()
    const handleOnClick = useCallback(()=>{navigate('/sign-up')},[])
    return <div>
        <Navbar navText={navText} handleOnClick={handleOnClick} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <HeroSignup/>
            <SigninForm/>
        </div>
    </div>
}