import { motion } from "motion/react";

export const MonthCal = () => {
    const date = new Date();
    const months = [];
    const currentMonth = date.toLocaleDateString('default', { month: "short" })
    let id = 1;
    for (let i = 0; i < 6; i++) {
        const tempData = new Date(date);
        tempData.setMonth(date.getMonth() - i);
        const monthName = tempData.toLocaleDateString('default', { month: "short" });
        months.push(monthName);
    }
    console.log(months);
    return <div className="flex gap-4 text-center">
        {months.map((mon, index) => {
            const isCurrent = mon === currentMonth;
            return <div key={index}
                className={`${isCurrent ? 'bg-dark text-white' : ''}border-gray-400 border xl:w-11 2xl:w-17 text-center xl:py-1 2xl:py-2 rounded-md xl:mt-2 2xl:mt-4 cursor-pointer font-[500] hover:bg-dark`}>
                <div >{mon}</div>
                {id++}
            </div>

        })}
    </div>
}