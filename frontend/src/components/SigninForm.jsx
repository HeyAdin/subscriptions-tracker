import { motion } from "motion/react"
import { Input } from "./Input"
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";

export const SigninForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    function submitForm() {
        const payload = {
            email,
            password
        };
        fetch('http://localhost:3200/api/v1/auth/sign-in', {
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
                alert("user signed in");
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
        <h1 className="text-center xl:mt-2 xl:text-2xl font-bold 2xl:text-4xl text-2xl ">Sign-in</h1>
        <div className="flex flex-col 2xl:gap-2 w-full">
            <Input inputType={"email"} inputTitle={"Email"} inputPlaceholder={"xyz@gmail.com"} inuputFunction={inputFunctionEmail} />
            <Input inputType={"password"} inputTitle={"Password"} inputPlaceholder={"Xyz@1234"} inuputFunction={inputFunctionPassword} />
            {error ? <div className="text-red-700 text-sm text-center">{error}</div> : null}
            <button
                onClick={submitForm}
                className="bg-[#E3B616] text-center text-md py-1 px-4 xl:text-sm 2xl:text-2xl 2xl:w-[200px] xl:py-1 shadow-sm  rounded-3xl mt-4 cursor-pointer hover:bg-[#fff] hover:text-[#7d5bd3] xl:px-5 xl:w-[150px] m-auto transform hover:-translate-y-1 duration-300">Sign In</button>
        </div>
        <p className="2xl:text-lg text-[14px] xl:text-[12px] font-[400] -mt-2">Don't have an account <Link to="/sign-up" className="underline hover:text-[#fff] text-[#E3B616]">Sign up</Link> </p>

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