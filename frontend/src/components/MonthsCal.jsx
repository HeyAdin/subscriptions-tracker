import { motion } from "motion/react";

export const MonthCal = ({ subscriptions }) => {

    const date = new Date();
    const months = [];
    const currentMonth = date.toLocaleDateString('default', { month: "short" })
    for (let i = 0; i < 6; i++) {
        const tempData = new Date(date);
        tempData.setMonth(date.getMonth() - i);
        const monthName = tempData.toLocaleDateString('default', { month: "short" });
        const key = `${tempData.getFullYear()}-${String(tempData.getMonth() + 1).padStart(2, "0")}`;
        months.push({ name: monthName, key });
    }


    let counts = {};
    subscriptions.forEach(sub => {
        const d = new Date(sub.startDate);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        counts[key] = (counts[key] || 0) + 1;
    });

    return <div className="flex gap-4 text-center">
        {months.map((mon, index) => {
            const isCurrent = mon.name === currentMonth;
            const count = counts[mon.key] || 0;
            return <div key={index}
                className={`${isCurrent ? 'bg-dark text-white' : ''}border-gray-400 border xl:w-11 2xl:w-17 text-center xl:py-1 2xl:py-2 rounded-md xl:mt-2 2xl:mt-4 cursor-pointer font-[500] hover:bg-dark`}>
                <div >{mon.name}</div>
                {count}
            </div>
        })}
    </div>
}