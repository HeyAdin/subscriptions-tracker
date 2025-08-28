import { Heading2 } from "./Heading2";
import { PaymentReminderCard } from "./PaymentReminderCard";
import { Button } from "./Button";

export const PaymentReminder = ({ subs }) => {
    subs.sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));
    console.log(subs);
    return <div className="2xl:flex-1/7 xl:flex-1/6">
        <Heading2 headingText={"Upcoming Payments reminders"} />
        <div className="mt-5 flex flex-col">
            {subs.map((sub) => {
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
    </div>
} 