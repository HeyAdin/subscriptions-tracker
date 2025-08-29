import { Button } from "../components/Button"
import { Heading2 } from "../components/Heading2"
import { Heading3 } from "../components/Heading3"
import { MainHeader } from "../components/MainHeader"
import { MonthCal } from "../components/MonthsCal"
import { SubscriptionCard1 } from "../components/SubscriptionCard1"
import netflixLogo from '../assets/netflix.svg'
import amazonLogo from '../assets/amazonprime.svg'
import mainlogo from '../assets/logo.png';
import { useEffect, useState } from "react"
import { SideBar } from "../components/Sidebar"
import { Search } from "../components/Search"
import { PaymentReminder } from "../components/PaymentReminder"
import { motion } from "motion/react"

export default function Dashboard() {
    const [subscriptions, setSubscriptions] = useState([]);
    const token = localStorage.getItem("token");
    const [activeSubs, setActiveSubs] = useState([]);
    const [expiredSubs, setExpiredSubs] = useState(0);
    if (!token) {
        console.log("you are not allowed");
        return <div>not allowed</div>;
    }
    useEffect(() => {
        fetch('http://localhost:3200/api/v1/subscriptions/', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "authorization": 'Bearer ' + token
            }
        })
            .then(async (response) => {
                const json = await response.json();
                console.log(json);
                if (!json.data.length == 0) {
                    setSubscriptions(json.data);
                    const active = json.data.filter((sub) => sub.status === "active");
                    setActiveSubs(active);
                    const expired = json.data.length - active.length;
                    setExpiredSubs(expired);
                }
            })
    }, []);
    subscriptions.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    function formatExpiryDate(dateString) {
        const date = new Date(dateString);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
        const year = String(date.getFullYear()).slice(-2); // last two digits

        return `${day}/${month}/${year}`;
    }


    return <div className="h-screen w-screen bg-gradient-to-bl from-dark-purple to-main-purple relative">
        <div className="flex ">
            {/* SideBar */}
            <SideBar />
            <motion.div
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
                className="2xl:py-8 2xl:px-15  xl:py-5 xl:px-10 w-full flex flex-col 2xl:gap-5 xl:gap-5">
                <Search />
                <div className=" flex justify-between 2xl:mt-5 2xl:gap-70 xl:gap-30 xl:mt-2 2xl:px-5 xl:px-5 ">
                    <div className="flex items-center justify-between flex-2">
                        <div className="self-start">
                            <MainHeader headingText={"Get started with stay on sub"} />
                            <p className="2xl:text-lg 2xl:font-[300] xl:text-[12px] xl:font-[200]">View, progress and manage subscription efficiently</p>
                        </div>
                        <div className="self-start">
                            <Button btnText={"+Add Subscription"} handleOnclick={() => { }} />
                        </div>
                    </div>
                    {/* calender */}
                    <div className="xl:text-sm 2xl:text-xl">
                        <Heading2 headingText={"Current Month Overview"} />
                        <div>
                            <MonthCal subscriptions={subscriptions} />
                        </div>
                    </div>
                </div>

                {/* My subscription and upcoming reminders */}

                <div className="flex justify-between gap-5 2xl:px-5 xl:px-5 ">
                    {subscriptions.length == 0 ? <div className="flex-3 2xl:mr-100 xl:mr-55 2xl:-mt-13 xl:-mt-9">
                        <div className="rounded-md">
                            <Heading3 headingText={"My Subscriptions"} />
                            <div className="bg-gradient-to-t from-0% to-dark 2xl:p-8 xl:p-4 2xl:pb-3 xl:pb-2 2xl:mt-3 xl:mt-2 rounded-xl flex flex-col 2xl:gap-5 xl:gap-3">
                                <div className="flex 2xl:gap-5 xl:gap-2 2xl:text-lg font-[500] xl:text-[12px] 2xl:h-140 xl:h-95 justify-center items-center"><p>No Subscription history found</p></div>

                            </div>
                        </div>
                    </div> : <div className="flex-3 2xl:mr-100 xl:mr-55 2xl:-mt-13 xl:-mt-9">
                        <motion.div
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
                            className="rounded-md">
                            <Heading3 headingText={"My Subscriptions"} />
                            <div className="bg-gradient-to-t from-0% to-dark 2xl:p-8 xl:p-4 2xl:pb-3 xl:pb-2 2xl:mt-3 xl:mt-2 rounded-xl flex flex-col 2xl:gap-5 xl:gap-3 ">
                                <div className="flex 2xl:gap-5 xl:gap-2 2xl:text-lg font-[500] xl:text-[12px]"><p> active {activeSubs ? activeSubs.length : 0} </p> <p>expired {expiredSubs ? expiredSubs : 0}</p></div>
                                {
                                    subscriptions.slice(0,6).map((sub) => {
                                        let logo;
                                        if (sub.name.includes("Netflix")) {
                                            logo = netflixLogo;
                                        }
                                        else if (sub.name.includes("AWS" || "Amazon")) {
                                            logo = amazonLogo;
                                        }
                                        else {
                                            logo = mainlogo;
                                        }
                                        return <SubscriptionCard1 logo={logo} expDate={formatExpiryDate(sub.renewalDate)} subType={sub.frequency} subsTitle={sub.name} subStatus={sub.status} />
                                    })
                                }
                                <div className="m-auto ">
                                    <Button btnText={"View all subscriptions"} buttonType={"purple"} handleOnclick={() => { }} />
                                </div>
                            </div>
                        </motion.div>
                    </div>}
                    <PaymentReminder subs={activeSubs} />
                </div>
            </motion.div>
        </div>
    </div >
}
