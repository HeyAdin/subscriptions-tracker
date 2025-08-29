import { Heading2 } from "./Heading2";
import { PaymentReminderCard } from "./PaymentReminderCard";
import { Button } from "./Button";
import { motion } from "motion/react"

export const PaymentReminder = ({ subs }) => {
    subs.sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));
    console.log(subs);
    return <>
        {subs.length == 0 ? <div className="2xl:flex-1/7 xl:flex-1/6 ">
            <Heading2 headingText={"Upcoming Payments reminders"} />
            <div className="mt-5 flex flex-col h-120 justify-center items-center">
                <div className="flex 2xl:gap-5 xl:gap-2 2xl:text-lg font-[500] xl:text-[12px] 2xl:h-140 xl:h-95 justify-center items-center"><p>No upcoming payment reminder</p></div>
            </div>
        </div> : <motion.div
            initial={{
                opacity: 0,
                y: 100
            }}
            animate={{
                opacity: 1,
                y: 0
            }}
            transition={{
                duration: 0.7,
                ease: "easeOut"
            }}
            className="2xl:flex-1/7 xl:flex-1/6 ">
            <Heading2 headingText={"Upcoming Payments reminders"} />
            <div className="mt-5 flex flex-col max-h-120">
                {subs.slice(0, 4).map((sub) => {
                    const description = `Your ${sub.name} subscription is due for renewal on ${new Date(sub.renewalDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`;
                    const timeDiff = new Date(sub.renewalDate) - new Date();
                    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
                    const timeText = daysLeft > 0 ? `in ${daysLeft} days` : daysLeft === 0 ? 'today' : `${Math.abs(daysLeft)} days ago`;
                    return daysLeft >= 30 ? null : (
                        <PaymentReminderCard
                            key={sub._id}
                            expDate={new Date(sub.renewalDate).toLocaleDateString("en-GB", {
                                day: "2-digit"
                            })}
                            reminderTitle={sub.name}
                            reminderDescription={description}
                            time={timeText}
                        />
                    );
                })}
                <Button btnText={"view full list"} buttonType={"purple"} />
            </div>
        </motion.div>}
    </>
} 