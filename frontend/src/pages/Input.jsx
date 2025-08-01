import { memo } from "react";
export const Input = memo(({ inputType, inputTitle, inputPlaceholder, inuputFunction }) => {
    return <div className="mt-2 mx-2">
        <div className="xl:text-sm 2xl:text-lg mb-[2px] 2xl:mb-1">
            {inputTitle}
        </div>
        <input required
            className=" w-full bg-[#B1C8BE] text-black border-0 rounded-md md:p-2 p-1 mb-1 xl:p-1 xl:text-[12px] 2xl:text-lg focus:bg-[#abcfd6] focus:outline-none tranistion ease-in-out duration-150 placeholder-[#4e5e66]"
            type={inputType}
            placeholder={inputPlaceholder}
            onChange={inuputFunction} />
    </div>
})