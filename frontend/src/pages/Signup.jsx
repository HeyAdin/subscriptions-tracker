import { Navbar } from "../components/Navbar"

import { motion, time } from "motion/react"
import { Input } from "./Input"
import { useMemo, useState } from "react"
import { HeroSignup } from "../components/HeroSignup"

const navText = ['Sign in', 'Contact Us']
let timeout;
export const Signup = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    function submitForm() {
        const payload = {
            firstName,
            lastName,
            email,
            password
        };
        fetch('http://localhost:3200/api/v1/auth/sign-up', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
            .then(async (response) => {
                const res = await response.json();
                if (!response.ok) {
                    setError("Status code " + response.status + " " + res.error)
                    return;
                }
                const token = res.data.token;
                localStorage.setItem("token", token);
                alert("user created");
            })
            .catch((err) => {
                console.error("Fetch error:", err);
                setError("Something went wrong. Please try again."+ err);
            });
    }
    return <div className="">
        <Navbar navText={navText} />
        <div className="flex justify-center 2xl:justify-around 2xl:mt-30 xl:mt-15 xl:gap-20">
            <HeroSignup />
            <motion.div
                initial={{
                    x: 500,
                    opacity: 0
                }}
                animate={{
                    x: 0,
                    opacity: 1
                }}
                transition={{
                    duration: 1
                }}
                className=" xl:w-[30%] 2xl:w-[35%] xl:px-3 shadow flex flex-col items-center gap-5 2xl:gap-8 w-[100%] md:w-[50%]">
                {/* Form */}
                <h1 className="text-center xl:mt-2 xl:text-2xl font-bold 2xl:text-4xl text-2xl ">Signup</h1>
                <div className="flex flex-col 2xl:gap-2 ">
                    <div className="md:flex gap-2">
                        <Input inputType={"text"} inputTitle={"First Name"} inputPlaceholder={"John"} inuputFunction={(e) => {
                            clearTimeout(timeout);
                            timeout = setTimeout(() => {
                                if (e.target.value.trim() == "") {
                                    setError("fullname is required")
                                }
                                setFirstName(e.target.value);
                                console.log(e.target.value);
                            }, 600);
                            setError(null);
                        }} />
                        <Input inputType={"text"} inputTitle={"Last Name"} inputPlaceholder={"Doe"} inuputFunction={(e) => {
                            clearTimeout(timeout);
                            timeout = setTimeout(() => {
                                if (e.target.value.trim() == "") {
                                    setError("fullname is required")
                                }
                                setLastName(e.target.value);
                                console.log(e.target.value);
                            }, 600);
                            setError(null);
                        }} />
                    </div>
                    <Input inputType={"email"} inputTitle={"Email"} inputPlaceholder={"xyz@gmail.com"} inuputFunction={(e) => {
                        clearTimeout(timeout);
                        timeout = setTimeout(() => {
                            if (e.target.value.trim() == "") {
                                setError("email is required")
                            }
                            setEmail(e.target.value);
                            console.log(e.target.value);
                        }, 600);
                        setError(null);
                    }} />
                    <Input inputType={"password"} inputTitle={"Password"} inputPlaceholder={"Xyz@1234"} inuputFunction={(e) => {
                        clearTimeout(timeout);
                        timeout = setTimeout(() => {
                            if (e.target.value.trim() == "") {
                                setError("password is required")
                            }
                            setPassword(e.target.value);
                            console.log(e.target.value);
                        }, 600);
                        setError(null);
                    }} />
                    {error ? <div className="text-red-700 text-sm text-center">{error}</div> : null}
                    <button
                        onClick={submitForm}
                        className="bg-[#B1C8BE] text-center text-md py-1 px-4 xl:text-sm 2xl:text-2xl 2xl:w-[200px] xl:py-1 shadow-sm  rounded-sm mt-4 cursor-pointer hover:bg-[#456552] hover:text-[#b4fccf] xl:px-5 xl:w-[150px] m-auto transform hover:-translate-y-1 duration-300">Sign Up</button>
                </div>
                <p className="2xl:text-lg text-[14px] xl:text-[12px] font-[400] -mt-2">Already have an account <a href="#" className="underline hover:text-[#234343]">Sign in</a> </p>

            </motion.div>
        </div>
    </div>
}
