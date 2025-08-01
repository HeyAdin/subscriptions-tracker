import { Navbar } from "../components/Navbar"
import { HeroSignup } from "../components/HeroSignup"
import { SignupForm } from "../components/SignupForm"
const navText = ['Sign in', 'Contact Us']
export const Signup = () => {
    return <div className="">
        <Navbar navText={navText} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <HeroSignup />
            <SignupForm />
        </div>
    </div>
}
