import { motion } from "motion/react"
export const PaymentReminderCard = ({ expDate, reminderTitle, reminderDescription, time }) => {
    return <motion.div
        initial={{
            opacity: 0,
            y: 100
        }}
        animate={{
            opacity: 1,
            y: 0
        }}
        whileHover={{
            y: -10,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }}
        transition={{
            duration: 0.7,
            ease: "easeOut"
        }}
        className="flex 2xl:gap-7 xl:gap-5 items-center 2xl:py-3 xl:py-2 2xl:px-4 xl:px-3 rounded-xl 2xl:my-3 xl:my-2 hover:bg-gradient-to-l from-0% to-dark " >
        <div className="rounded-[50%] 2xl:min-h-15 2xl:min-w-15 xl:h-10 xl:w-10 border text-center flex justify-center items-center bg-dark">
            <p className="2xl:text-2xl xl:text-[16px] font-bold ">{expDate}</p>
        </div>
        <div>
            <h3 className="2xl:text-[19px] xl:text-[14px] font-bold">{reminderTitle}</h3>
            <p className="2xl:text-sm xl:text-[10px] text-gray-300">{reminderDescription}</p>
        </div>
        <div className="self-start mt-2">
            <p className="font-bold 2xl:text-[17px] xl:text-[12px]">{time}</p>
        </div>
    </motion.div >
}