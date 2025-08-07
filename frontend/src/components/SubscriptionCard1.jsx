export const SubscriptionCard1 = ({ logo, subsTitle, expDate, subType ,subStatus}) => {
    return <div className="flex items-center 2xl:gap-10 xl:gap-5">
        <img src={logo} className="2xl:w-15 2xl:h-15 xl:h-10 xl:w-10 rounded-[50%] bg-dark" alt="" />
        <div className="flex-1 flex 2xl:text-lg xl:text-[12px]">
            <p className="flex-1">{subsTitle}</p>
            <p className="flex-1">{subType}</p>
            <p className="flex-1">{expDate}</p>
            <p className="flex-1">{subStatus}</p>
        </div>
    </div>
}