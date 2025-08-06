import { HeroSignup } from "../components/HeroSignup"
import { Navbar } from "../components/Navbar"
import { SigninForm } from "../components/SigninForm"
const navText = ['Sign up', 'Contact Us']

export const Signin = () => {
    return <div>
        <Navbar navText={navText} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <HeroSignup/>
            <SigninForm/>
        </div>
    </div>
}