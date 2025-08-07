import { motion } from "motion/react"
export const PaymentReminderCard = () => {
    return <motion.div
        initial={{
            opacity: 0,
            y: 100
        }}
        animate={{
            opacity: 1,
            y: 0
        }}
        transition={{
            duration: 0.7
        }}
        className="flex 2xl:gap-7 xl:gap-5 items-center 2xl:py-3 xl:py-2 2xl:px-4 xl:px-3 rounded-xl 2xl:my-3 xl:my-2 hover:bg-dark transform hover:-translate-y-1 duration-300" >
        <div className="rounded-[50%] 2xl:h-15 2xl:w-15 xl:h-10 xl:w-10 border text-center flex justify-center items-center bg-dark">
            <p className="2xl:text-2xl xl:text-[16px] font-bold ">2</p>
        </div>
        <div>
            <h3 className="2xl:text-[19px] xl:text-[14px] font-bold">Subscription renewal alert</h3>
            <p className="2xl:text-sm xl:text-[10px] text-gray-300">OTT platform payment</p>
        </div>
        <div className="self-start mt-2">
            <p className="font-bold 2xl:text-[17px] xl:text-[12px]">11:30-12:00</p>
        </div>
    </motion.div >
}