import { Button } from "../components/Button"
import { Heading2 } from "../components/Heading2"
import { Heading3 } from "../components/Heading3"
import { MainHeader } from "../components/MainHeader"
import { MonthCal } from "../components/MonthsCal"
import { Searchbar } from "../components/Searchbar"
import { SubscriptionCard1 } from "../components/SubscriptionCard1"
import netflixLogo from '../assets/netflix.svg'
import primeLogo from '../assets/amazonprime.svg'
import logo from '../assets/logo.png';
import { PaymentReminderCard } from "../components/PaymentReminderCard"
import { useEffect, useState } from "react"
export default function Dashboard(){
    const [subscriptions, setSubscriptions] = useState([]);
    const token = localStorage.getItem("token");
    if(!token){
        console.log("you are not allowed");
        return <div>not allowed</div>;
    }
    useEffect(() => {
        fetch('http://localhost:3200/api/v1/subscriptions/', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "authorization": 'Bearer '+token
            }
        })
        .then(async(response)=>{
            const json = await response.json();
            console.log(json);
            if(json){
                  
            }
        })
    }, []);

    return <div className="h-screen w-screen bg-gradient-to-bl from-dark-purple to-main-purple ">
        <div className="flex ">
            {/* SideBar */}
            <div className="w-[6%] bg-dark h-screen flex flex-col justify-between items-center" >
                <div className="flex flex-col 2xl:gap-15 xl:gap-10 flex-1 items-center">
                    <div className="2xl:h-20 2xl:w-15 xl:h-10 xl:w-10">
                        <img src={logo} alt="" className="object-cover" />
                    </div>
                    <div className="flex flex-col cursor-pointer">
                        {/* profile svg */}
                        <div className="rounded-[50%] 2xl:w-13 2xl:h-13 xl:w-8 xl:h-8  bg-main-purple flex items-center cursor-pointer">
                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[50%] w-[50%] m-auto ">
                                <path d="M5.66253 20.914C6.81486 20.0328 8.10277 19.338 9.52625 18.8296C10.9497 18.3212 12.441 18.067 14 18.067C15.5591 18.067 17.0503 18.3212 18.4738 18.8296C19.8973 19.338 21.1852 20.0328 22.3375 20.914C23.1283 19.9876 23.7441 18.9369 24.1847 17.762C24.6253 16.5871 24.8456 15.3331 24.8456 14C24.8456 10.9948 23.7892 8.43598 21.6766 6.32336C19.564 4.21075 17.0051 3.15444 14 3.15444C10.9949 3.15444 8.43604 4.21075 6.32342 6.32336C4.21081 8.43598 3.1545 10.9948 3.1545 14C3.1545 15.3331 3.3748 16.5871 3.8154 17.762C4.256 18.9369 4.87171 19.9876 5.66253 20.914ZM14 15.3557C12.6669 15.3557 11.5428 14.8981 10.6277 13.983C9.71265 13.0679 9.25511 11.9438 9.25511 10.6107C9.25511 9.27764 9.71265 8.15355 10.6277 7.23846C11.5428 6.32336 12.6669 5.86582 14 5.86582C15.3331 5.86582 16.4572 6.32336 17.3723 7.23846C18.2874 8.15355 18.7449 9.27764 18.7449 10.6107C18.7449 11.9438 18.2874 13.0679 17.3723 13.983C16.4572 14.8981 15.3331 15.3557 14 15.3557ZM14 27.5569C12.1247 27.5569 10.3623 27.201 8.71283 26.4893C7.06341 25.7775 5.62863 24.8116 4.40851 23.5915C3.18839 22.3714 2.22246 20.9366 1.51072 19.2872C0.798984 17.6377 0.443115 15.8753 0.443115 14C0.443115 12.1246 0.798984 10.3622 1.51072 8.71277C2.22246 7.06334 3.18839 5.62857 4.40851 4.40845C5.62863 3.18833 7.06341 2.2224 8.71283 1.51066C10.3623 0.798923 12.1247 0.443054 14 0.443054C15.8754 0.443054 17.6378 0.798923 19.2872 1.51066C20.9366 2.2224 22.3714 3.18833 23.5915 4.40845C24.8117 5.62857 25.7776 7.06334 26.4893 8.71277C27.2011 10.3622 27.5569 12.1246 27.5569 14C27.5569 15.8753 27.2011 17.6377 26.4893 19.2872C25.7776 20.9366 24.8117 22.3714 23.5915 23.5915C22.3714 24.8116 20.9366 25.7775 19.2872 26.4893C17.6378 27.201 15.8754 27.5569 14 27.5569ZM14 24.8455C15.1976 24.8455 16.3273 24.6704 17.3893 24.3202C18.4512 23.9699 19.4228 23.4672 20.304 22.812C19.4228 22.1567 18.4512 21.654 17.3893 21.3037C16.3273 20.9535 15.1976 20.7784 14 20.7784C12.8025 20.7784 11.6728 20.9535 10.6108 21.3037C9.54884 21.654 8.57726 22.1567 7.69606 22.812C8.57726 23.4672 9.54884 23.9699 10.6108 24.3202C11.6728 24.6704 12.8025 24.8455 14 24.8455ZM14 12.6443C14.5875 12.6443 15.0733 12.4522 15.4574 12.0681C15.8415 11.684 16.0336 11.1982 16.0336 10.6107C16.0336 10.0233 15.8415 9.53748 15.4574 9.15337C15.0733 8.76926 14.5875 8.5772 14 8.5772C13.4126 8.5772 12.9268 8.76926 12.5427 9.15337C12.1585 9.53748 11.9665 10.0233 11.9665 10.6107C11.9665 11.1982 12.1585 11.684 12.5427 12.0681C12.9268 12.4522 13.4126 12.6443 14 12.6443Z" fill="#FAFAFA" />
                            </svg>
                        </div>
                    </div>
                    <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="2xl:w-10 2xl:h-10 xl:w-6 xl:h-6 cursor-pointer">
                        <path d="M17.6258 18.9817H20.3375V14.9142H24.405V12.2025H20.3375V8.135H17.6258V12.2025H13.5583V14.9142H17.6258V18.9817ZM10.8467 24.405C10.101 24.405 9.46259 24.1395 8.93156 23.6085C8.40052 23.0774 8.135 22.439 8.135 21.6933V5.42334C8.135 4.67763 8.40052 4.03926 8.93156 3.50822C9.46259 2.97719 10.101 2.71167 10.8467 2.71167H27.1167C27.8624 2.71167 28.5007 2.97719 29.0318 3.50822C29.5628 4.03926 29.8283 4.67763 29.8283 5.42334V21.6933C29.8283 22.439 29.5628 23.0774 29.0318 23.6085C28.5007 24.1395 27.8624 24.405 27.1167 24.405H10.8467ZM10.8467 21.6933H27.1167V5.42334H10.8467V21.6933ZM5.42334 29.8283C4.67763 29.8283 4.03926 29.5628 3.50822 29.0318C2.97719 28.5007 2.71167 27.8624 2.71167 27.1167V8.135H5.42334V27.1167H24.405V29.8283H5.42334Z" fill="#FAFAFA" />
                    </svg>
                    <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="2xl:w-10 2xl:h-10 xl:w-6 xl:h-6 cursor-pointer">
                        <path d="M6.77916 29.8283C6.03346 29.8283 5.39508 29.5628 4.86405 29.0318C4.33301 28.5007 4.0675 27.8624 4.0675 27.1167V8.135C4.0675 7.38929 4.33301 6.75092 4.86405 6.21989C5.39508 5.68885 6.03346 5.42334 6.77916 5.42334H8.135V2.71167H10.8467V5.42334H21.6933V2.71167H24.405V5.42334H25.7608C26.5065 5.42334 27.1449 5.68885 27.6759 6.21989C28.207 6.75092 28.4725 7.38929 28.4725 8.135V27.1167C28.4725 27.8624 28.207 28.5007 27.6759 29.0318C27.1449 29.5628 26.5065 29.8283 25.7608 29.8283H6.77916ZM6.77916 27.1167H25.7608V13.5583H6.77916V27.1167ZM6.77916 10.8467H25.7608V8.135H6.77916V10.8467ZM16.27 18.9817C15.8858 18.9817 15.5638 18.8517 15.304 18.5919C15.0441 18.332 14.9142 18.01 14.9142 17.6258C14.9142 17.2417 15.0441 16.9197 15.304 16.6598C15.5638 16.3999 15.8858 16.27 16.27 16.27C16.6542 16.27 16.9762 16.3999 17.236 16.6598C17.4959 16.9197 17.6258 17.2417 17.6258 17.6258C17.6258 18.01 17.4959 18.332 17.236 18.5919C16.9762 18.8517 16.6542 18.9817 16.27 18.9817ZM10.8467 18.9817C10.4625 18.9817 10.1405 18.8517 9.88063 18.5919C9.62076 18.332 9.49083 18.01 9.49083 17.6258C9.49083 17.2417 9.62076 16.9197 9.88063 16.6598C10.1405 16.3999 10.4625 16.27 10.8467 16.27C11.2308 16.27 11.5528 16.3999 11.8127 16.6598C12.0726 16.9197 12.2025 17.2417 12.2025 17.6258C12.2025 18.01 12.0726 18.332 11.8127 18.5919C11.5528 18.8517 11.2308 18.9817 10.8467 18.9817ZM21.6933 18.9817C21.3092 18.9817 20.9872 18.8517 20.7273 18.5919C20.4674 18.332 20.3375 18.01 20.3375 17.6258C20.3375 17.2417 20.4674 16.9197 20.7273 16.6598C20.9872 16.3999 21.3092 16.27 21.6933 16.27C22.0775 16.27 22.3995 16.3999 22.6594 16.6598C22.9192 16.9197 23.0492 17.2417 23.0492 17.6258C23.0492 18.01 22.9192 18.332 22.6594 18.5919C22.3995 18.8517 22.0775 18.9817 21.6933 18.9817ZM16.27 24.405C15.8858 24.405 15.5638 24.2751 15.304 24.0152C15.0441 23.7553 14.9142 23.4333 14.9142 23.0492C14.9142 22.665 15.0441 22.343 15.304 22.0831C15.5638 21.8233 15.8858 21.6933 16.27 21.6933C16.6542 21.6933 16.9762 21.8233 17.236 22.0831C17.4959 22.343 17.6258 22.665 17.6258 23.0492C17.6258 23.4333 17.4959 23.7553 17.236 24.0152C16.9762 24.2751 16.6542 24.405 16.27 24.405ZM10.8467 24.405C10.4625 24.405 10.1405 24.2751 9.88063 24.0152C9.62076 23.7553 9.49083 23.4333 9.49083 23.0492C9.49083 22.665 9.62076 22.343 9.88063 22.0831C10.1405 21.8233 10.4625 21.6933 10.8467 21.6933C11.2308 21.6933 11.5528 21.8233 11.8127 22.0831C12.0726 22.343 12.2025 22.665 12.2025 23.0492C12.2025 23.4333 12.0726 23.7553 11.8127 24.0152C11.5528 24.2751 11.2308 24.405 10.8467 24.405ZM21.6933 24.405C21.3092 24.405 20.9872 24.2751 20.7273 24.0152C20.4674 23.7553 20.3375 23.4333 20.3375 23.0492C20.3375 22.665 20.4674 22.343 20.7273 22.0831C20.9872 21.8233 21.3092 21.6933 21.6933 21.6933C22.0775 21.6933 22.3995 21.8233 22.6594 22.0831C22.9192 22.343 23.0492 22.665 23.0492 23.0492C23.0492 23.4333 22.9192 23.7553 22.6594 24.0152C22.3995 24.2751 22.0775 24.405 21.6933 24.405Z" fill="#FAFAFA" />
                    </svg>
                    <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="2xl:w-10 2xl:h-10 xl:w-6 xl:h-6 cursor-pointer" cursor-pointer>
                        <path d="M16.27 29.8283C15.5243 29.8283 14.8859 29.5628 14.3549 29.0318C13.8239 28.5008 13.5583 27.8624 13.5583 27.1167H18.9817C18.9817 27.8624 18.7161 28.5008 18.1851 29.0318C17.6541 29.5628 17.0157 29.8283 16.27 29.8283ZM5.42333 25.7608V23.0492H8.135V13.5583C8.135 11.6828 8.69993 10.0162 9.82979 8.5587C10.9597 7.10118 12.4285 6.14645 14.2362 5.6945V4.74542C14.2362 4.18049 14.434 3.7003 14.8294 3.30485C15.2249 2.9094 15.7051 2.71167 16.27 2.71167C16.8349 2.71167 17.3151 2.9094 17.7106 3.30485C18.106 3.7003 18.3038 4.18049 18.3038 4.74542V5.18607C18.0552 5.6832 17.8744 6.19164 17.7614 6.71138C17.6484 7.23111 17.6032 7.76215 17.6258 8.30448C17.3999 8.25929 17.1795 8.21974 16.9649 8.18585C16.7502 8.15195 16.5186 8.135 16.27 8.135C14.7786 8.135 13.5018 8.66604 12.4398 9.72811C11.3777 10.7902 10.8467 12.0669 10.8467 13.5583V23.0492H21.6933V14.3379C22.1001 14.5187 22.5351 14.66 22.9983 14.7616C23.4616 14.8633 23.9305 14.9142 24.405 14.9142V23.0492H27.1167V25.7608H5.42333ZM25.5 6.5C24.3701 6.5 22.3148 11.8071 21.5239 11.0161C20.733 10.2252 20.3375 9.26486 20.3375 8.135C20.3375 7.00514 20.733 6.04476 21.5239 5.25386C22.3148 4.46295 23.2751 4.0675 24.405 4.0675C25.5349 4.0675 25.7091 5.2091 26.5 6C27.2909 6.7909 27.826 7.00514 27.826 8.135C27.826 9.26486 27.2909 8.7091 26.5 9.5C25.7091 10.2909 26.6299 6.5 25.5 6.5Z" fill="#FAFAFA" />
                        <circle cx="24" cy="8" r="4" fill="#E3B616" />
                    </svg>


                </div>
                <div className="bg-dark font-bold p-2 cursor-pointer w-full 2xl:text-[15px] xl:text-[10px]">Need Help?</div>
            </div>
            <div className="2xl:py-8 2xl:px-15  xl:py-5 xl:px-10 w-full flex flex-col 2xl:gap-5 xl:gap-5">
                {/* top search bar and sign out */}
                <div className="flex items-center justify-between ">
                    <Searchbar />
                    <Button btnText={"Sign Out"} handleOnclick={() => { }} />
                </div>

                {/* Add subscription and calender */}
                <div className=" flex justify-between 2xl:mt-5 2xl:gap-70 xl:gap-30 xl:mt-2 2xl:px-5 xl:px-5 ">
                    {/* add subscription */}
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
                            <MonthCal />
                        </div>
                    </div>
                </div>


                {/* My subscription and upcoming reminders */}

                <div className="flex justify-between gap-5 2xl:px-5 xl:px-5 ">
                    <div className="flex-3 2xl:mr-100 xl:mr-55 2xl:-mt-13 xl:-mt-9">
                        <div className="rounded-md">
                            <Heading3 headingText={"My Subscriptions"} />
                            <div className="bg-dark 2xl:p-8 xl:p-4 2xl:pb-3 xl:pb-2 2xl:mt-3 xl:mt-2 rounded-xl flex flex-col 2xl:gap-5 xl:gap-3 ">
                                <div className="flex 2xl:gap-5 xl:gap-2 2xl:text-lg font-[500] xl:text-[12px]"><p>4 active</p> <p>2 expired </p></div>
                                <SubscriptionCard1 logo={netflixLogo} expDate={"12/1/26"} subType={"Monthly"} subsTitle={"Netflix"} subStatus={"active"} />
                                <SubscriptionCard1 logo={primeLogo} expDate={"12/1/26"} subType={"Monthly"} subsTitle={"Amazon Prime"} subStatus={"active"} />
                                <div className="m-auto ">
                                    <Button btnText={"View all subscriptions"} buttonType={"purple"} handleOnclick={() => { }} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <p>Total subscriptions</p>
                            <div className="bg-dark">
                                bars
                            </div>
                        </div>
                    </div>

                    <div className="2xl:flex-1/7 xl:flex-1/6">
                        <Heading2 headingText={"Upcoming Payments reminders"} />
                        <div className="mt-5 flex flex-col">
                            <PaymentReminderCard />
                            <PaymentReminderCard />
                            <PaymentReminderCard />
                            <Button btnText={"view full list"} buttonType={"purple"} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}
