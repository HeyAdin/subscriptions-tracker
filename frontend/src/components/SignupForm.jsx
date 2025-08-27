import { motion } from "motion/react"
import { Input } from "./Input"
import { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const SignupForm = () => {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    function submitForm() {
        const payload = { firstName, lastName, email, password };
        setLoading(loading => !loading);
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
                setLoading(loading => !loading);
                navigate('/');
            })
            .catch((err) => {
                console.error("Fetch error:", err);
                setError("Something went wrong. Please try again." + err);
            });
    }
    const inputFunctionPassword = useCallback((e) => {
        console.log("I am input password")
        debouncedInput(e, setPassword, "password", setError);
    }, [password]);

    const inputFunctionFirstName = useCallback((e) => {
        console.log("I am input firstname")
        debouncedInput(e, setFirstName, "firstName", setError);
    }, [firstName]);

    const inputFunctionLastName = useCallback((e) => {
        console.log("I am input lastname")
        debouncedInput(e, setLastName, "lastName", setError);
    }, [lastName]);

    const inputFunctionEmail = useCallback((e) => {
        console.log("I am input email")
        debouncedInput(e, setEmail, "email", setError);
    }, [email]);

    return <motion.div
        initial={{
            x: 500,
            opacity: 0
        }}
        animate={{
            x: 0,
            opacity: 1
        }}
        transition={{
            duration: 0.7
        }}
        className=" xl:w-[30%] 2xl:w-[35%] xl:px-3 shadow flex flex-col items-center gap-5 2xl:gap-8 w-[100%] md:w-[50%] bg-[#7d5bd3]/20 backdrop-blur-7xl rounded-2xl justify-center ">
        {/* Form */}
        <h1 className="text-center xl:mt-2 xl:text-2xl font-bold 2xl:text-4xl text-2xl ">Signup</h1>
        <div className="flex flex-col 2xl:gap-2 ">
            <div className="md:flex gap-2">
                <Input inputType={"text"} inputTitle={"First Name"} inputPlaceholder={"John"} inuputFunction={inputFunctionFirstName} />
                <Input inputType={"text"} inputTitle={"Last Name"} inputPlaceholder={"Doe"} inuputFunction={inputFunctionLastName} />
            </div>
            <Input inputType={"email"} inputTitle={"Email"} inputPlaceholder={"xyz@gmail.com"} inuputFunction={inputFunctionEmail} />
            <Input inputType={"password"} inputTitle={"Password"} inputPlaceholder={"Xyz@1234"} inuputFunction={inputFunctionPassword} />
            {error ? <div className="text-red-700 text-sm text-center">{error}</div> : null}
            <button
                onClick={submitForm}
                disabled={loading}
                className={` ${loading ? "bg-[#706d63]" : "bg-[#E3B616]"} text-center text-md py-1 px-4 xl:text-sm 2xl:text-2xl 2xl:w-[200px] xl:py-1 shadow-sm  rounded-3xl mt-4 cursor-pointer hover:bg-[#fff] hover:text-[#7d5bd3] xl:px-5 xl:w-[150px] m-auto transform hover:-translate-y-1 duration-300`} >Sign Up</button>
        </div>
        <p className="2xl:text-lg text-[14px] xl:text-[12px] font-[400] -mt-2">Already have an account <Link to='/sign-in' className="underline hover:text-[#fff] text-[#E3B616]">Sign in</Link> </p>

    </motion.div>
}
let timeout;

const debouncedInput = (e, setter, field, setError) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        if (e.target.value.trim() == "") {
            setError(field + " is required")
        }
        setter(e.target.value);
        console.log(e.target.value);
    }, 600);
    setError(null);
}