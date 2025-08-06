import { Button } from "../components/Button"
import { Heading2 } from "../components/Heading2"
import { Heading3 } from "../components/Heading3"
import { MainHeader } from "../components/MainHeader"
import { MonthCal } from "../components/MonthsCal"
import { Searchbar } from "../components/Searchbar"

export const Dashboard = () => {
    return <div className="h-screen w-screen bg-gradient-to-bl from-dark-purple to-main-purple ">
        <div className="flex ">
            <sidebar className="w-[6%] bg-dark h-screen " >
                sidebar
            </sidebar>
            <div className="2xl:py-8 2xl:px-15  xl:py-6 xl:px-10 w-full flex flex-col 2xl:gap-10 xl:gap-5">
                {/* top search bar and sign out */}
                <div className="flex items-center justify-between ">
                    <Searchbar />
                    <Button btnText={"Sign Out"} handleOnclick={()=>{}} />
                </div>

                {/* Add subscription and calender */}
                <div className=" flex justify-between 2xl:mt-5 2xl:gap-10 xl:gap-10 xl:mt-2 2xl:px-5 xl:px-5 ">
                    {/* add subscription */}
                    <div className="flex items-center justify-between flex-2">
                        <div className="self-start">
                            <MainHeader headingText={"Get started with stay on sub"} />
                            <p className="2xl:text-lg 2xl:font-[300] xl:text-[12px] xl:font-[200]">View, progress and manage subscription efficiently</p>
                        </div>
                        <Button btnText={"+Add Subscription"} handleOnclick={() => { }} />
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

                <div className="flex justify-between">
                    <div>
                        <div className="rounded-md border ">
                            <Heading3 headingText={"My Subscriptions"} />
                            <div className="bg-dark">
                                <div className="flex gap-5"><p>4 active</p> <p>2 expired </p></div>
                                <div>subscriptonCard</div>
                                <div>subscriptonCard</div>
                                <div>subscriptonCard</div>
                                <button>view all subscription</button>
                            </div>
                        </div>
                        <div>
                            <p>Total subscriptions</p>
                            <div className="bg-dark">
                                bars
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        Upcoming Payments reminders
                        <div>paymentCard reminder</div>
                        <div>paymentCard reminder</div>
                        <div>paymentCard reminder</div>
                        <button>view full list</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
}