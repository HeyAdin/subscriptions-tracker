import { memo } from "react";
export const Input = memo(({ inputType, inputTitle, inputPlaceholder, inuputFunction }) => {
    return <div className="mt-2 mx-2">
        <div className="xl:text-sm 2xl:text-lg mb-[2px] 2xl:mb-1">
            {inputTitle}
        </div>
        <input required
            className=" w-full bg-gradient-to-l 2xl:px-2 from-[#211a50] to-[#301a66] text-white border-0 rounded-md md:p-2 p-1 mb-1 xl:p-1 xl:text-[12px] 2xl:text-lg focus:bg-[#4c4b4d] focus:outline-none tranistion ease-in-out duration-150 placeholder-[#cfccd1]"
            type={inputType}
            placeholder={inputPlaceholder}
            onChange={inuputFunction} />
    </div>
})