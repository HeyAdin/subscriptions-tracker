export const Button = ({ btnText, handleOnclick, buttonType}) => {
    return <button
        onClick={handleOnclick}
        className={`${buttonType === "purple"? 'bg-main-purple text-white' : "bg-[#E3B616]"} xl:py-1 xl:px-5 2xl:py-1.5 2xl:px-6 text-dark-purple font-bold text-center xl:text-[12px] 2xl:text-lg  shadow-sm  rounded-3xl  cursor-pointer hover:bg-[#fff] hover:text-[#7d5bd3] transform hover:-translate-y-1 duration-300`}>
        {btnText}
    </button>
}

