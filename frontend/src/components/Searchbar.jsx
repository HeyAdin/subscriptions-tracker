export const Searchbar = () => {
    return <div className="flex 2xl:w-[50%] xl:w-[50%] border-gray-500 bg-dark border items-center justify-between 2xl:px-4 2xl:py-1.5 xl:px-3 xl:py-1 rounded-3xl">
        <input type="text"
            className="w-full 2xl:px-2 xl:text-[12px] 2xl:text-lg focus:outline-none"
            placeholder="Search for subscriptions, payout and reminders"
        />
        <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="cursor-pointer xl:w-5 xl:h-5 2xl:w-8 2xl:h-8 hover:text-btn"
        >
            <path
                d="M15 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6.433 5.333-3.5-3.5a6.94 6.94 0 0 1-1.417.6A6.97 6.97 0 0 1 15 20.667a6.64 6.64 0 0 1-4.717-1.95A6.64 6.64 0 0 1 8.333 15c0-1.833.65-3.4 1.95-4.7a6.64 6.64 0 0 1 4.717-1.967c1.833 0 3.4.656 4.7 1.967 1.3 1.3 1.967 2.867 1.967 4.7 0 .511-.072 1.017-.217 1.517a6.71 6.71 0 0 1-.867 1.934l3.534 3.534-1.9 1.867ZM6.667 28c-.733 0-1.361-.261-1.884-.783C4.261 26.694 4 26.066 4 25.333V20h2.667v5.333H12V28H6.667ZM20 28v-2.667h5.333V20H28v5.333c0 .733-.261 1.361-.783 1.884A2.57 2.57 0 0 1 25.333 28H20ZM4 12V6.667c0-.734.261-1.362.783-1.884A2.57 2.57 0 0 1 6.667 4H12v2.667H6.667V12H4ZM25.333 12V6.667H20V4h5.333c.734 0 1.362.261 1.884.783.522.522.783 1.15.783 1.884V12h-2.667Z"
            />
        </svg>
    </div>
}